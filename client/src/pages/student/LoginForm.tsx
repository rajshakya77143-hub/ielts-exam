import { loginUserApi } from "../../api/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Button, Card, Form, Input, Select, Typography } from "antd";

const { Title, Text } = Typography;

function LoginForm() {
  const navigate = useNavigate();

  const roleOptions = [
    { label: "Student", value: "student" },
    { label: "Admin", value: "admin" },
  ];

  const onFormSubmit = async (value: any) => {
    try {
      const res = await loginUserApi(value);

      if (res?.data?.success) {
        toast.success(res?.data?.message);
        localStorage.setItem("token", res?.data?.token);

        if (res?.data?.user?.role === "admin") {
          localStorage.setItem("role", "admin");
          navigate("/admin-panel-app");
        } else {
          localStorage.setItem("role", "student");
          navigate("/exam");
        }
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <Card
        className="w-full max-w-md shadow-xl rounded-2xl"
        bodyStyle={{ padding: "32px" }}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <Title level={3} className="!mb-1">
            IELTS Exam Portal
          </Title>
          <Text type="secondary">Login to continue</Text>
        </div>

        {/* Form */}
        <Form layout="vertical" onFinish={onFormSubmit} size="large">
          <Form.Item
            label="E-Mail"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter valid email" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter password" }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item
            label="Login As"
            name="role"
            rules={[{ required: true, message: "Please select role" }]}
          >
            <Select
              placeholder="Select your role"
              options={roleOptions}
            />
          </Form.Item>

          <Form.Item className="mt-2">
            <Button
              type="primary"
              htmlType="submit"
              block
              className="h-11 font-semibold rounded-lg"
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default LoginForm;