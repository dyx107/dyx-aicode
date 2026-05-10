package com.itcast.yuaicodemother.langgraph4j.node;


import com.itcast.yuaicodemother.core.builder.VueProjectBuilder;
import com.itcast.yuaicodemother.exception.BusinessException;
import com.itcast.yuaicodemother.exception.ErrorCode;
import com.itcast.yuaicodemother.langgraph4j.state.WorkflowContext;
import com.itcast.yuaicodemother.model.enums.CodeGenTypeEnum;
import com.itcast.yuaicodemother.utils.SpringContextUtil;
import lombok.extern.slf4j.Slf4j;
import org.bsc.langgraph4j.action.AsyncNodeAction;
import org.bsc.langgraph4j.prebuilt.MessagesState;

import java.io.File;

import static org.bsc.langgraph4j.action.AsyncNodeAction.node_async;
@Slf4j
public class ProjectBuilderNode {

    public static AsyncNodeAction<MessagesState<String>> create() {
        return node_async(state -> {
            WorkflowContext context = WorkflowContext.getContext(state);
            log.info("执行节点: 项目构建");

            // 获取必要的参数
            String generatedCodeDir = context.getGeneratedCodeDir();
            CodeGenTypeEnum generationType = context.getGenerationType();
            String buildResultDir;

            if (generationType == CodeGenTypeEnum.VUE_PROJECT) {
                try {
                    VueProjectBuilder vueBuilder = SpringContextUtil.getBean(VueProjectBuilder.class);
                    String actualDistDir = vueBuilder.buildProject(generatedCodeDir);

                    if (actualDistDir != null) {
                        buildResultDir = actualDistDir;
                        log.info("Vue 项目构建成功，dist 目录: {}", buildResultDir);
                    } else {
                        throw new BusinessException(ErrorCode.SYSTEM_ERROR, "Vue 项目构建失败");
                    }
                } catch (Exception e) {
                    log.error("Vue 项目构建异常: {}", e.getMessage(), e);
                    throw new BusinessException(ErrorCode.SYSTEM_ERROR, "Vue 项目构建异常: " + e.getMessage());
                }
            } else {
                buildResultDir = generatedCodeDir;
            }

            context.setCurrentStep("项目构建");
            context.setBuildResultDir(buildResultDir);
            log.info("项目构建节点完成，最终目录: {}", buildResultDir);
            return WorkflowContext.saveContext(context);
        });
    }
}
