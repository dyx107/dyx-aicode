package com.itcast.yuaicodemother.ai.model;

import dev.langchain4j.model.output.structured.Description;
import lombok.Data;

/**
 * html代码结果
 */
@Description("代码结果")
@Data
public class HtmlCodeResult {
    //代码
    @Description("代码")
    private String htmlCode;
    //描述
    @Description("描述")
    private String description;
}
