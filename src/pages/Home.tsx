import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Button, 
  Space, 
  Row, 
  Col, 
  Tag,
  Rate,
  Statistic,
  Divider,
  Typography
} from 'tdesign-react'
import { 
  BookOpenIcon, 
  StarIcon, 
  CartIcon,
  TrendingUpIcon,
  UserFilledIcon
} from 'tdesign-icons-react'
import bookApi, { type Book as ApiBook } from '../api/books'

const { Title, Paragraph } = Typography

const Home: React.FC = () => {
  const [books, setBooks] = useState<ApiBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await bookApi.getAll();
        setBooks(data);
      } catch (error) {
        console.error('获取书籍数据失败', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 页面标题 */}
      <div className="text-center mb-12">
        <Title level="h1" className="text-4xl font-bold text-gray-900 mb-4">
          书香阁 - 二手书交易平台
        </Title>
        <Paragraph className="text-xl text-gray-600 max-w-3xl mx-auto">
          发现优质的二手书籍，享受环保阅读的同时节省开支。
        </Paragraph>
      </div>

      {/* 统计信息 */}
      <Row gutter={16} className="mb-8">
        <Col xs={12} sm={6} lg={3}>
          <Card>
            <Statistic 
              title="在售书籍" 
              value={books.length}
              prefix={<BookOpenIcon />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <Card>
            <Statistic 
              title="平均评分" 
              value={4.7}
              prefix={<StarIcon />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <Card>
            <Statistic 
              title="今日浏览" 
              value={1247}
              prefix={<TrendingUpIcon />}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6} lg={3}>
          <Card>
            <Statistic 
              title="活跃用户" 
              value={856}
              prefix={<UserFilledIcon />}
            />
          </Card>
        </Col>
      </Row>

      <Divider />

      {/* 书籍列表 */}
      <Title level="h2" className="text-2xl font-semibold mb-6">
        热门书籍
      </Title>
      
      <Row gutter={[16, 16]}>
        {books.map((book) => (
          <Col key={book.id} xs={12} sm={6} lg={4}>
            <Card 
              cover={
                <img 
                  alt={book.title}
                  src={book.image}
                  className="h-48 object-cover"
                />
              }
              actions={[
                <Button key="cart" variant="text" icon={<CartIcon />}>
                  加入购物车
                </Button>,
                <Button key="detail" type="button">
                  查看详情
                </Button>
              ]}
            >
              <div className="p-4">
                <Title level="h3" className="text-lg font-semibold mb-2 truncate">
                  {book.title}
                </Title>
                <Paragraph className="text-gray-600 mb-2">
                  {book.author}
                </Paragraph>
                
                <Space className="mb-3" size="small">
                  <Tag theme="primary" variant="light">
                    {book.category}
                  </Tag>
                  <Tag theme="success" variant="light">
                    {book.condition}
                  </Tag>
                </Space>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Rate value={book.rating} disabled size="small" />
                    <span className="text-sm text-gray-500">{book.rating}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-primary-600">
                      ¥{book.price}
                    </span>
                    {book.originalPrice && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        ¥{book.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
                
                <Paragraph className="text-sm text-gray-500 line-clamp-2">
                  {book.description}
                </Paragraph>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Home;