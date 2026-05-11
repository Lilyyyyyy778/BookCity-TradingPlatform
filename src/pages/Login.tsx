import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Card, 
  Button, 
  Form, 
  Input, 
  Checkbox,
  Space,
  Divider,
  MessagePlugin
} from 'tdesign-react'
import { 
  UserFilledIcon, 
  LockOnIcon,
  ChatIcon,
  Icon as QqIcon,
  Icon as WeiboIcon
} from 'tdesign-icons-react'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()

  const handleSubmit = async (e: any) => {
    if (e.validateResult === true) {
      try {
        const { username, password } = e.fields || {}
        // 后端登录使用邮箱字段，这里沿用用户名输入框的值作为邮箱/账号
        const authApi = (await import('../api/auth')).default
        await authApi.login({ email: username, password })
        MessagePlugin.success('登录成功')
        navigate('/')
      } catch (error: any) {
        const msg = error?.response?.data?.error || '登录失败，请检查账号或密码'
        MessagePlugin.error(msg)
      }
    }
  }

  const handleWechatLogin = () => {
    MessagePlugin.info('微信登录功能开发中')
  }

  const handleQQLogin = () => {
    MessagePlugin.info('QQ登录功能开发中')
  }

  const handleWeiboLogin = () => {
    MessagePlugin.info('微博登录功能开发中')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-gray-50 py-12">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">书</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">欢迎回来</h2>
          <p className="text-gray-600">登录您的书香阁账户</p>
        </div>

        <Form
          form={form}
          onSubmit={handleSubmit}
          labelWidth={0}
          className="space-y-4"
        >
          <Form.FormItem
            name="username"
            rules={[
              { required: true, message: '请输入用户名或手机号' },
              { min: 3, message: '用户名至少3个字符' }
            ]}
          >
            <Input
              prefixIcon={<UserFilledIcon />}
              placeholder="用户名/手机号/邮箱"
              size="large"
            />
          </Form.FormItem>

          <Form.FormItem
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码至少6个字符' }
            ]}
          >
            <Input
              type="password"
              prefixIcon={<LockOnIcon />}
              placeholder="密码"
              size="large"
            />
          </Form.FormItem>

          <div className="flex justify-between items-center">
            <Checkbox>记住登录</Checkbox>
            <Link to="/forgot-password" className="text-primary-600 hover:text-primary-700 text-sm">
              忘记密码？
            </Link>
          </div>

          <Button 
            theme="primary" 
            size="large" 
            block 
            type="submit"
            className="mt-6"
          >
            登录
          </Button>
        </Form>

        <Divider>或</Divider>

        <div className="space-y-3">
          <Button 
            variant="outline" 
            size="large" 
            block
            icon={<ChatIcon />}
            onClick={handleWechatLogin}
          >
            微信登录
          </Button>
          
          <Button 
            variant="outline" 
            size="large" 
            block
            icon={<QqIcon />}
            onClick={handleQQLogin}
          >
            QQ登录
          </Button>
          
          <Button 
            variant="outline" 
            size="large" 
            block
            icon={<WeiboIcon />}
            onClick={handleWeiboLogin}
          >
            微博登录
          </Button>
        </div>

        <div className="text-center mt-6">
          <span className="text-gray-600">还没有账户？</span>
          <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium ml-2">
            立即注册
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default Login