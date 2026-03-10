import { Button, Form, Input, InputNumber, Select, Table, Tag, Card, Row, Col, type TableColumnsType } from "antd";
import { createExamApi, getAllExamApi } from "../../api/authApi";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
interface Exam {
    _id: string,
    title: string,
    duration: number,
    isActive: boolean,
    createdAt: string
}

const CreateExam = () => {
    const [examData, setExamData] = useState<Exam[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [form] = Form.useForm();
    const duration = Form.useWatch("duration", form);
    const fetchExams = async () => {
        try {
            setIsLoading(true);
            const res = await getAllExamApi();
            if (res?.data?.success) {
                setExamData(res?.data?.data);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchExams();
    }, []);

    const optionData = [
        { label: "Active", value: true },
        { label: "Inactive", value: false }
    ];

    const onExamCreated = async (data: any) => {
        
        const res = await createExamApi(data);
        if (res?.data?.success) {
            toast.success(res?.data?.message);
            fetchExams(); // auto refresh table
        }
    };

    const columns: TableColumnsType<Exam> = [
        {
            title: "Exam Title",
            dataIndex: "title",
            key: "title",
        },
        {
            title: "Duration (Min)",
            dataIndex: "duration",
            key: "duration",
        },
        {
            title: "Status",
            dataIndex: "isActive",
            key: "isActive",
            align: "center",
            render: (isActive: boolean) =>
                isActive ? <Tag color="green">Active</Tag> : <Tag color="red">Inactive</Tag>,
        },
        {
            title: "Created At",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (date: string) => new Date(date).toLocaleString(),
        },
    ];

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Page Title */}
            <h1 className="text-2xl font-bold mb-6">Exam Management</h1>

            {/* Form Card */}
            <Card title="Create New Exam" className="shadow-md mb-6">
                <Form
                    layout="vertical"
                    onFinish={onExamCreated}
                    initialValues={{
                        sections: [{ name: "", duration: 0 }]
                    }}
                    form={form}
                >

                    {duration > 0&&(<Row gutter={16}>
                        <Col xs={24}>
                            <Form.Item
                                label="Sections"
                                required
                                colon={false}>
                                <Form.List name="sections">
                                    {(fields, { add, remove }) => (
                                        <>
                                            {fields.map(({ key, name, ...restField }) => (
                                                <Row gutter={16} key={key} align="middle" style={{ marginBottom: 12 }}>

                                                    <Col xs={24} md={8}>
                                                        <Form.Item
                                                            {...restField}
                                                            name={[name, "name"]}
                                                            rules={[{ required: true, message: "Required" }]}
                                                            style={{ marginBottom: 0 }}
                                                        >
                                                            <Input placeholder="Section Name" size="large" />
                                                        </Form.Item>
                                                    </Col>

                                                    <Col xs={24} md={6}>
                                                        <Form.Item
                                                            {...restField}
                                                            name={[name, "duration"]}
                                                            rules={[{ required: true, message: "Required" }]}
                                                            style={{ marginBottom: 0 }}
                                                        >
                                                            <InputNumber
                                                                size="large"
                                                                min={0}
                                                                style={{ width: "100%" }}
                                                                placeholder="Duration (Min)"
                                                            />
                                                        </Form.Item>
                                                    </Col>

                                                    <Col xs={12} md={4}>
                                                        <Button
                                                            size="large"
                                                            danger
                                                            style={{ width: "100%" }}
                                                            onClick={() => remove(name)}
                                                        >
                                                            Remove
                                                        </Button>
                                                    </Col>

                                                    <Col xs={12} md={6}>
                                                        <Button
                                                            size="large"
                                                            type="dashed"
                                                            style={{ width: "100%" }}
                                                            onClick={() => add()}
                                                        >
                                                            + Add Section
                                                        </Button>
                                                    </Col>

                                                </Row>
                                            ))}
                                        </>
                                    )}
                                </Form.List>
                            </Form.Item>
                        </Col>
                    </Row>)}
                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item
                                label="Exam Title"
                                name="title"
                                rules={[{ required: true, message: "Please enter exam title" }]}
                            >
                                <Input placeholder="Enter exam name" size="large" />
                            </Form.Item>
                        </Col>

                        <Col xs={24} md={6}>
                            <Form.Item
                                label="Duration (Minutes)"
                                name="duration"
                                rules={[{ required: true, message: "Please enter exam duration" }]}
                            >
                                <InputNumber
                                    style={{ width: "100%" }}
                                    min={1}
                                    size="large"
                                    placeholder="Duration"

                                />
                            </Form.Item>
                        </Col>

                        <Col xs={24} md={6}>
                            <Form.Item
                                label="Status"
                                name="isActive"
                                initialValue={false}
                            >
                                <Select
                                    options={optionData}
                                    size="large"
                                    placeholder="Select status"
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <div className="flex justify-end">
                        <Button type="primary" htmlType="submit" size="large">
                            Create Exam
                        </Button>
                    </div>
                </Form>
            </Card>

            {/* Table Card */}
            <Card title="All Exams" className="shadow-md">
                <Table
                    columns={columns}
                    dataSource={examData}
                    rowKey="_id"
                    loading={isLoading}
                    pagination={{ pageSize: 5 }}
                />
            </Card>
        </div>
    );
};

export default CreateExam;