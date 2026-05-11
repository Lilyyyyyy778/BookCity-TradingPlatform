import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Button, 
  Input, 
  Space, 
  Badge, 
  Avatar,
  Dropdown,
  Menu,
  MessagePlugin
} from 'tdesign-react'
import { 
  SearchIcon, 
  CartIcon, 
  UserFilledIcon,
  PoweroffIcon,
  SettingIcon
} from 'tdesign-icons-react'

const Navigation: React.FC = () => {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const [cartCount, setCartCount] = useState(3)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleSearch = () => {
    if (searchValue.trim()) {
      MessagePlugin.info(`搜索: ${searchValue}`)
    }
  }

  const handleLogin = () => {
    navigate('/login')
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    MessagePlugin.success('已退出登录')
  }

  const userMenu = (
    <Menu>
      <Menu.MenuItem value="profile" icon={<UserFilledIcon />}>
        <Link to="/profile">个人中心</Link>
      </Menu.MenuItem>
      <Menu.MenuItem value="settings" icon={<SettingIcon />}>
        设置
      </Menu.MenuItem>
    
      <Menu.MenuItem value="logout" icon={<PoweroffIcon />} onClick={handleLogout}>
        退出登录
      </Menu.MenuItem>
    </Menu>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">书</span>
          </div>
          <span className="text-xl font-bold text-gray-900">书香阁</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-lg mx-8">
          <Space>
            <Input
              placeholder="搜索书名、作者或ISBN..."
              value={searchValue}
              onChange={setSearchValue}
              suffixIcon={<SearchIcon />}
              onEnter={handleSearch}
              className="w-80"
            />
            <Button onClick={handleSearch}>
              搜索
            </Button>
          </Space>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center space-x-4">
          {/* Cart */}
          <Badge count={cartCount} dot={false}>
            <Button 
              variant="text" 
              onClick={() => navigate('/cart')}
              className="text-gray-600 hover:text-primary-600"
            >
              <CartIcon />
            </Button>
          </Badge>

          {/* User Section */}
          {isLoggedIn ? (
            <Dropdown trigger="hover" panelTopContent={userMenu} placement="bottom-right">
              <Button variant="text" className="flex items-center space-x-2">
                <Avatar size="small">用户</Avatar>
                <span className="text-gray-700">张三</span>
              </Button>
            </Dropdown>
          ) : (
            <Space>
              <Button variant="text" onClick={handleLogin}>
                登录
              </Button>
              <Button onClick={() => navigate('/register')}>
                注册
              </Button>
            </Space>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navigation