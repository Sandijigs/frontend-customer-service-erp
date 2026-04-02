import { Outlet } from "react-router-dom";
import Topbar from "../components/topbar";
import Sidebar from "../components/sidebar";
import Footer from "@/components/footer";
const ProtectedRoutes = () => {
  return (
    <div className="h-auto ">
      <Topbar />
      <div className="flex">
        <Sidebar />
        <div className="w-[85%] pb-[100px]">
          <Outlet />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default ProtectedRoutes;
