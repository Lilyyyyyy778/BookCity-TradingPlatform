import React from 'react'
import { 
  Card, 
  Button, 
  Avatar,
  Space,
  Tabs,
  List,
  Rate,
  Tag,
  Typography,
  Divider
} from 'tdesign-react'
import { 
  UserFilledIcon,
  EditIcon,
  CartIcon,
  HeartIcon,
  SettingIcon,
  LocationIcon
} from 'tdesign-icons-react'

const { Title, Text } = Typography

const Profile: React.FC = () => {
  const userInfo = {
    name: '张三',
    avatar: '',
    level: 'VIP 3',
    points: 1250,
    joinDate: '2023-01-15',
    location: '北京市',
    bio: '热爱阅读的文学爱好者，特别喜欢科幻和历史类书籍。',
    rating: 4.8
  }

  const orders = [
    {
      id: 1,
      title: '三体',
      status: '已完成',
      date: '2024-01-15',
      price: 28.5,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=80&h=100&fit=crop'
    },
    {
      id: 2,
      title: '活着',
      status: '待收货',
      date: '2024-01-10',
      price: 22.0,
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=80&h=100&fit=crop'
    }
  ]

  const favorites = [
    {
      id: 1,
      title: '百年孤独',
      author: '加西亚·马尔克斯',
      price: 32.0,
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=80&h=100&fit=crop'
    },
    {
      id: 2,
      title: '人类简史',
      author: '尤瓦尔·赫拉利',
      price: 38.0,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=100&fit=crop'
    }
  ]

  const tabItems = [
    {
      label: '我的订单',
      value: 'orders',
      icon: <CartIcon />,
      content: (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} hoverShadow>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img 
                    src={order.image} 
                    alt={order.title}
                    className="w-16 h-20 object-cover rounded"
                  />
                  <div>
                    <Title level={5}>{order.title}</Title>
                    <Text type="secondary">订单日期: {order.date}</Text>
                    <div className="mt-1">
                      <Tag 
                        theme={order.status === '已完成' ? 'success' : 'warning'}
                        variant="light"
                      >
                        {order.status}
                      </Tag>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-semibold text-primary-600">¥{order.price}</div>
                  <Button variant="text" size="small" className="mt-2">
                    查看详情
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )
    },
    {
      label: '我的收藏',
      value: 'favorites',
      icon: <HeartIcon />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favorites.map((book) => (
            <Card key={book.id} hoverShadow className="cursor-pointer">
              <div className="flex items-center space-x-4">
                <img 
                  src={book.image} 
                  alt={book.title}
                  className="w-16 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <Title level={5}>{book.title}</Title>
                  <Text type="secondary">{book.author}</Text>
                  <div className="mt-2 text-lg font-semibold text-primary-600">¥{book.price}</div>
                </div>
                <Button variant="text" theme="danger" size="small">
                  取消收藏
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )
    },
    {
      label: '账户设置',
      value: 'settings',
      icon: <SettingIcon />,
      content: (
        <div className="space-y-6">
          <Card>
            <Title level={5} className="mb-4">基本信息</Title>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">用户名</label>
                <Text>{userInfo.name}</Text>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
                <Text>zhangsan@example.com</Text>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">手机号</label>
                <Text>138****5678</Text>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">所在地区</label>
                <Text>{userInfo.location}</Text>
              </div>
            </div>
            <Button className="mt-4" icon={<EditIcon />}>
              编辑信息
            </Button>
          </Card>

          <Card>
            <Title level={5} className="mb-4">安全设置</Title>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">登录密码</div>
                  <Text type="secondary">当前密码强度：强</Text>
                </div>
                <Button variant="text">修改</Button>
              </div>
              <Divider />
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">绑定手机</div>
                  <Text type="secondary">已绑定：138****5678</Text>
                </div>
                <Button variant="text">更换</Button>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* User Info Header */}
      <Card className="mb-6">
        <div className="flex items-center space-x-6">
          <Avatar size="80px" icon={<UserIcon />} />
          
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-2">
              <Title level={2}>{userInfo.name}</Title>
              <Tag theme="primary" variant="light">{userInfo.level}</Tag>
              <div className="flex items-center space-x-1">
                <Rate value={userInfo.rating} allowHalf readonly size="small" />
                <span className="text-gray-600">{userInfo.rating}</span>
              </div>
            </div>
            
            <Text className="text-gray-600 mb-3">{userInfo.bio}</Text>
            
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <LocationIcon />
                <span>{userInfo.location}</span>
              </div>
              <div>积分：{userInfo.points}</div>
              <div>加入时间：{userInfo.joinDate}</div>
            </div>
          </div>
          
          <Button icon={<EditIcon />}>
            编辑资料
          </Button>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="text-center">
          <div className="text-2xl font-bold text-primary-600">12</div>
          <div className="text-gray-600">待付款</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-orange-600">5</div>
          <div className="text-gray-600">待收货</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-green-600">28</div>
          <div className="text-gray-600">已完成</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-purple-600">15</div>
          <div className="text-gray-600">收藏夹</div>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <Tabs defaultValue="orders">
          {tabItems.map((item) => (
            <Tabs.TabPanel 
              key={item.value} 
              value={item.value} 
              label={
                <span className="flex items-center space-x-2">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
              }
            >
              {item.content}
            </Tabs.TabPanel>
          ))}
        </Tabs>
      </Card>
    </div>
  )
}

export default Profile