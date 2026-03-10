import { Layout, Button, Avatar, Dropdown } from "antd";
import { Outlet, useNavigate } from "react-router-dom";

const { Header, Content } = Layout;

const MainLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const menuItems = [
    {
      key: "logout",
      label: <span onClick={handleLogout}>Logout</span>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          background: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 24px",
        }}
      >
        {/* Left Side */}
        <h2 style={{ margin: 0 }}>IELTS Exam System</h2>

        {/* Right Side */}
        <Dropdown menu={{ items: menuItems }} placement="bottomRight">
          <Avatar style={{ cursor: "pointer" }}>
            U
          </Avatar>
        </Dropdown>
      </Header>

      <Content style={{ padding: "24px" }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default MainLayout;