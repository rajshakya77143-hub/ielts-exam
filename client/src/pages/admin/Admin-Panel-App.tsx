import { Button, Layout, Menu } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const { Sider, Header, Content } = Layout;

const AdminPanelApp = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const onLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/")
    }

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider theme="dark">
                <div className="text-white pl-2 py-4 text-lg font-bold">
                    IELTS Admin
                </div>

                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={({ key }) => navigate(key)}
                    items={[
                        { key: "/admin-panel-app/dashboard", label: "Dashboard" },
                        { key: "/admin-panel-app/user", label: "User" },
                        { key: "/admin-panel-app/exams", label: "Exams" },
                        { key: "/admin-panel-app/questions", label: "Questions" },
                    ]}
                />
            </Sider>

            <Layout>
                <Header
                    style={{
                        background: "#fff",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <h3>Admin Panel</h3>

                    {/* Logout Button */}
                    <Button danger onClick={onLogout}>
                        Logout
                    </Button>
                </Header>

                <Content style={{ margin: "16px" }}>
                    {/* Yaha child routes render honge */}
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default AdminPanelApp;