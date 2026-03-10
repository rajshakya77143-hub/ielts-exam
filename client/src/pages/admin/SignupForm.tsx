import { getAllUserApi, registerUserApi } from "../../api/authApi";
import { toast } from "react-toastify";
import { Button, Card, Col, Form, Input, Row, Select, Table, type TableColumnsType } from "antd";
import { useEffect, useState } from "react";

interface User {
    _id: string,
    name: string,
    email: string,
    role: string,
    createdAt: string
}
function SignupForm() {
    const [usersData, setUsersData] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const roleOptions = [
        { label: "Student", value: "student" },
        { label: "Admin", value: "admin" },
    ];
    const columns: TableColumnsType<User> = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name"
        },
        {
            title: "E-Mail",
            dataIndex: "email",
            key: "email"
        },
        {
            title: "Role",
            dataIndex: "role",
            key: "role"
        },
        {
            title: "createdAt",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (data: string) => new Date(data).toLocaleString()
        }
    ]
    const fetchAllUser = async () => {
        try {
            setIsLoading(true);
            const res = await getAllUserApi();
            if (res?.data?.success) {
                setUsersData(res?.data?.user);
            }
        }
        catch (error) {
            console.log(error);
            setIsLoading(false);
        }
        finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchAllUser();
    }, []);

    const handleSubmit = async (value: any) => {
        try {
            const res = await registerUserApi(value)
            if (res?.data?.success) {
                toast.success(res?.data?.message);
            }
        } catch (err: any) {
            console.log(err.response?.data?.message || err.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 px-4">
            <h1 className="text-2xl font-bold pb-6">
                User Management
            </h1>
            <Card title="Create New User" className="shadow-md mb-6">
                <Form onFinish={handleSubmit} layout="vertical">
                    <Row gutter={16}>
                        <Col xs={24} md={6}>
                            <Form.Item label="Name" name="name" rules={[{ required: true, message: "Please enter name" }]}>
                                <Input placeholder="Enter Name" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={6}>
                            <Form.Item label="E-Mail" name="email" rules={[{ required: true, message: "Please eneter E-Mail" }, { type: "email", message: "Please enter valid mail" }]}>
                                <Input placeholder="Enter E-Mail" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={6}>
                            <Form.Item label="Password" name="password" rules={[{ required: true, message: "Please enter password" }]}>
                                <Input.Password placeholder="Enter Password" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={6}>
                            <Form.Item label="Select Role" name="role" rules={[{ required: true, message: "Please select role" }]}>
                                <Select placeholder="Select role" options={roleOptions} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Button
                        type="primary"
                        htmlType="submit"
                    >
                        Submit
                    </Button>
                </Form>
            </Card>
            <Card title="All User" className="shadow-md">
                <Table
                    columns={columns}
                    dataSource={usersData}
                    rowKey="_id"
                    loading={isLoading}
                    pagination={{ pageSize: 5 }}
                />
            </Card>
        </div >
    );
}

export default SignupForm;