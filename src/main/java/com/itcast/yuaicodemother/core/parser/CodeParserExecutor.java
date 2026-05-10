package com.itcast.yuaicodemother.core.parser;

import com.itcast.yuaicodemother.exception.BusinessException;
import com.itcast.yuaicodemother.exception.ErrorCode;
import com.itcast.yuaicodemother.model.enums.CodeGenTypeEnum;
import org.aspectj.apache.bcel.classfile.Code;

public class CodeParserExecutor {
    private static final HtmlCodeParser htmlCodeParser = new HtmlCodeParser();
    private static final MultiFileCodeParser multiFileCodeParser = new MultiFileCodeParser();
    public static Object executeParser(String codeContent, CodeGenTypeEnum codeGenTypeEnum){
        return switch (codeGenTypeEnum){
            case HTML -> htmlCodeParser.parseCode(codeContent);
            case MULTI_FILE -> multiFileCodeParser.parseCode(codeContent);
            default -> throw new BusinessException(ErrorCode.SYSTEM_ERROR,"不支持的代码生成类型");

        };
    }
}
