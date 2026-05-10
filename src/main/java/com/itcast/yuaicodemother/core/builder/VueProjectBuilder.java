package com.itcast.yuaicodemother.core.builder;

import cn.hutool.core.util.RuntimeUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.io.File;
import java.util.concurrent.TimeUnit;

@Component
@Slf4j
public class VueProjectBuilder {




        /**
         * 异步构建项目（不阻塞主流程）
         *
         * @param projectPath 项目路径
         */
        // ... existing code ...
    // ... existing code ...
    /**
     * 异步构建项目（不阻塞主流程）
     *
     * @param projectPath 项目路径
     */
    // ... existing code ...
    public void buildProjectAsync(String projectPath) {
        Thread thread = new Thread(() -> {
            try {
                buildProject(projectPath);
            } catch (Exception e) {
                log.error("异步构建 Vue 项目时发生异常: {}", e.getMessage(), e);
            }
        }, "vue-builder-" + System.currentTimeMillis());
        thread.setDaemon(true);
        thread.start();
    }

    /**
     * 构建 Vue 项目
     *
     * @param projectPath 项目路径
     * @return 实际的项目目录路径（可能是子目录），如果失败返回 null
     */
    public String buildProject(String projectPath){
        File projectDir = new File(projectPath);
        if (!projectDir.exists()||!projectDir.isDirectory()) {
            log.error("项目目录不存在或无效：{}", projectPath);
            return null;
        }
        File packageJsonFile = new File(projectDir, "package.json");
        if (!packageJsonFile.exists()) {
            log.warn("项目根目录下不存在 package.json，尝试查找子目录...");

            File[] subDirs = projectDir.listFiles(File::isDirectory);
            if (subDirs != null && subDirs.length == 1) {
                File subDir = subDirs[0];
                File subPackageJson = new File(subDir, "package.json");
                if (subPackageJson.exists()) {
                    log.info("在子目录 {} 中找到 package.json", subDir.getName());
                    projectDir = subDir;
                    packageJsonFile = subPackageJson;
                } else {
                    log.error("项目目录下不存在 package.json 文件：{}", projectPath);
                    return null;
                }
            } else {
                log.error("项目目录下不存在 package.json 文件：{}", projectPath);
                return null;
            }
        }
        log.info("开始构建项目：{}", projectDir.getAbsolutePath());
        if(!executeNpmInstall(projectDir)){
            log.error("npm install执行失败：{}",projectDir.getAbsolutePath());
            return null;
        }
        if(!executeNpmBuild(projectDir)){
            log.error("npm run build执行失败：{}",projectDir.getAbsolutePath());
            return null;
        }

        File disDir = new File(projectDir, "dist");
        if(!disDir.exists()||!disDir.isDirectory()){
            log.warn("在当前项目目录未找到dist，尝试在子目录中查找...");

            String[] possibleOutputDirs = {"dist", "build", "output"};
            File foundDir = null;

            for (String dirName : possibleOutputDirs) {
                File checkDir = new File(projectDir, dirName);
                if (checkDir.exists() && checkDir.isDirectory()) {
                    foundDir = checkDir;
                    log.info("在项目目录下找到构建输出目录：{}", dirName);
                    break;
                }
            }

            if (foundDir == null) {
                File[] subDirs = projectDir.listFiles(File::isDirectory);
                if (subDirs != null) {
                    for (File subDir : subDirs) {
                        for (String dirName : possibleOutputDirs) {
                            File checkDir = new File(subDir, dirName);
                            if (checkDir.exists() && checkDir.isDirectory()) {
                                foundDir = checkDir;
                                log.info("在子目录 {} 中找到构建输出目录：{}", subDir.getName(), dirName);
                                break;
                            }
                        }
                        if (foundDir != null) {
                            break;
                        }
                    }
                }
            }

            if (foundDir == null) {
                log.error("项目构建失败，未找到任何构建输出目录：{}", projectDir.getAbsolutePath());

                File[] files = projectDir.listFiles();
                if (files != null) {
                    log.error("当前目录内容：");
                    for (File file : files) {
                        log.error("  - {} ({})", file.getName(), file.isDirectory() ? "目录" : "文件");
                        if (file.isDirectory()) {
                            File[] subFiles = file.listFiles();
                            if (subFiles != null) {
                                for (File subFile : subFiles) {
                                    log.error("    - {} ({})", subFile.getName(), subFile.isDirectory() ? "目录" : "文件");
                                }
                            }
                        }
                    }
                }

                return null;
            }

            disDir = foundDir;
        }

        log.info("项目构建成功，输出目录：{}", disDir.getAbsolutePath());

        return disDir.getAbsolutePath();
    }
// ... existing code ...


    /**
     * 执行命令
     *
     * @param workingDir     工作目录
     * @param command        命令字符串
     * @param timeoutSeconds 超时时间（秒）
     * @return 是否执行成功
     */
    private boolean executeCommand(File workingDir, String command, int timeoutSeconds) {
        try {
            log.info("在目录 {} 中执行命令: {}", workingDir.getAbsolutePath(), command);
            Process process = RuntimeUtil.exec(
                    null,
                    workingDir,
                    command.split("\\s+") // 命令分割为数组
            );
            // 等待进程完成，设置超时
            boolean finished = process.waitFor(timeoutSeconds, TimeUnit.SECONDS);
            if (!finished) {
                log.error("命令执行超时（{}秒），强制终止进程", timeoutSeconds);
                process.destroyForcibly();
                return false;
            }
            int exitCode = process.exitValue();
            if (exitCode == 0) {
                log.info("命令执行成功: {}", command);
                return true;
            } else {
                log.error("命令执行失败，退出码: {}", exitCode);
                return false;
            }
        } catch (Exception e) {
            log.error("执行命令失败: {}, 错误信息: {}", command, e.getMessage());
            return false;
        }
    }



    /**
     * 执行 npm install 命令
     */
    private boolean executeNpmInstall(File projectDir) {
        log.info("执行 npm install...");
        String command =String.format("%s install",buildCommand("npm"));
        return executeCommand(projectDir, command, 300); // 5分钟超时
    }

    /**
     * 执行 npm run build 命令
     */
    private boolean executeNpmBuild(File projectDir) {
        log.info("执行 npm run build...");
        String command =String.format("%s run build",buildCommand("npm"));
        return executeCommand(projectDir, command, 180); // 3分钟超时
    }

    private boolean isWindows() {
        return System.getProperty("os.name").toLowerCase().contains("windows");
    }

    private String buildCommand(String baseCommand) {
        if(isWindows()){
            return baseCommand+".cmd";

        }
            return baseCommand;

    }





}
