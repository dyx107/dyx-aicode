package com.itcast.yuaicodemother.ai;

import com.itcast.yuaicodemother.ai.model.HtmlCodeResult;
import com.itcast.yuaicodemother.ai.model.MultiFileCodeResult;
import com.itcast.yuaicodemother.core.AiCodeGeneratorFacade;
import com.itcast.yuaicodemother.model.enums.CodeGenTypeEnum;
import dev.langchain4j.community.store.memory.chat.redis.RedisChatMemoryStore;
import jakarta.annotation.Resource;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import reactor.core.publisher.Flux;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;



@SpringBootTest
class AiCodeGeneratorServiceTest {

    @Resource
    AiCodeGeneratorService aiCodeGeneratorService;

    @Resource
    RedisChatMemoryStore redisChatMemoryStore;

    @Resource
    AiCodeGeneratorFacade aiCodeGeneratorFacade;


    @Test
    void generatehtmlCode() {
        HtmlCodeResult result=aiCodeGeneratorService.generateHtmlCode("做一个程序员yupi的个人博客，不超过20行");
        Assertions.assertNotNull( result);

    }

    @Test
    void generatemultiFileCode() {
        MultiFileCodeResult result=aiCodeGeneratorService.generateMultiFileCode("做一个程序员yupi的留言板，不超过50行");
        Assertions.assertNotNull( result);
    }

    @Test
    void testChatMemory(){
        System.out.println("========== 开始测试聊天记忆 ==========");
        System.out.println("RedisChatMemoryStore 类型: " + redisChatMemoryStore.getClass().getName());

        // 先清空之前的记忆，确保测试干净
        redisChatMemoryStore.deleteMessages(1);
        redisChatMemoryStore.deleteMessages(2);
        System.out.println("已清空 memoryId=1 和 memoryId=2 的记忆");

        // 清空后立即检查
        var before1 = redisChatMemoryStore.getMessages(1);
        var before2 = redisChatMemoryStore.getMessages(2);
        System.out.println("清空后 memoryId=1 的消息数: " + (before1 != null ? before1.size() : 0));
        System.out.println("清空后 memoryId=2 的消息数: " + (before2 != null ? before2.size() : 0));

        try {
            HtmlCodeResult result = aiCodeGeneratorService.generateHtmlCode( "生成一个最简单的HTML页面，只有h1标签");
            Assertions.assertNotNull(result);
            System.out.println("第1次调用完成 - memoryId=1");
        } catch (Exception e) {
            System.err.println("第1次调用失败: " + e.getMessage());
            e.printStackTrace();
        }

        try {
            HtmlCodeResult result = aiCodeGeneratorService.generateHtmlCode( "刚才生成了什么?");
            Assertions.assertNotNull(result);
            System.out.println("第2次调用完成 - memoryId=1");
        } catch (Exception e) {
            System.err.println("第2次调用失败: " + e.getMessage());
            e.printStackTrace();
        }

        try {
            HtmlCodeResult result = aiCodeGeneratorService.generateHtmlCode( "生成一个最简单的HTML页面");
            Assertions.assertNotNull(result);
            System.out.println("第3次调用完成 - memoryId=2");
        } catch (Exception e) {
            System.err.println("第3次调用失败: " + e.getMessage());
            e.printStackTrace();
        }

        try {
            HtmlCodeResult result = aiCodeGeneratorService.generateHtmlCode( "刚才生成了什么?");
            Assertions.assertNotNull(result);
            System.out.println("第4次调用完成 - memoryId=2");
        } catch (Exception e) {
            System.err.println("第4次调用失败: " + e.getMessage());
            e.printStackTrace();
        }

        System.out.println("\n========== 从 Redis 读取记忆 ==========");
        try {
            var messages1 = redisChatMemoryStore.getMessages(1);
            var messages2 = redisChatMemoryStore.getMessages(2);

            System.out.println("memoryId=1 的消息数量: " + (messages1 != null ? messages1.size() : 0));
            System.out.println("memoryId=2 的消息数量: " + (messages2 != null ? messages2.size() : 0));

            if (messages1 != null && !messages1.isEmpty()) {
                System.out.println("\nmemoryId=1 的第一条消息类型: " + messages1.get(0).getClass().getSimpleName());
            }
            if (messages2 != null && !messages2.isEmpty()) {
                System.out.println("memoryId=2 的第一条消息类型: " + messages2.get(0).getClass().getSimpleName());
            }
        } catch (Exception e) {
            System.err.println("读取 Redis 失败: " + e.getMessage());
            e.printStackTrace();
        }
        System.out.println("=======================================");
    }

    @Test
    void generateVueProjectCodeStream() {
        Flux<String> codeStream = aiCodeGeneratorFacade.generateAndSaveCodeStream(
                "简单的个人介绍网站，总代码量不超过 200 行",
                CodeGenTypeEnum.VUE_PROJECT, 1L);
        // 阻塞等待所有数据收集完成
        List<String> result = codeStream.collectList().block();
        // 验证结果
        Assertions.assertNotNull(result);
        String completeContent = String.join("", result);
        Assertions.assertNotNull(completeContent);
    }

}
