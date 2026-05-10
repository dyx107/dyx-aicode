package com.itcast.yuaicodemother.ai.tools;


import jakarta.annotation.PostConstruct;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Component
public class ToolsManager {
    private final Map<String,BaseTool> toolMap=new HashMap<>();
    @Resource
    private BaseTool[] tools;

    @PostConstruct
    public void initTools(){
        for (BaseTool tool:tools){
            toolMap.put(tool.getToolName(),tool);
            log.info("初始化工具：{}",tool.getDisplayName());
        }
        log.info("工具初始化完成");
    }

    public BaseTool getTool(String toolName){
        return toolMap.get(toolName);
    }

    public BaseTool[] getAlltools(){
        return tools;
    }
}
