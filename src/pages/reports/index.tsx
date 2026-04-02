import { useState } from "react";
// import DataTable from "@/components/table";
// import { CaretDownOutlined } from "@ant-design/icons";
import ReportEnquirySection from "./report-enquiry";
import ReportDetails from "./report-details";

const Reports = () => {
  const [showDetails, setshowDetails] = useState(false);
  const OpenReport = () => {
    setshowDetails(true);
  };
  const [isPeriodVisible, setIsPeriodVisible] = useState(false);

  const showPeriods = () => {
    setIsPeriodVisible(!isPeriodVisible);
  };
  return (
    <div className="w-full px-5">
      <ReportEnquirySection
        onclick={OpenReport}
        selectClick={showPeriods}
        isPeriodVisible={isPeriodVisible}
      />
      {showDetails && <ReportDetails />}
    </div>
  );
};

export default Reports;
