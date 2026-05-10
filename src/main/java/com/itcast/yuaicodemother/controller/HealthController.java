package com.itcast.yuaicodemother.controller;

import com.fasterxml.jackson.databind.ser.Serializers;
import com.itcast.yuaicodemother.common.BaseResponse;
import com.itcast.yuaicodemother.common.ResultUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/health")

public class HealthController {
    @GetMapping("/")
    public BaseResponse<String> healthCheck(){

        return ResultUtils.success("ok");
    }

}
