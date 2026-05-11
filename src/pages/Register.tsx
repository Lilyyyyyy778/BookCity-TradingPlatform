import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Card, 
  Button, 
  Form, 
  Input, 
  Checkbox,
  MessagePlugin
} from 'tdesign-react'
import { 
  UserFilledIcon, 
  LockOnIcon,
  BoneIcon as PhoneIcon,
  MailIcon
} from 'tdesign-icons-react'

const Register: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()

  const handleSubmit = async (e: any) => {
    if (e.validateResult === true) {
      try {
        const { username, email, password } = e.fields || {}
        const authApi = (await import('../api/auth')).default
        await authApi.register({ username, email, password })
        MessagePlugin.success('注册成功，已自动登录')
        navigate('/')
      } catch (error: any) {
        const msg = error?.response?.data?.error || '注册失败，请稍后重试'
        MessagePlugin.error(msg)
      }
    }
  }

  const handleSendCode = () => {
    MessagePlugin.info('验证码已发送')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-gray-50 py-12">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">书</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">创建账户</h2>
          <p className="text-gray-600">加入书香阁，开启阅读之旅</p>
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
              { required: true, message: '请输入用户名' },
              { min: 3, message: '用户名至少3个字符' },
              { max: 20, message: '用户名最多20个字符' }
            ]}
          >
            <Input
              prefixIcon={<UserFilledIcon />}
              placeholder="用户名"
              size="large"
            />
          </Form.FormItem>

          <Form.FormItem
            name="phone"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
            ]}
          >
            <Input
              prefixIcon={<PhoneIcon />}
              placeholder="手机号"
              size="large"
            />
          </Form.FormItem>

          <Form.FormItem
            name="email"
            rules={[
              { required: true, message: '请输入邮箱' },
              { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入正确的邮箱地址' }
            ]}
          >
            <Input
              prefixIcon={<MailIcon />}
              placeholder="邮箱"
              size="large"
            />
          </Form.FormItem>

          <Form.FormItem
            name="code"
            rules={[
              { required: true, message: '请输入验证码' },
              { len: 6, message: '验证码为6位数字' }
            ]}
          >
            <Input
              placeholder="验证码"
              size="large"
              suffix={
                <Button 
                  variant="text" 
                  size="small"
                  onClick={handleSendCode}
                >
                  发送验证码
                </Button>
              }
            />
          </Form.FormItem>

          <Form.FormItem
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码至少6个字符' },
              { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, message: '密码需包含大小写字母和数字' }
            ]}
          >
            <Input
              type="password"
              prefixIcon={<LockOnIcon />}
              placeholder="密码"
              size="large"
            />
          </Form.FormItem>

          <Form.FormItem
            name="confirmPassword"
            rules={[
              { required: true, message: '请确认密码' },
              { validator: (val) => val === form.getFieldValue('password'), message: '两次密码输入不一致' }
            ]}
          >
            <Input
              type="password"
              prefixIcon={<LockOnIcon />}
              placeholder="确认密码"
              size="large"
            />
          </Form.FormItem>

          <Form.FormItem
            name="agreement"
            rules={[{ required: true, message: '请阅读并同意用户协议' }]}
          >
            <Checkbox>
              我已阅读并同意 
              <Link to="/agreement" className="text-primary-600 hover:text-primary-700">
                《用户协议》
              </Link>
              和
              <Link to="/privacy" className="text-primary-600 hover:text-primary-700">
                《隐私政策》
              </Link>
            </Checkbox>
          </Form.FormItem>

          <Button 
            theme="primary" 
            size="large" 
            block 
            type="submit"
            className="mt-6"
          >
            注册
          </Button>
        </Form>

        <div className="text-center mt-6">
          <span className="text-gray-600">已有账户？</span>
          <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium ml-2">
            立即登录
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default Register