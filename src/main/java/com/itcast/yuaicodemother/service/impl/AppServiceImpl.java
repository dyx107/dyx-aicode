package com.itcast.yuaicodemother.service.impl;

import cn.hutool.core.bean.BeanUtil;
import cn.hutool.core.collection.CollUtil;
import cn.hutool.core.io.FileUtil;
import cn.hutool.core.util.RandomUtil;
import cn.hutool.core.util.StrUtil;
import com.itcast.yuaicodemother.ai.AiCodeGenTypeRoutingService;
import com.itcast.yuaicodemother.ai.AiCodeGenTypeRoutingServiceFactory;
import com.itcast.yuaicodemother.common.ResultUtils;
import com.itcast.yuaicodemother.constant.AppConstant;
import com.itcast.yuaicodemother.core.AiCodeGeneratorFacade;
import com.itcast.yuaicodemother.core.builder.VueProjectBuilder;
import com.itcast.yuaicodemother.core.handler.StreamHandlerExecutor;
import com.itcast.yuaicodemother.core.saver.CodeFileSaverExecutor;
import com.itcast.yuaicodemother.exception.BusinessException;
import com.itcast.yuaicodemother.exception.ErrorCode;
import com.itcast.yuaicodemother.exception.ThrowUtils;
import com.itcast.yuaicodemother.model.dto.app.AppAddRequest;
import com.itcast.yuaicodemother.model.dto.app.AppQueryRequest;
import com.itcast.yuaicodemother.model.entity.User;
import com.itcast.yuaicodemother.model.enums.ChatHistoryMessageTypeEnum;
import com.itcast.yuaicodemother.model.enums.CodeGenTypeEnum;
import com.itcast.yuaicodemother.model.vo.AppVO;
import com.itcast.yuaicodemother.model.vo.UserVO;
import com.itcast.yuaicodemother.service.ChatHistoryService;
import com.itcast.yuaicodemother.service.ScreenshotService;
import com.itcast.yuaicodemother.service.UserService;
import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.spring.service.impl.ServiceImpl;
import com.itcast.yuaicodemother.model.entity.App;
import com.itcast.yuaicodemother.mapper.AppMapper;
import com.itcast.yuaicodemother.service.AppService;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.apache.bcel.classfile.Code;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

import javax.sound.midi.Track;
import java.io.File;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
/**
 * 应用 服务层实现。
 *
 * @author <a href="https://github.com/liyupi">程序员鱼皮</a>
 */
@Service
public class AppServiceImpl extends ServiceImpl<AppMapper, App>  implements AppService{
    @Resource
    private  UserService userService;
    @Resource
    private AiCodeGeneratorFacade aiCodeGeneratorFacade;

    @Resource
    private ChatHistoryService chatHistoryService;

    @Resource
    private StreamHandlerExecutor streamHandlerExecutor;

    @Resource
    private VueProjectBuilder vueProjectBuilder;

    @Resource
    private ScreenshotService screenshotService;

    @Resource
    private AiCodeGenTypeRoutingServiceFactory aiCodeGenTypeRoutingServiceFactory;
    @Override
    public AppVO getAppVO(App app) {
        if (app == null) {
            return null;
        }
        AppVO appVO = new AppVO();
        BeanUtil.copyProperties(app, appVO);
        // 关联查询用户信息
        Long userId = app.getUserId();
        if (userId != null) {
            User user = userService.getById(userId);
            UserVO userVO = userService.getUserVO(user);
            appVO.setUser(userVO);
        }
        return appVO;
    }

    @Override
    public QueryWrapper getQueryWrapper(AppQueryRequest appQueryRequest) {
        if (appQueryRequest == null) {
            throw new BusinessException(ErrorCode.PARAMS_ERROR, "请求参数为空");
        }
        Long id = appQueryRequest.getId();
        String appName = appQueryRequest.getAppName();
        String cover = appQueryRequest.getCover();
        String initPrompt = appQueryRequest.getInitPrompt();
        String codeGenType = appQueryRequest.getCodeGenType();
        String deployKey = appQueryRequest.getDeployKey();
        Integer priority = appQueryRequest.getPriority();
        Long userId = appQueryRequest.getUserId();
        String sortField = appQueryRequest.getSortField();
        String sortOrder = appQueryRequest.getSortOrder();
        return QueryWrapper.create()
                .eq("id", id)
                .like("appName", appName)
                .like("cover", cover)
                .like("initPrompt", initPrompt)
                .eq("codeGenType", codeGenType)
                .eq("deployKey", deployKey)
                .eq("priority", priority)
                .eq("userId", userId)
                .orderBy(sortField, "ascend".equals(sortOrder));
    }

    @Override
    public List<AppVO> getAppVOList(List<App> appList) {
        if (CollUtil.isEmpty(appList)) {
            return new ArrayList<>();
        }
        // 批量获取用户信息，避免 N+1 查询问题
        Set<Long> userIds = appList.stream()
                .map(App::getUserId)
                .collect(Collectors.toSet());
        Map<Long, UserVO> userVOMap = userService.listByIds(userIds).stream()
                .collect(Collectors.toMap(User::getId, userService::getUserVO));
        return appList.stream().map(app -> {
            AppVO appVO = getAppVO(app);
            UserVO userVO = userVOMap.get(app.getUserId());
            appVO.setUser(userVO);
            return appVO;
        }).collect(Collectors.toList());
    }

    @Override
    public Flux<String> chatToGenCode(Long appId, String message, User loginUser) {
        //1.参数校验
        ThrowUtils.throwIf(appId==null||appId<0,ErrorCode.SYSTEM_ERROR,"应用id错误");
        ThrowUtils.throwIf(StrUtil.isBlank( message),ErrorCode.PARAMS_ERROR,"提示词不能为空");
        //2.查询个人信息
        App app=this.getById(appId);
        ThrowUtils.throwIf(app==null,ErrorCode.NOT_FOUND_ERROR,"应用不存在");

        //3.权限校验
        if(!app.getUserId().equals(loginUser.getId())){
            throw new BusinessException(ErrorCode.NO_AUTH_ERROR,"无权限");
        }

        //4.获取应用的代码生成类型
        String codeGenType = app.getCodeGenType();
        CodeGenTypeEnum codeGenTypeEnum = CodeGenTypeEnum.getEnumByValue(codeGenType);
        if(codeGenTypeEnum==null){
            throw new BusinessException(ErrorCode.PARAMS_ERROR,"代码生成类型错误");
        }
        //在调用ai前先调用用户消息到数据库
        chatHistoryService.addChatMessage(appId,message, ChatHistoryMessageTypeEnum.USER.getValue(),loginUser.getId());

        //5.调用Ai代码生成
        Flux<String> codeStream=aiCodeGeneratorFacade.generateAndSaveCodeStream(message, codeGenTypeEnum, appId);

        //收集Ai响应内容，并且在完成后保存记录到对话历史
        return streamHandlerExecutor.doExecute(codeStream,chatHistoryService,appId,loginUser,codeGenTypeEnum);




    }

    @Override
    public String deployApp(Long appId, User loginUser) {
        //1.参数校验
        ThrowUtils.throwIf(appId==null||appId<0,ErrorCode.SYSTEM_ERROR,"应用id错误");
        ThrowUtils.throwIf(loginUser==null,ErrorCode.NOT_LOGIN_ERROR,"请登录");
        //2.查询应用信息
        App app=this.getById(appId);
        ThrowUtils.throwIf(app==null,ErrorCode.NOT_FOUND_ERROR,"应用不存在");
        //3.权限校验，仅本人可以部署自己的应用
        if(!app.getUserId().equals(loginUser.getId())){
            throw new BusinessException(ErrorCode.NO_AUTH_ERROR,"无权限");
        }
        //4.检查是否已有deployKey
        String deployKey = app.getDeployKey();
        if(StrUtil.isBlank(deployKey)){
            deployKey= RandomUtil.randomString(6);
        }
        //5.获取代码生成类型，获取原始代码生成路径
        String codeGenType=app.getCodeGenType();
        String sourceDirName=codeGenType+"_"+appId;
        String sourceDirPath= AppConstant.CODE_OUTPUT_ROOT_DIR+ File.separator+sourceDirName;



        //6.检查路径是否存在
        File sourceDir=new File(sourceDirPath);
        if(!sourceDir.exists()||!sourceDir.isDirectory()){
            throw new BusinessException(ErrorCode.SYSTEM_ERROR,"源代码目录不存在,请先生成应用");
        }

        //vue项目特殊处理
        // ... existing code ...
        //vue项目特殊处理
        CodeGenTypeEnum codeGenTypeEnum = CodeGenTypeEnum.getEnumByValue(codeGenType);
        if(codeGenTypeEnum== CodeGenTypeEnum.VUE_PROJECT){
            //vue项目需要构建
            String actualProjectDir = vueProjectBuilder.buildProject(sourceDirPath);
            ThrowUtils.throwIf(actualProjectDir == null, ErrorCode.SYSTEM_ERROR, "Vue项目构建失败，请重试");

            //使用实际的项目目录路径
            sourceDir = new File(actualProjectDir);

            //检查dist目录是否存在
            File distDir = new File(sourceDir, "dist");
            if (!distDir.exists()) {
                distDir = sourceDir;
            }
            ThrowUtils.throwIf(!distDir.exists(), ErrorCode.SYSTEM_ERROR, "Vue项目构建完成，但未生成dist目录");

            //复制dist目录到部署目录
            sourceDir = distDir;

        }
// ... existing code ...

        //7.复制文件到部署目录
        String deployDirPath= AppConstant.CODE_DEPLOY_ROOT_DIR+ File.separator+deployKey;
        try {
            FileUtil.copyContent(sourceDir, new File(deployDirPath), true);
        }catch (Exception e){
            throw new BusinessException(ErrorCode.SYSTEM_ERROR,"应用部署失败"+e.getMessage());
        }

        //8.更新数据库
        App updateApp=new App();
        updateApp.setId(appId);
        updateApp.setDeployKey(deployKey);
        updateApp.setDeployedTime(LocalDateTime.now());
        boolean updateResult = this.updateById(updateApp);
        ThrowUtils.throwIf(!updateResult,ErrorCode.OPERATION_ERROR,"应用部署失败");

        //9.返回可访问的URL地址
        String appDeployUrl=String.format("%s/%s",AppConstant.CODE_DEPLOY_HOST,deployKey);
        generateAppScreenshotAsync(appId,appDeployUrl);
        return appDeployUrl;
    }


    @Override

    public void generateAppScreenshotAsync(Long appId,String appDeployUrl){
        Thread thread = new Thread(() -> {
            String screenshotUrl = screenshotService.generateAndUploadScreenshot(appDeployUrl);
            App updateApp=new App();
            updateApp.setId(appId);
            updateApp.setCover(screenshotUrl);
            boolean updated=this.updateById(updateApp);
            ThrowUtils.throwIf(!updated,ErrorCode.OPERATION_ERROR,"更新应用封面失败");

        }, "screenshot-generator-" + appId);
        thread.setDaemon(true);
        thread.start();
    }

    /**
     * 删除应用
     * @param
     * @return
     */

    @Override
    public boolean removeById(Serializable id) {
        if(id==null){
            return false;
        }
        long appId=Long.parseLong(id.toString());
        if(appId<=0){
            return false;
        }
        //先删除关联的对话历史
        try{
            chatHistoryService.deleteByAppId(appId);
        }catch (Exception e){
            log.error("删除应用历史记录失败：{}",e.getMessage());
        }
        //删除应用
        return super.removeById(id);

    }

    @Override
    public Long createApp(AppAddRequest appAddRequest, User loginUser){
        ThrowUtils.throwIf(appAddRequest == null, ErrorCode.PARAMS_ERROR);
        // 参数校验
        String initPrompt = appAddRequest.getInitPrompt();
        ThrowUtils.throwIf(StrUtil.isBlank(initPrompt), ErrorCode.PARAMS_ERROR, "初始化 prompt 不能为空");

        // 构造入库对象
        App app = new App();
        BeanUtil.copyProperties(appAddRequest, app);
        app.setUserId(loginUser.getId());
        // 应用名称暂时为 initPrompt 前 12 位
        app.setAppName(initPrompt.substring(0, Math.min(initPrompt.length(), 12)));
        //使用ai自动选择代码生成类型
        //多例模式
        AiCodeGenTypeRoutingService aiCodeGenTypeRoutingService=aiCodeGenTypeRoutingServiceFactory.createAiCodeGenTypeRoutingService();
        CodeGenTypeEnum selectedCodeGenType = aiCodeGenTypeRoutingService.routeCodeGenType(initPrompt);
        app.setCodeGenType(selectedCodeGenType.getValue());
        // 插入数据库
        boolean result = this.save(app);
        ThrowUtils.throwIf(!result, ErrorCode.OPERATION_ERROR);
        return app.getId();
    }
}
