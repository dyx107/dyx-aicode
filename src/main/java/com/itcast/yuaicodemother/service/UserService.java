package com.itcast.yuaicodemother.service;

import com.itcast.yuaicodemother.model.dto.user.UserQueryRequest;
import com.itcast.yuaicodemother.model.vo.LoginUserVO;
import com.itcast.yuaicodemother.model.vo.UserVO;
import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.core.service.IService;
import com.itcast.yuaicodemother.model.entity.User;
import jakarta.servlet.http.HttpServletRequest;

import java.util.List;

/**
 * 用户 服务层。
 *
 * @author <a href="https://github.com/liyupi">程序员鱼皮</a>
 */
public interface UserService extends IService<User> {

    //用户注册
    long userRegister(String userAccount,String userPassword ,String checkPassword);

    //密码加密
    String getEncryptPassword(String userPassword);

    //获取已脱敏的数据
    LoginUserVO getLoginUserVO(User user);

    LoginUserVO userLogin(String userAccount, String userPassword, HttpServletRequest request);

    User getLoginUser(HttpServletRequest request);

    boolean userLogout(HttpServletRequest request);

    /**
     * 获取脱敏的已登录用户信息
     *
     * @return
     */
    UserVO getUserVO(User user);

    /**
     * 获取脱敏的已登录用户信息
     * @Param userList
     * @return
     */
    List<UserVO> getUserVOList(List<User> user);

    /**
     * 获取查询条件
     * @Param userQueryRequest
     * @return
     */
    QueryWrapper getQueryWrapper(UserQueryRequest userQueryRequest);
}
