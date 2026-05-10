package com.itcast.yuaicodemother.langgraph4j.model;


import com.itcast.yuaicodemother.langgraph4j.model.enums.ImageCategoryEnum;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serial;
import java.io.Serializable;

/**
 * 图片资源
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImageResource implements Serializable {
    private String url;
    /**
     * 图片资源分类
     */
    private ImageCategoryEnum category;
    /**
     * 图片资源描述
     */
    private String description;

    @Serial
    private static final long serialVersionUID = 1L;

}
