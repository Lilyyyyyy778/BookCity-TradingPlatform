import React, { useEffect, useState } from 'react'
import { 
  Card, 
  Button, 
  Table, 
  InputNumber, 
  Space,
  Checkbox,
  MessagePlugin,
  Typography,
  Divider
} from 'tdesign-react'
import { 
  DeleteIcon, 
  CartIcon,
  ArrowRightIcon
} from 'tdesign-icons-react'

import cartApi, { type CartItem } from '../api/cart'

const { Title, Text } = Typography

const Cart: React.FC = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCart = async () => {
      try {
        const items = await cartApi.getCart()
        setCartItems(items)
        setSelectedItems(items.map((item) => item.id))
      } catch (error) {
        console.error('获取购物车失败:', error)
        MessagePlugin.error('获取购物车失败，请稍后重试')
      } finally {
        setLoading(false)
      }
    }

    loadCart()
  }, [])

  const handleQuantityChange = async (id: string, quantity: number) => {
    setCartItems(items => 
      items.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    )
    const item = cartItems.find((i) => i.id === id)
    if (item) {
      try {
        await cartApi.updateItem(item.book_id, quantity)
      } catch (error) {
        MessagePlugin.error('更新数量失败')
      }
    }
  }

  const handleDelete = async (id: string) => {
    const item = cartItems.find((i) => i.id === id)
    setCartItems(items => items.filter(item => item.id !== id))
    setSelectedItems(prev => prev.filter(itemId => itemId !== id))
    try {
      if (item) {
        await cartApi.removeItem(item.book_id)
      }
      MessagePlugin.success('已从购物车删除')
    } catch {
      MessagePlugin.error('删除失败')
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(cartItems.map(item => item.id))
    } else {
      setSelectedItems([])
    }
  }

  const handleSelectItem = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedItems(prev => [...prev, id])
    } else {
      setSelectedItems(prev => prev.filter(itemId => itemId !== id))
    }
  }

  const selectedItemsData = cartItems.filter(item => selectedItems.includes(item.id))
  const totalPrice = selectedItemsData.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalQuantity = selectedItemsData.reduce((sum, item) => sum + item.quantity, 0)

  const columns = [
    {
      colKey: 'selected',
      title: (
        <Checkbox
          checked={selectedItems.length === cartItems.length && cartItems.length > 0}
          indeterminate={selectedItems.length > 0 && selectedItems.length < cartItems.length}
          onChange={handleSelectAll}
        />
      ),
      width: 60,
      cell: ({ row }: any) => (
        <Checkbox
          checked={selectedItems.includes(row.id)}
          onChange={(checked) => handleSelectItem(row.id, checked)}
        />
      ),
    },
    {
      colKey: 'book',
      title: '商品信息',
      width: 400,
      cell: ({ row }: any) => (
        <div className="flex items-center space-x-4">
          <img 
            src={(row.images && row.images[0]) || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=100&h=120&fit=crop'} 
            alt={row.title}
            className="w-16 h-20 object-cover rounded"
          />
          <div>
            <Title level="h5" className="mb-1">{row.title}</Title>
            <Text className="text-gray-500">{row.author}</Text>
            <div className="mt-1">
              <span className="text-sm text-primary-600">{row.condition}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      colKey: 'price',
      title: '单价',
      width: 120,
      cell: ({ row }: any) => (
        <span className="text-lg font-semibold text-primary-600">¥{row.price}</span>
      ),
    },
    {
      colKey: 'quantity',
      title: '数量',
      width: 150,
      cell: ({ row }: any) => (
        <InputNumber
          value={row.quantity}
          min={1}
          max={10}
          onChange={(value) => handleQuantityChange(row.id, value as number)}
        />
      ),
    },
    {
      colKey: 'subtotal',
      title: '小计',
      width: 120,
      cell: ({ row }: any) => (
        <span className="text-lg font-semibold">¥{(row.price * row.quantity).toFixed(1)}</span>
      ),
    },
    {
      colKey: 'actions',
      title: '操作',
      width: 100,
      cell: ({ row }: any) => (
        <Button 
          variant="text" 
          theme="danger"
          icon={<DeleteIcon />}
          onClick={() => handleDelete(row.id)}
        >
          删除
        </Button>
      ),
    },
  ]

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      MessagePlugin.warning('请选择要购买的商品')
      return
    }
    MessagePlugin.info('跳转到结算页面')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
          <Title level="h2" className="flex items-center">
            <CartIcon className="mr-2" />
            购物车
          </Title>
      </div>

      {loading ? (
        <Card className="text-center py-12">
          <CartIcon className="text-6xl text-gray-300 mx-auto mb-4" />
          <Title level="h3" className="mb-2">加载中...</Title>
        </Card>
      ) : cartItems.length === 0 ? (
        <Card className="text-center py-12">
          <CartIcon className="text-6xl text-gray-300 mx-auto mb-4" />
          <Title level="h3" className="mb-2">购物车是空的</Title>
          <Text className="text-gray-500 mb-6">快去挑选一些心仪的书籍吧！</Text>
          <Button theme="primary">去购物</Button>
        </Card>
      ) : (
        <>
          <Card>
            <Table
              data={cartItems}
              columns={columns}
              rowKey="id"
              size="medium"
            />
          </Card>

          <div className="mt-6">
            <Card>
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <Checkbox
                    checked={selectedItems.length === cartItems.length && cartItems.length > 0}
                    indeterminate={selectedItems.length > 0 && selectedItems.length < cartItems.length}
                    onChange={handleSelectAll}
                  >
                    全选
                  </Checkbox>
                  <Button 
                    variant="text" 
                    theme="danger"
                    onClick={() => {
                      setCartItems(items => items.filter(item => !selectedItems.includes(item.id)))
                      setSelectedItems([])
                    }}
                  >
                    删除选中
                  </Button>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-right">
                    <div className="text-lg">
                      已选 <span className="font-semibold text-primary-600">{totalQuantity}</span> 件商品
                    </div>
                    <div className="text-2xl font-bold text-primary-600">
                      合计: ¥{totalPrice.toFixed(1)}
                    </div>
                  </div>
                  
                  <Button 
                    theme="primary" 
                    size="large"
                    disabled={selectedItems.length === 0}
                    onClick={handleCheckout}
                    icon={<ArrowRightIcon />}
                  >
                    去结算
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Recommendations */}
          <Divider>猜你喜欢</Divider>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                title: '追风筝的人',
                author: '卡勒德·胡赛尼',
                price: 26.5,
                image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=150&h=200&fit=crop'
              },
              {
                title: '人类简史',
                author: '尤瓦尔·赫拉利',
                price: 38.0,
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=200&fit=crop'
              },
              {
                title: '红楼梦',
                author: '曹雪芹',
                price: 45.0,
                image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=150&h=200&fit=crop'
              },
              {
                title: '挪威的森林',
                author: '村上春树',
                price: 24.0,
                image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=150&h=200&fit=crop'
              }
            ].map((book, index) => (
              <Card key={index} hoverShadow className="cursor-pointer">
                <img 
                  src={book.image} 
                  alt={book.title}
                  className="w-full h-32 object-cover rounded mb-3"
                />
                <Title level="h5" className="mb-1">{book.title}</Title>
                <Text className="text-gray-500 text-sm">{book.author}"</Text>
                <div className="mt-2 text-lg font-semibold text-primary-600">¥{book.price}</div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Cart