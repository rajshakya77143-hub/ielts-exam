import { Tabs, Layout, Card, Button, Spin, Col, Row, Image, Input, Form } from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getQuestionsApi, getTopicApi, saveAnswerApi } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

const { Header, Content, Sider } = Layout;

const sections = ["listening", "reading", "writing", "speaking"];

const ExamScreen = () => {
    const { examId } = useParams();
    const [activeSection, setActiveSection] = useState("listening");
    const [questions, setQuestions] = useState<any[]>([]);
    const [topic, setTopic] = useState<any[]>([]);

    const [loading, setLoading] = useState(false);
    const [questionType, setQuestionType] = useState("mcq");
    const { user } = useAuth();

    const fetchQuestions = async (section: string) => {
        try {
            setLoading(true);
            const res = await getQuestionsApi(examId as string, section);
            setQuestions(res.data.data || []);
        } catch (error) {
            console.log("Failed to fetch questions");
        } finally {
            setLoading(false);
        }
    };

    const fetchTopic = async (section: string) => {
        try {
            const res = await getTopicApi(examId as string, section);
            if (res?.data?.success) {
                setTopic(res?.data?.data);
            }

        } catch (error) {
            console.log("Failed to fetch topics");
        }
    };

    useEffect(() => {
        if (examId) {
            fetchQuestions(activeSection);
            fetchTopic(activeSection);
        }
    }, [activeSection, examId]);

    const handleSubmitAnswer = async (value: any) => {

        const params = {
            ...value,
            examId,
            topicId: topic?.[0]?._id,
            questionId: questions?.[0]?._id,
            studentId: user?.userId
        }
        await saveAnswerApi(params);
    }

    // const currentQuestions = activeSection === "reading" ? questions.filter(item => item?.type === questionType) : questions
    const Options = ["A", "B", "C", "D", "E"];
    return (
        <Layout style={{ minHeight: "100vh" }}>
            {/* Header */}
            <Header style={{ background: "#fff", fontSize: 18, fontWeight: 600 }}>
                IELTS Exam - Section: {activeSection.toUpperCase()}
            </Header>

            <Layout>
                {/* Question Navigation Panel */}
                <Sider width={120} style={{ background: "#f5f5f5", padding: 10, marginTop: 76 }}>
                    {activeSection === "reading" && [{ label: "MCQ", value: "mcq" }, { label: "Fill Blank", value: "fill_blank" }].map((item, index) => (
                        <Button
                            key={index}
                            style={{ marginBottom: 8 }}
                            type={item?.value === questionType ? "primary" : "default"}
                            block
                            onClick={() => setQuestionType(item?.value)}
                        >
                            {item?.label}
                        </Button>
                    ))}
                </Sider>
                {/* Main Content */}
                <Content style={{ padding: 20 }}>
                    {/* Section Tabs */}
                    <Tabs
                        activeKey={activeSection}
                        onChange={(key) => setActiveSection(key)}
                        items={sections.map((sec) => ({
                            key: sec,
                            label: sec.toUpperCase(),
                        }))}
                    />

                    {loading ? (
                        <Spin />
                    ) : topic.length > 0 || questions.length > 0 ?
                        (<Row gutter={16}>
                            <Col xs={24} md={16}>
                                <Card title={topic?.[0]?.note}>
                                    <h1 className="flex text-lg font-bold justify-center items-center">{topic?.[0]?.title}</h1>
                                    <p>
                                        {topic?.[0]?.topic}
                                    </p>
                                    {topic?.[0]?.imageUrl && <Image width={400} src={`http://localhost:5000${topic?.[0]?.imageUrl}`} alt="question image" />}
                                </Card>
                            </Col>
                            <Col xs={24} md={8}>
                                <Card
                                    title={
                                        <div className="text-lg font-semibold text-center">
                                            {questions?.[0]?.name}
                                        </div>
                                    }
                                >
                                    <p className="text-base font-semibold mb-4">
                                        {questions?.[0]?.instruction}
                                    </p>
                                    <p className="text-base  mb-4">
                                        {questions?.[0]?.description}
                                    </p>
                                    {/* {questions?.map((currentQuestion, index) => <Col xs={24} md={24} className="mb-1">
                                        <div className="flex">
                                            <p className="font-bold pr-2">{`Q${index + 1}`} </p>
                                            <p className="text-sm">
                                                {currentQuestion.name}
                                            </p>
                                        </div> */}

                                    <Row gutter={[8, 8]}>
                                        {questions?.[0]?.options?.map((opt: string, i: number) => (
                                            <Col span={24} key={i}>
                                                <div className="flex items-start gap-2 p-2 rounded hover:bg-gray-50">
                                                    <span className="font-semibold w-3">
                                                        {Options[i]}.
                                                    </span>
                                                    <span className="text-sm leading-relaxed">
                                                        {opt}
                                                    </span>
                                                </div>
                                            </Col>
                                        ))}
                                    </Row>
                                    <Form onFinish={handleSubmitAnswer}>
                                        <Form.Item label={<span className="text-base font-medium text-gray-700">Enter Your Answer</span>}
                                            name="answer" rules={[{ required: true, message: "Please enter response" }]} labelCol={{ span: 24 }}>
                                            <Input.TextArea
                                                rows={4}
                                                placeholder="Write your answer..."
                                            />
                                        </Form.Item>

                                        {/* {(currentQuestion.section === "writing" ||
                                            currentQuestion.type === "fill_blank") && (
                                                <Input.TextArea
                                                    rows={4}
                                                    placeholder="Write your answer..."
                                                />
                                            )}

                                        {currentQuestion?.section === "speaking" &&
                                            currentQuestion.audioUrl && (
                                                <audio controls src={currentQuestion.audioUrl} />
                                            )}
                                    </Col>)} */}
                                        <div className="flex items-right justify-end">
                                            <Button type="primary" htmlType="submit" >Submit Answer</Button>
                                        </div>
                                    </Form>
                                </Card>

                            </Col>
                        </Row>) : (
                            <p>No Questions Found for this section</p>
                        )}
                </Content>
            </Layout>
        </Layout >
    );
};

export default ExamScreen;