import React from 'react'
import { Layout as TLayout } from 'tdesign-react'
import Navigation from './Navigation.tsx'

const { Header, Content, Footer } = TLayout

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <TLayout className="min-h-screen gradient-bg">
      <Header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <Navigation />
      </Header>
      
      <Content className="flex-1">
        {children}
      </Content>
      
      <Footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <h3 className="text-xl font-bold text-white mb-4">书香阁</h3>
              <p className="text-gray-300">
                专业的二手书籍交易平台，让闲置书籍重获新生。
                我们致力于为读者提供优质的二手书籍交易服务。
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">快速链接</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="/" className="hover:text-primary-400 transition-colors">首页</a></li>
                <li><a href="/#categories" className="hover:text-primary-400 transition-colors">分类浏览</a></li>
                <li><a href="/#new-arrivals" className="hover:text-primary-400 transition-colors">新书上架</a></li>
                <li><a href="/#bestsellers" className="hover:text-primary-400 transition-colors">热门书籍</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">联系我们</h4>
              <ul className="space-y-2 text-gray-300">
                <li>客服热线：400-123-4567</li>
                <li>邮箱：service@bookmarket.com</li>
                <li>工作时间：9:00-18:00</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
            <p>&copy; 2025 书香阁二手书籍交易平台. 保留所有权利.</p>
          </div>
        </div>
      </Footer>
    </TLayout>
  )
}

export default Layout