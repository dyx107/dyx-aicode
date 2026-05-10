package com.itcast.yuaicodemother.service;

import com.itcast.yuaicodemother.model.dto.app.AppAddRequest;
import com.itcast.yuaicodemother.model.dto.app.AppQueryRequest;
import com.itcast.yuaicodemother.model.entity.User;
import com.itcast.yuaicodemother.model.vo.AppVO;
import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.core.service.IService;
import com.itcast.yuaicodemother.model.entity.App;
import reactor.core.publisher.Flux;

import java.util.List;

/**
 * 应用 服务层。
 *
 * @author <a href="https://github.com/liyupi">程序员鱼皮</a>
 */
public interface AppService extends IService<App> {
    AppVO getAppVO(App app);

    public QueryWrapper getQueryWrapper(AppQueryRequest appQueryRequest);

    public void generateAppScreenshotAsync(Long appId,String appDeployUrl);

    /**
     * 部署应用
     * @param appId
     * @param loginUser
     * @return
     */
    String deployApp(Long appId, User loginUser);

    public List<AppVO> getAppVOList(List<App> appList);

    /**
     * 聊天生成代码
     * @param appId
     * @param message
     * @param loginUser
     * @return
     */
    Flux<String> chatToGenCode (Long appId, String message, User loginUser);

    public Long createApp(AppAddRequest appAddRequest, User loginUser);
}
