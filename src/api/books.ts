import apiClient from './client';

export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  price: number;
  originalPrice?: number;
  condition: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  image?: string;
  images?: string[];
  sellerName?: string;
  stockQuantity: number;
  createdAt: string;
}

const bookApi = {
  // 获取所有书籍
  async getAll(): Promise<Book[]> {
    try {
      const response = await apiClient.get('/books');
      return response.data;
    } catch (error) {
      console.error('获取书籍列表失败:', error);
      throw error;
    }
  },

  // 获取单本书籍
  async getById(id: string): Promise<Book> {
    try {
      const response = await apiClient.get(`/books/${id}`);
      return response.data;
    } catch (error) {
      console.error(`获取书籍ID ${id} 失败:`, error);
      throw error;
    }
  },

  // 搜索书籍
  async search(query: string, category?: string): Promise<Book[]> {
    try {
      const params = category ? { category } : {};
      const response = await apiClient.get(`/books/search/${encodeURIComponent(query)}`, { params });
      return response.data;
    } catch (error) {
      console.error('搜索书籍失败:', error);
      throw error;
    }
  },

  // 创建新书籍
  async create(bookData: Partial<Book>): Promise<Book> {
    try {
      const response = await apiClient.post('/books', bookData);
      return response.data;
    } catch (error) {
      console.error('创建书籍失败:', error);
      throw error;
    }
  },

  // 更新书籍
  async update(id: string, bookData: Partial<Book>): Promise<Book> {
    try {
      const response = await apiClient.put(`/books/${id}`, bookData);
      return response.data;
    } catch (error) {
      console.error(`更新书籍ID ${id} 失败:`, error);
      throw error;
    }
  },

  // 删除书籍
  async delete(id: string): Promise<void> {
    try {
      await apiClient.delete(`/books/${id}`);
    } catch (error) {
      console.error(`删除书籍ID ${id} 失败:`, error);
      throw error;
    }
  }
};

export default bookApi;