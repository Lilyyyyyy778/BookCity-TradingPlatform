import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { 
  Card, 
  Button, 
  Space, 
  Row, 
  Col, 
  Tag,
  Rate,
  Divider,
  Typography,
  InputNumber,
  MessagePlugin,
  Tabs
} from 'tdesign-react'
import { 
  CartIcon, 
  HeartIcon,
  ShareIcon,
  BookOpenIcon,
  UserFilledIcon
} from 'tdesign-icons-react'

import bookApi from '../api/books'
import cartApi from '../api/cart'

const { Title, Paragraph } = Typography

const BookDetail: React.FC = () => {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [book, setBook] = useState<any | null>(null)

  useEffect(() => {
    const loadBook = async () => {
      if (!id) return
      try {
        const data = await bookApi.getById(id)
        setBook(data)
      } catch (error) {
        console.error('获取书籍详情失败:', error)
        MessagePlugin.error('获取书籍详情失败')
      } finally {
        setLoading(false)
      }
    }

    loadBook()
  }, [id])

  const handleAddToCart = async () => {
    if (!book) return
    try {
      await cartApi.addItem(book.id, quantity)
      MessagePlugin.success(`已添加 ${quantity} 本《${book.title}》到购物车`)
    } catch (error: any) {
      const msg = error?.response?.data?.error || '加入购物车失败，请稍后重试'
      MessagePlugin.error(msg)
    }
  }

  const handleBuyNow = () => {
    MessagePlugin.info('跳转到购买页面')
  }

  const handleLike = () => {
    MessagePlugin.info('已添加到收藏')
  }

  const handleShare = () => {
    MessagePlugin.info('分享链接已复制')
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
        未找到该书籍
      </div>
    )
  }

  const tabItems = [
    {
      label: '书籍详情',
      value: 'details',
      content: (
        <div className="space-y-4">
          <Paragraph>{book.description}</Paragraph>
          <Divider />
          <Row gutter={16}>
            <Col span={6}>
              <strong>出版社:</strong> {book.publisher || '未知'}
            </Col>
            <Col span={6}>
              <strong>出版时间:</strong> {book.publish_date || '未知'}
            </Col>
            <Col span={6}>
              <strong>页数:</strong> {book.pages || '-'}页
            </Col>
            <Col span={6}>
              <strong>语言:</strong> {book.language || '未知'}
            </Col>
          </Row>
        </div>
      )
    },
    {
      label: '卖家信息',
      value: 'seller',
      content: (
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <UserFilledIcon className="text-primary-600" />
            </div>
            <div>
              <Title level="h4">{book.seller_name || '卖家'}</Title>
              <div className="flex items-center space-x-2">
                <Rate value={book.rating || 0} allowHalf disabled size="small" />
                <span className="text-gray-600">{book.rating || 0}</span>
              </div>
            </div>
          </div>
          <Divider />
          <Row gutter={16}>
            <Col span={8}>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">-</div>
                <div className="text-gray-600">累计销售</div>
              </div>
            </Col>
            <Col span={8}>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">98%</div>
                <div className="text-gray-600">好评率</div>
              </div>
            </Col>
            <Col span={8}>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">24h</div>
                <div className="text-gray-600">平均发货</div>
              </div>
            </Col>
          </Row>
        </div>
      )
    },
    {
      label: '用户评价',
      value: 'reviews',
      content: (
        <div className="space-y-4">
          <div className="flex items-center space-x-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">{book.rating || 0}</div>
              <Rate value={book.rating || 0} allowHalf disabled />
              <div className="text-gray-600">{book.reviewCount || 0} 条评价</div>
            </div>
            <div className="flex-1">
              {/* Rating distribution would go here */}
            </div>
          </div>
          <Divider />
          <div className="text-center text-gray-500">
            暂无评价，快来成为第一个评论者吧！
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Row gutter={32}>
        {/* Book Image */}
        <Col xs={24} lg={8}>
          <Card className="sticky top-4">
            <img 
              src={book.image || (book.images?.[0] ?? '')} 
              alt={book.title}
              className="w-full rounded-lg shadow-md"
            />
          </Card>
        </Col>

        {/* Book Info */}
        <Col xs={24} lg={16}>
          <div className="space-y-6">
            {/* Title and Basic Info */}
            <div>
              <Title level="h2">{book.title}</Title>
              <Paragraph className="text-xl text-gray-600">{book.author}</Paragraph>
              
              <Space className="mt-4">
                <Tag theme="primary" variant="light">{book.condition}</Tag>
                <Tag size="medium" variant="outline">{book.category}</Tag>
                <div className="flex items-center space-x-2">
                  <Rate value={book.rating} allowHalf disabled size="small" />
                  <span className="text-gray-600">{book.rating} ({book.reviewCount} 评价)</span>
                </div>
              </Space>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center space-x-4">
                <div>
                  <span className="text-3xl font-bold text-primary-600">¥{book.price}</span>
                  <span className="text-lg text-gray-500 line-through ml-2">¥{book.originalPrice}</span>
                  <div className="text-green-600 font-medium mt-1">节省 {(book.originalPrice - book.price).toFixed(1)}元</div>
                </div>
                <Tag theme="success" variant="light">
                  6.3折
                </Tag>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div>
              <Space align="center">
                <span className="text-gray-700">数量:</span>
                <InputNumber 
                  value={quantity} 
                  onChange={(value) => setQuantity(value as number)}
                  min={1}
                  max={10}
                  style={{ width: '100px' }}
                />
              </Space>
              
              <Space className="mt-4" size="large">
                <Button 
                  theme="primary" 
                  size="large"
                  onClick={handleBuyNow}
                  icon={<CartIcon />}
                >
                  立即购买
                </Button>
                <Button 
                  variant="outline" 
                  size="large"
                  onClick={handleAddToCart}
                >
                  加入购物车
                </Button>
                <Button 
                  variant="text" 
                  icon={<HeartIcon />}
                  onClick={handleLike}
                >
                  收藏
                </Button>
                <Button 
                  variant="text" 
                  icon={<ShareIcon />}
                  onClick={handleShare}
                >
                  分享
                </Button>
              </Space>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-white rounded-lg border">
                <BookOpenIcon className="text-primary-600 mx-auto" />
                <div className="text-sm text-gray-600 mt-1">正版保障</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg border">
                <div className="text-primary-600 font-bold">7天</div>
                <div className="text-sm text-gray-600">无理由退货</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg border">
                <div className="text-primary-600 font-bold">24h</div>
                <div className="text-sm text-gray-600">快速发货</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg border">
                <div className="text-primary-600 font-bold">包邮</div>
                <div className="text-sm text-gray-600">满59元</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8">
            <Tabs defaultValue="details">
              {tabItems.map((item) => (
                <Tabs.TabPanel key={item.value} value={item.value} label={item.label}>
                  {item.content}
                </Tabs.TabPanel>
              ))}
            </Tabs>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default BookDetail