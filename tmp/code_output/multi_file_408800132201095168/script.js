// script.js — 登录页面的所有交互（表单验证 & 反馈）
(function() {
  "use strict";

  // ---------- DOM 引用 ----------
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');
  const feedbackMsg = document.getElementById('feedbackMessage');
  const forgotLink = document.getElementById('forgotLink');
  const registerLink = document.getElementById('registerLink');

  // ---------- 工具：清空错误状态 ----------
  function clearErrors() {
    usernameError.textContent = '';
    passwordError.textContent = '';
    usernameInput.classList.remove('input-error');  // 如有需要可加样式
    passwordInput.classList.remove('input-error');
    feedbackMsg.textContent = '';
    feedbackMsg.className = 'feedback-message'; // 重置为无样式
  }

  // ---------- 显示字段错误 ----------
  function setFieldError(inputElement, errorElement, message) {
    errorElement.textContent = message;
    inputElement.classList.add('input-error');
  }

  // ---------- 显示全局反馈（成功/错误） ----------
  function showFeedback(message, type = 'error') {
    feedbackMsg.textContent = message;
    feedbackMsg.className = 'feedback-message ' + type; // 'success' 或 'error'
  }

  // ---------- 表单验证核心 ----------
  function validateForm() {
    let isValid = true;
    // 清除旧错误
    clearErrors();

    // 1. 验证 username (不能为空, 简单邮箱/文本格式)
    const username = usernameInput.value.trim();
    if (username === '') {
      setFieldError(usernameInput, usernameError, '请输入用户名或邮箱');
      isValid = false;
    } else if (username.length < 2) {
      setFieldError(usernameInput, usernameError, '用户名至少2个字符');
      isValid = false;
    } else if (username.includes('@')) {
      // 若有 @ 则简单检查邮箱格式 (包含点)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(username)) {
        setFieldError(usernameInput, usernameError, '邮箱格式不正确');
        isValid = false;
      }
    }
    // 其它情况(普通用户名)视为有效

    // 2. 验证密码 (至少6位)
    const password = passwordInput.value;
    if (password === '') {
      setFieldError(passwordInput, passwordError, '密码不能为空');
      isValid = false;
    } else if (password.length < 6) {
      setFieldError(passwordInput, passwordError, '密码至少需要6位字符');
      isValid = false;
    }

    return isValid;
  }

  // ---------- 登录提交处理 ----------
  function handleLogin(event) {
    event.preventDefault(); // 阻止真正提交

    // 执行验证
    if (!validateForm()) {
      // 验证失败，全局提示（可选）
      showFeedback('请修正表单中的错误', 'error');
      return;
    }

    // --- 验证通过 -> 模拟登录成功 ---
    const username = usernameInput.value.trim();
    // 清除字段错误信息
    clearErrors();

    // 显示成功反馈
    showFeedback(`欢迎，${username}！登录演示成功 (无后端)`, 'success');

    // 可选：在控制台输出信息
    console.log(`[登录演示] 用户名: ${username}, 密码: ${passwordInput.value.length} 位`);

    // 在实际场景中，此处可发起fetch请求。这里仅仅作为交互演示。
    // (为演示效果，不清空表单，以便用户看到输入内容)
    // 但可以禁用按钮防重复提交? 为了交互友好，保留按钮可用。
  }

  // ---------- 辅助链接演示 ----------
  function handleForgotClick(e) {
    e.preventDefault();
    showFeedback('🔐 密码重置流程演示 (占位)', 'error');
  }

  function handleRegisterClick(e) {
    e.preventDefault();
    showFeedback('✨ 注册功能演示 (占位)', 'success');
  }

  // ---------- 绑定事件 ----------
  // 表单提交
  form.addEventListener('submit', handleLogin);

  // 忘记密码 & 注册 (演示)
  forgotLink.addEventListener('click', handleForgotClick);
  registerLink.addEventListener('click', handleRegisterClick);

  // 输入时动态清除该字段错误 (体验优化)
  usernameInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
      usernameError.textContent = '';
      this.classList.remove('input-error');
    }
  });

  passwordInput.addEventListener('input', function() {
    if (this.value.length >= 6) {
      passwordError.textContent = '';
      this.classList.remove('input-error');
    } else if (this.value.length === 0) {
      passwordError.textContent = '';
      this.classList.remove('input-error');
    }
  });

  // 点击反馈信息区域可以手动关闭 (点击置空)
  feedbackMsg.addEventListener('click', function() {
    this.textContent = '';
    this.className = 'feedback-message';
  });

})();