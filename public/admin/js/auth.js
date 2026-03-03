// Check if user is logged in
const checkAuth = () => {
  const token = getToken();
  const user = getUser();
  
  if (!token || !user) {
    return false;
  }
  
  // Check if user is admin
  if (user.role !== 'admin') {
    return false;
  }
  
  return true;
};

// Redirect to login if not authenticated
const requireAuth = () => {
  if (!checkAuth()) {
    window.location.href = '/admin/login.html';
    return false;
  }
  return true;
};

// Logout
const logout = () => {
  removeToken();
  removeUser();
  window.location.href = '/admin/login.html';
};

// Display user info in header
const displayUserInfo = () => {
  const user = getUser();
  if (user) {
    const userInfoEl = document.getElementById('userInfo');
    if (userInfoEl) {
      userInfoEl.innerHTML = `
        <span>Xin chào, ${user.name}</span>
        <button class="btn btn-sm btn-secondary" onclick="logout()">Đăng xuất</button>
      `;
    }
  }
};

// Login form handler
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const errorAlert = document.getElementById('errorAlert');
      
      errorAlert.style.display = 'none';
      
      try {
        const response = await authAPI.login(email, password);
        
        if (response.success && response.data.user.role === 'admin') {
          setToken(response.data.token);
          setUser(response.data.user);
          window.location.href = '/admin/dashboard.html';
        } else {
          errorAlert.textContent = 'Bạn không có quyền truy cập admin';
          errorAlert.style.display = 'block';
        }
      } catch (error) {
        errorAlert.textContent = error.message || 'Đăng nhập thất bại';
        errorAlert.style.display = 'block';
      }
    });
  }
  
  // Check auth on admin pages
  if (window.location.pathname.includes('/admin/') && 
      !window.location.pathname.includes('login.html')) {
    if (!requireAuth()) {
      return;
    }
    displayUserInfo();
  }
});

