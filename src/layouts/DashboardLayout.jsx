import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

export default function DashboardLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="dashboard-layout">
            <Header onToggleSidebar={toggleSidebar} />

            <div className="dashboard-content">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
                    <Container fluid className="p-4">
                        {children}
                    </Container>
                </main>
            </div>

            <Footer />
        </div>
    );
}
