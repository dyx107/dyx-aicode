package com.itcast.yuaicodemother.aop;

import com.itcast.yuaicodemother.annotation.AuthCheck;
import com.itcast.yuaicodemother.exception.BusinessException;
import com.itcast.yuaicodemother.exception.ErrorCode;
import com.itcast.yuaicodemother.model.entity.User;
import com.itcast.yuaicodemother.model.enums.UserRoleEnum;
import com.itcast.yuaicodemother.service.UserService;
import jakarta.annotation.Resource;
import jakarta.servlet.http.HttpServletRequest;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Component
@Aspect
public class AuthInterceptor {
    @Resource
    private UserService userService;
    /**
     * 拦截方法
     * @param joinPoint
     * @param authcheck
     * @return
     * @throws Throwable
     */
    @Around("@annotation(authcheck)")
    public Object doInterceptor(ProceedingJoinPoint joinPoint, AuthCheck authcheck) throws Throwable {
        String mustRole = authcheck.mustRole();
        RequestAttributes requestAttributes= RequestContextHolder.currentRequestAttributes();
        HttpServletRequest request=((ServletRequestAttributes)requestAttributes).getRequest();
        //获取当前用户权限
        User loginUser=userService.getLoginUser(request);
        UserRoleEnum mustRoleEnum = UserRoleEnum.getEnumByValue(mustRole);
        //不需要权限，直接放行
        if(mustRoleEnum==null){
            return joinPoint.proceed();

        }
        //必须有这个权限才能通过
        UserRoleEnum userRoleEnum=UserRoleEnum.getEnumByValue(loginUser.getUserRole());
        if(userRoleEnum==null){
            throw new BusinessException(ErrorCode.NO_AUTH_ERROR);

        }
        //必须是管理员权限
        if(UserRoleEnum.ADMIN.equals(mustRoleEnum)&&!UserRoleEnum.ADMIN.equals(userRoleEnum)){
            throw new BusinessException(ErrorCode.NO_AUTH_ERROR);
        }
        return joinPoint.proceed();


    }

}
