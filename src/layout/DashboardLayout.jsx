import { Suspense, useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardNav from "../components/Dashboard/DashboardNav/DashboardNav";
import { AiOutlineMenu } from "react-icons/ai";
import Loader from "../components/common/Loader/Loader";

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen min-w-0">
            {/* Sidebar */}
            <DashboardNav isSidebarOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

            {/* Main Content */}
            <main className="relative min-w-0 flex-1 overflow-y-auto p-3 pt-16 md:p-6">
                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label={isSidebarOpen ? "Close dashboard navigation" : "Open dashboard navigation"}
                    className="md:hidden absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded bg-blue-500 text-white"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                    <AiOutlineMenu size={24} />
                </button>

                <div>
                    <Suspense fallback={<Loader />}>
                        <Outlet />
                    </Suspense>
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
