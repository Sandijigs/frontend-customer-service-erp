import { sidebarPages } from "@/constants";
import RecursiveSidebarDisplay from "./recursive-sidebar-display";

const Sidebar = () => {
  return (
    <RecursiveSidebarDisplay
      sidebarPages={sidebarPages}
      style="pb-[0]"
      isChild={false}
    />
  );
};

export default Sidebar;
