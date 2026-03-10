import { useEffect, useState } from "react";
import { Card, Checkbox, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { getActiveExamApi } from "../../api/authApi";
import { toast } from "react-toastify";

interface Exam {
  _id: string;
  title: string;
  duration: number;
  sections: string[];
}

const StudentDashboard = () => {
  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const getActiveExam = async () => {
    try {
      setLoading(true);
      const res = await getActiveExamApi();
      if (res?.data?.success) {
        setExam(res?.data?.data);
      }
    } catch (err) {
      message.error("Failed to fetch exam");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getActiveExam();
  }, []);

  const handleStartExam = async () => {
    if (!agreed) {
      message.warning("Please agree to instructions first");
      return;
    }

    try {
      await getActiveExam();
      if (!exam) {
        toast.warn("Active exam not found")
      }
      // 🔥 Navigate to Exam Screen with examId
      navigate(`/exam/${exam?._id}`);
    } catch (error) {
      message.error("Unable to start exam");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="mt-8 max-w-5xl mx-auto">
        <Card title="IELTS Mock Test - Instructions" bordered className="shadow-md">
          <h2 className="text-xl font-semibold mb-2">
            {exam?.title}
          </h2>

          <p className="mb-2">
            <strong>Duration:</strong> {exam?.duration} Minutes
          </p>

          <div className="mt-6">
            <h3 className="font-bold mb-2">📌 Exam Instructions:</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Do not refresh the page during exam</li>
              <li>Do not switch tabs (auto submit risk)</li>
              <li>Timer will start once you click Start Exam</li>
              <li>Each section has time limit</li>
              <li>Auto submit after time ends</li>
            </ul>
          </div>

          <div className="mt-6">
            <Checkbox
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            >
              I agree to all instructions & permissions
            </Checkbox>
          </div>

          <Button
            type="primary"
            size="large"
            className="mt-4"
            disabled={!agreed}
            loading={loading}
            onClick={handleStartExam}
          >
            Start Exam
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;