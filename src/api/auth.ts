import apiClient from './client';

export interface User {
  id: string;
  username: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  phone?: string;
  address?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

const authApi = {
  // 用户登录
  async login(loginData: LoginData): Promise<{ token: string; user: User }> {
    try {
      const response = await apiClient.post('/auth/login', loginData);
      const { token, user } = response.data;
      
      // 保存到本地存储
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      console.error('登录失败:', error);
      throw error;
    }
  },

  // 用户注册
  async register(registerData: RegisterData): Promise<{ token: string; user: User }> {
    try {
      const response = await apiClient.post('/auth/register', registerData);
      const { token, user } = response.data;
      
      // 保存到本地存储
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      console.error('注册失败:', error);
      throw error;
    }
  },

  // 验证令牌
  async verifyToken(): Promise<{ valid: boolean; user?: User }> {
    try {
      const response = await apiClient.get('/auth/verify');
      return response.data;
    } catch (error) {
      console.error('令牌验证失败:', error);
      return { valid: false };
    }
  },

  // 退出登录
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // 可选：重定向到登录页
    window.location.href = '/login';
  },

  // 获取当前用户
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // 获取令牌
  getToken(): string | null {
    return localStorage.getItem('token');
  },

  // 检查是否已登录
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
};

export default authApi;