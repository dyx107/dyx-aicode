package com.itcast.yuaicodemother.service;

import jakarta.servlet.http.HttpServletResponse;

import java.nio.file.Path;

public interface ProjectDownloadService {

    public void downloadProjectAsZip(String projectPath, String downloadFileName, HttpServletResponse response);

}
