import apiClient from './client';

export interface CartItem {
  id: string;
  book_id: string;
  quantity: number;
  added_at: string;
  title: string;
  author: string;
  price: number;
  original_price?: number;
  condition: string;
  images?: string[];
  rating?: number;
  review_count?: number;
}

const cartApi = {
  async getCart(): Promise<CartItem[]> {
    const response = await apiClient.get('/cart');
    return response.data;
  },

  async addItem(bookId: string, quantity = 1): Promise<CartItem[]> {
    const response = await apiClient.post('/cart', { bookId, quantity });
    return response.data;
  },

  async updateItem(bookId: string, quantity: number): Promise<CartItem[]> {
    const response = await apiClient.put(`/cart/${bookId}`, { quantity });
    return response.data;
  },

  async removeItem(bookId: string): Promise<CartItem[]> {
    const response = await apiClient.delete(`/cart/${bookId}`);
    return response.data;
  },
};

export default cartApi;

