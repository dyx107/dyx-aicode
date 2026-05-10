// script.js —— 注册表单客户端验证 & 交互反馈

(function() {
  'use strict';

  // DOM 元素
  const form = document.getElementById('registerForm');
  const username = document.getElementById('username');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const agreeTerms = document.getElementById('agreeTerms');

  // 错误显示元素
  const usernameError = document.getElementById('usernameError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const confirmError = document.getElementById('confirmError');
  const termsError = document.getElementById('termsError');

  // 辅助：显示错误
  function setError(element, message) {
    element.textContent = message;
  }

  // 辅助：清除错误
  function clearError(element) {
    element.textContent = '';
  }

  // 实时校验（失焦/输入时即时反馈）
  // 用户名校验
  username.addEventListener('blur', function() {
    validateUsername();
  });
  username.addEventListener('input', function() {
    if (this.value.length >= 3) clearError(usernameError);
  });

  function validateUsername() {
    const value = username.value.trim();
    if (value === '') {
      setError(usernameError, '用户名不能为空');
      return false;
    } else if (value.length < 3) {
      setError(usernameError, '用户名至少需要3个字符');
      return false;
    } else {
      clearError(usernameError);
      return true;
    }
  }

  // 邮箱校验
  email.addEventListener('blur', function() {
    validateEmail();
  });
  email.addEventListener('input', function() {
    if (this.validity.valid) clearError(emailError);
  });

  function validateEmail() {
    const value = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === '') {
      setError(emailError, '邮箱地址不能为空');
      return false;
    } else if (!emailPattern.test(value)) {
      setError(emailError, '请输入有效的邮箱地址');
      return false;
    } else {
      clearError(emailError);
      return true;
    }
  }

  // 密码校验
  password.addEventListener('blur', function() {
    validatePassword();
  });
  password.addEventListener('input', function() {
    if (this.value.length >= 8) clearError(passwordError);
    // 如果确认密码不为空，同步检查确认密码
    if (confirmPassword.value.length > 0) validateConfirm();
  });

  function validatePassword() {
    const value = password.value;
    if (value === '') {
      setError(passwordError, '密码不能为空');
      return false;
    } else if (value.length < 8) {
      setError(passwordError, '密码长度至少为8位');
      return false;
    } else {
      clearError(passwordError);
      return true;
    }
  }

  // 确认密码校验
  confirmPassword.addEventListener('blur', function() {
    validateConfirm();
  });
  confirmPassword.addEventListener('input', function() {
    if (this.value === password.value) clearError(confirmError);
  });

  function validateConfirm() {
    const pass = password.value;
    const confirm = confirmPassword.value;
    if (confirm === '') {
      setError(confirmError, '请再次输入密码');
      return false;
    } else if (pass !== confirm) {
      setError(confirmError, '两次密码不一致');
      return false;
    } else {
      clearError(confirmError);
      return true;
    }
  }

  // 条款校验 (在提交时统一拦截)
  function validateTerms() {
    if (!agreeTerms.checked) {
      setError(termsError, '请先同意服务条款和隐私政策');
      return false;
    } else {
      clearError(termsError);
      return true;
    }
  }

  // 点击复选框时清除条款错误
  agreeTerms.addEventListener('change', function() {
    if (this.checked) clearError(termsError);
  });

  // 表单提交：阻止默认 & 执行完整验证
  form.addEventListener('submit', function(event) {
    event.preventDefault();   // 阻止真实提交

    // 执行所有校验
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirm();
    const isTermsValid = validateTerms();

    // 如果全部通过，展示成功提示（模拟注册成功）
    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
      // 将按钮临时改为成功态（交互反馈）
      const btn = document.getElementById('registerBtn');
      const originalText = btn.textContent;
      btn.textContent = '✅ 注册成功！';
      btn.style.background = '#2a7a5e';
      btn.style.transform = 'scale(1.02)';
      btn.disabled = true;   // 防止多次点击

      // 模拟延迟后重置（演示用）
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';       // 恢复CSS变量
        btn.style.transform = '';
        btn.disabled = false;
        // 同时清空表单？ 用户可选择，这里为了体验不清空，仅演示完成状态
        // 但重置错误信息
        clearError(usernameError);
        clearError(emailError);
        clearError(passwordError);
        clearError(confirmError);
        clearError(termsError);
        // 可额外重置为未注册状态，但保留数据更自然
        // 如果希望重置： form.reset(); 但是会清空所有输入，这里选择手动重置提示
        // form.reset();  // 如需要可取消注释
        // 但为了不突兀，将按钮文字恢复即可。
      }, 1800);
    } else {
      // 如果有错误，将第一个错误输入框聚焦
      const firstError = form.querySelector('.error-message:not(:empty)');
      if (firstError) {
        const input = firstError.closest('.form-group')?.querySelector('input');
        if (input) input.focus();
      }
    }
  });

  // 额外：登录链接点击仅演示（无跳转）
  const loginLink = document.querySelector('.login-link');
  if (loginLink) {
    loginLink.addEventListener('click', function(e) {
      e.preventDefault();
      alert('模拟跳转至登录页 (演示交互)');
    });
  }

  // 条款链接点击同样阻止跳转
  const termsLinks = document.querySelectorAll('.terms-link');
  termsLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      alert('查看条款 (演示)');
    });
  });

})();