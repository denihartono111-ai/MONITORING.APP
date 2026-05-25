import React from 'react';
import { Button, Card, Checkbox, Form, Input, Typography } from 'antd';
import { LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

type LoginValues = {
  email: string;
  password: string;
  remember?: boolean;
};

export default function LoginPage() {
  const onFinish = (values: LoginValues) => {
    // Stub login handler
    // eslint-disable-next-line no-console
    console.log('login submit:', values);
  };

  return (
    <div className="loginPageRoot">
      <div className="loginPageBg" aria-hidden="true" />

      <div className="loginPageInner">
        <Card className="loginCard" bordered={false}>
          <div className="loginBrand">
            <div className="loginBrandIcon" aria-hidden="true">
              🔒
            </div>
            <div>
              <Title level={3} className="loginBrandTitle">
                Sign in
              </Title>
              <Text className="loginBrandSub">Masuk untuk melanjutkan</Text>
            </div>
          </div>

          <Form<LoginValues>
            name="login"
            layout="vertical"
            onFinish={onFinish}
            requiredMark={false}
            autoComplete="on"
          >
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Email wajib diisi' },
                { type: 'email', message: 'Format email tidak valid' },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="email@contoh.com" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Password wajib diisi' }]}
            >
              <Input
                prefix={<LockOutlined />}
                type="password"
                placeholder="Masukkan password"
              />
            </Form.Item>

            <div className="loginRow">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Ingat saya</Checkbox>
              </Form.Item>

              <a className="loginLink" href="#">
                Lupa password?
              </a>
            </div>

            <Form.Item style={{ marginTop: 16 }}>
              <Button type="primary" htmlType="submit" className="loginButton">
                Masuk
              </Button>
            </Form.Item>

            <div className="loginDivider" />

            <div className="loginAlt">
              <Button className="loginAltBtn" icon={<UserOutlined />}>
                Login dengan Akun Google
              </Button>
              <Button className="loginAltBtn" icon={<MailOutlined />}>
                Login dengan Email
              </Button>
            </div>

            <div className="loginFooterText">
              Dengan masuk, Anda menyetujui <a href="#">Kebijakan Privasi</a> &amp;{' '}
              <a href="#">Syarat &amp; Ketentuan</a>.
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}

