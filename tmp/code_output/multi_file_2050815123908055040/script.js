// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('loginForm');
  const errorMessage = document.getElementById('errorMessage');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); // 阻止表单默认提交行为

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // 简单的客户端验证
    if (username === '' || password === '') {
      errorMessage.textContent = '请输入用户名和密码';
      return;
    }

    // 模拟登录请求
    console.log('登录请求：', { username, password });

    // 简单演示：假设用户名是"admin"，密码是"123456"登录成功
    if (username === 'admin' && password === '123456') {
      errorMessage.textContent = '';
      alert('登录成功！');
      // 在这里可以重定向到其他页面
      // window.location.href = '/dashboard';
    } else {
      errorMessage.textContent = '用户名或密码错误';
    }
  });
});