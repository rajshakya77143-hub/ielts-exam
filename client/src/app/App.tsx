import { Navigate, Route, Routes } from "react-router-dom";
import LoginForm from "../pages/student/LoginForm";
import StudentDashboard from "../pages/student/StudentDashboard";
import ProtectedRoute from "../routes/ProtectedRoute";
import AdminPanelApp from "../pages/admin/Admin-Panel-App";
import AdminDashboard from "../pages/admin/Admin-Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SignupForm from "../pages/admin/SignupForm";
import CreateExam from "../pages/admin/CreateExam";
import CreatedQuestion from "../pages/admin/CreatedQuestion";
import ExamScreen from "../pages/student/ExamScreen";
import MainLayout from "../pages/student/mainLayout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LoginForm />} />

        <Route element={<MainLayout />}>
          <Route
            path="/exam"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/exam/:examId" element={
            <ProtectedRoute allowedRole="student">
              <ExamScreen />
            </ProtectedRoute>
          } />
        </Route>
        <Route
          path="/admin-panel-app"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminPanelApp />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="user" element={<SignupForm />} />
          <Route path="exams" element={<CreateExam />} />
          <Route path="questions" element={<CreatedQuestion />} />
        </Route>
      </Routes>

      <ToastContainer />
    </>
  );
}

export default App;