import { Button, Card, Col, Form, Input, InputNumber, Row, Select, Table, Upload, type TableColumnsType } from "antd";
import { useEffect, useState } from "react";
import { createQuestionApi, createTopicApi, getAllExamApi, getQuestionsApi, getTopicApi } from "../../api/authApi";
import { EXAM_SECTIONS } from "./constants/sectionConstant";
import { QUESTION_TYPE_CONSTANT } from "./constants/questionTypeConstant";
import { OPTION_CONSTANT } from "./constants/optionConstant";

const { Option } = Select;
interface Exam {
    _id: string,
    title: string,
    duration: number,
    isActive: boolean,
    createdAt: string
}

interface Question {
    _id: string,
    questionText: string,
    section: string,
    type: string,
    marks: number,
    correctAnswer: string,
    createdAt: string
}
const CreatedQuestion = () => {
    const [examData, setExamData] = useState<Exam[]>([]);
    const [questionType, setQuestionType] = useState("");
    const [examId, setExamId] = useState("");
    const [section, setSection] = useState("");
    const [formSection, setFormSection] = useState("");
    const [topicSection, setTopicSection] = useState("");

    const [formExam, setFormExam] = useState("");


    const [question, setQuestion] = useState<Question[]>([]);
    const [topic, setTopic] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchExams = async () => {
        try {
            const res = await getAllExamApi();
            if (res?.data?.success) {
                setExamData(res?.data?.data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const fetchTopic = async (examId?: string, section?: string) => {
        try {
            const res = await getTopicApi(examId, section);
            if (res?.data?.success) {
                setTopic(res?.data?.data);
            }
        } catch (error) {
            console.log("Failed to fetch topics");
        }
    };

    useEffect(() => {
        fetchExams();
    }, []);

    useEffect(() => {
        fetchTopic(formExam, formSection);
    }, [formExam, formSection]);

    const fetchQuestion = async (examId: string, section: string) => {
        try {
            setIsLoading(true);
            const res = await getQuestionsApi(examId, section);
            if (res?.data?.success) {
                setQuestion(res?.data?.data);
            }
        }
        catch (error) {
            setIsLoading(false);
            console.log(error)
        }
        finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        if (examId || section)
            fetchQuestion(examId, section);
    }, [examId, section]);

    const handleSubmitForm = async (value: any) => {
        await createQuestionApi(value);

    }
    const handleTopicSubmitForm = async (value: any) => {
        const formData = new FormData();
        Object.keys(value).forEach((key) => {
            if (key !== "image") {
                formData.append(key, value[key]);
            }
        })
        if (value?.image?.length > 0) {
            formData.append("image", value.image[0].originFileObj)
        }
        await createTopicApi(formData);
    }

    const columns: TableColumnsType<Question> = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name"
        },
        {
            title: "Section",
            dataIndex: "section",
            key: "section"
        },
        {
            title: "Type",
            dataIndex: "type",
            key: "type"
        },
        {
            title: "Marks",
            dataIndex: "marks",
            key: "marks"
        },
        {
            title: "Answer",
            dataIndex: "correctAnswer",
            key: "correctAnswer"
        },
        {
            title: "CreatedAt",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (data: any) => new Date(data).toDateString()
        },

    ]
    return (
        <div className="bg-gray-50 min-h-screen p-6">
            <h1 className="text-2xl font-bold mb-6">Question Management</h1>
            <Card title="Create New Topic" className="shadow-md mb-6">
                <Form
                    onFinish={handleTopicSubmitForm}
                >
                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item label="Exam" name="examId" rules={[{ required: true, message: "Please select exam" }]} labelCol={{ span: 24 }}>
                                <Select placeholder="Select Exam">
                                    {examData?.map(item => (<Option key={item?._id} value={item?._id}>{item?.title}</Option>)
                                    )}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item label="Section" name="section" rules={[{ required: true, message: "Please select section" }]} labelCol={{ span: 24 }}>
                                <Select placeholder="Select Section" onChange={(value) => setTopicSection(value)}>
                                    {EXAM_SECTIONS?.map(item => (<Option key={item?.value} value={item?.value}>{item?.label}</Option>)
                                    )}
                                </Select>
                            </Form.Item>
                        </Col>
                        {topicSection === "writing" && <Col xs={24} md={12}>
                            <Form.Item
                                label="Topic Image (PNG Only)"
                                name="image"
                                valuePropName="fileList"
                                getValueFromEvent={(e) => {
                                    if (Array.isArray(e)) return e;
                                    return e?.fileList;
                                }}
                                labelCol={{ span: 24 }}
                            >
                                <Upload
                                    name="image"
                                    listType="picture"
                                    accept="image/png"
                                    maxCount={1}
                                    beforeUpload={() => false}
                                >
                                    <Button>Click to Upload</Button>
                                </Upload>
                            </Form.Item>
                        </Col>}
                        {topicSection === "speaking" && (
                            <Col xs={24} md={12}>
                                <Form.Item label="Audio URL" name="audioUrl" labelCol={{ span: 24 }}>
                                    <Input />
                                </Form.Item>
                            </Col>
                        )}
                    </Row>
                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item label="Topic Title" name="title" labelCol={{ span: 24 }}>
                                <Input placeholder="Enter Topic Title" />
                            </Form.Item>
                            <Form.Item label="Topic Note" name="note" labelCol={{ span: 24 }}>
                                <Input placeholder="Enter Topic Note" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item label="Topic" name="topic" rules={[{ required: true, message: "Please enter topic" }]} labelCol={{ span: 24 }}>
                                <Input.TextArea placeholder="Enter Topic" rows={6} />
                            </Form.Item>
                        </Col>

                        <Button type="primary" htmlType="submit">
                            Create Topic
                        </Button>
                    </Row>
                </Form>
            </Card>
            <Card title="Create New Question" className="shadow-md mb-6">
                <Form
                    onFinish={handleSubmitForm}
                    initialValues={{
                        options: ["", "", "", "",""]
                    }}>
                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item
                                label="Name"
                                name="name"
                                labelCol={{ span: 24 }}
                            >
                                <Input placeholder="Enter Name" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item
                                label="Instruction"
                                name="instruction"
                                labelCol={{ span: 24 }}
                            >
                                <Input placeholder="Enter Instruction" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item label="Exam" name="examId" rules={[{ required: true, message: "Please select exam" }]} labelCol={{ span: 24 }}>
                                <Select placeholder="Select Exam" onChange={(value) => setFormExam(value)}>
                                    {examData?.map(item => (<Option key={item?._id} value={item?._id}>{item?.title}</Option>)
                                    )}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item label="Section" name="section" rules={[{ required: true, message: "Please select section" }]} labelCol={{ span: 24 }}>
                                <Select placeholder="Select Section" onChange={(value) => setFormSection(value)}>
                                    {EXAM_SECTIONS?.map(item => (<Option key={item?.value} value={item?.value}>{item?.label}</Option>)
                                    )}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col xs={24} md={12}>
                            <Form.Item label="Topic" name="topic" rules={[{ required: true, message: "Please select topic" }]} labelCol={{ span: 24 }}>
                                <Select placeholder="Select Topic" >
                                    {topic?.map((item: any) => (<Option key={item?._id} value={item?._id}>{item?.title}</Option>))}
                                </Select>
                            </Form.Item>
                        </Col>
                        {(formSection !== "listening" && formSection !== "writing") && <Col xs={24} md={12}>
                            <Form.Item label="Select Question Type" name="type" rules={[{ required: true, message: "Please question type" }]} labelCol={{ span: 24 }}>
                                <Select placeholder="Select Question Type" onChange={(value) => setQuestionType(value)}>
                                    {QUESTION_TYPE_CONSTANT?.map(item => (<Option key={item?.value} value={item?.value}>{item?.label}</Option>)
                                    )}
                                </Select>
                            </Form.Item>
                        </Col>}
                    </Row>

                    <Row gutter={16}>
                        <Col xs={24} md={12}>
                            <Form.Item
                                label="Question Summary"
                                name="description"
                                labelCol={{ span: 24 }}
                            >
                                <Input.TextArea rows={2} placeholder="Enter Question Summary" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        {questionType  && (
                            <Col span={24}>
                                <Form.List
                                    name="options"
                                    rules={[
                                        {
                                            validator: async (_, options) => {
                                                if (!options || options.length !== 4) {
                                                    return Promise.reject(
                                                        new Error("Exactly 4 options are required")
                                                    );
                                                }
                                            },
                                        },
                                    ]}
                                >
                                    {(fields) => (
                                        <Row gutter={16}>
                                            {fields.map((field, index) => (
                                                <Col xs={24} md={12} key={field.key}>
                                                    <Form.Item
                                                        label={`Option ${index + 1}`}
                                                        name={field.name} // ✅ FIX
                                                        rules={[
                                                            { required: true, message: "Option is required" },
                                                        ]}
                                                        labelCol={{ span: 24 }}
                                                        wrapperCol={{ span: 24 }}
                                                    >
                                                        <Input placeholder={`Enter option ${index + 1}`} />
                                                    </Form.Item>
                                                </Col>
                                            ))}
                                        </Row>
                                    )}
                                </Form.List>
                            </Col>
                        )}

                    </Row>
                    <Row gutter={16}>
                        {questionType === "mcq" && (<Col xs={24} md={12}>
                            <Form.Item
                                label="Correct Answer"
                                name="correctAnswer"
                                rules={[{ required: true, message: "Select Correct Answer" }]}
                                labelCol={{ span: 24 }}
                            >
                                <Select placeholder="Select Correct Answer">
                                    {OPTION_CONSTANT.map(item => <Option key={item?.value} value={item?.value}>{item?.label}</Option>)}
                                </Select>
                            </Form.Item>
                        </Col>)}

                        {questionType === "fill_blank" && (
                            <Col xs={24} md={12}>
                                <Form.Item label="Correct Answer" name="correctAnswer" labelCol={{ span: 24 }} rules={[{ required: true, message: "Enter Correct Answer" }]} >
                                    <Input placeholder="Enter Correct Answer" />
                                </Form.Item>
                            </Col>
                        )}

                        <Col xs={24} md={12}>
                            <Form.Item label="Marks" name="marks" initialValue={1} labelCol={{ span: 24 }}>
                                <InputNumber min={1} style={{ width: "100%" }} />
                            </Form.Item>
                        </Col>
                        <Button type="primary" htmlType="submit">
                            Create Question
                        </Button>
                    </Row>
                </Form>
            </Card>

            <Card className="shadow-md">
                <Row gutter={16} className="mb-4">
                    <Col xs={24} md={24}>
                        <Select placeholder="Select Exam" onChange={(value: string) => setExamId(value)}>
                            {examData?.map(item => (<Option key={item?._id} value={item?._id}>{item?.title}</Option>)
                            )}
                        </Select>
                        <Select placeholder="Select Section" onChange={(value: string) => setSection(value)} className="ml-4">
                            {EXAM_SECTIONS?.map(item => (<Option key={item?.value} value={item?.value}>{item?.label}</Option>)
                            )}
                        </Select>
                    </Col>

                </Row>
                <Table
                    columns={columns}
                    dataSource={question}
                    loading={isLoading}
                    rowKey="_id"
                    pagination={{ pageSize: 5 }}
                />
            </Card>
        </div >
    )
}

export default CreatedQuestion;