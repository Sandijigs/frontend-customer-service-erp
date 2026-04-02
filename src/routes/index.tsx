import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoutes from "@/layout/protected-routes";
import Home from "@/pages/home";
import Transactions from "@/pages/transactions";
import Users from "@/pages/users";
import Loans from "@/pages/loans";
import Investments from "@/pages/investments";
import UserAccountKYC from "@/pages/user-account-kyc";
import Reports from "@/pages/reports";
import ReportsLayout from "@/pages/reports/reports-layout";
import CreateReports from "@/pages/reports/create-reports";
import Campaign from "@/pages/campaign";
import Task from "@/pages/task";
import LoanSetup from "@/pages/setups/loan-setup";
import InvestmentSetup from "@/pages/setups/investment-setup";
import CreateLoanSetup from "@/pages/setups/create-loan-setup";
import CreateInvestmentSetup from "@/pages/setups/create-investment-setup";
import RepaymentHistory from "@/pages/users/repayment-history";

const PageRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedRoutes />}>
          <Route path="/" element={<Home />} />

          <Route path="transactions" element={<Transactions />} />
          <Route path="users" element={<Users />} />
          <Route
            path="/Loans/repayment-history"
            element={<RepaymentHistory />}
          />
          <Route path="loans" element={<Loans />} />
          <Route path="investments" element={<Investments />} />
          <Route path="user-account-kyc" element={<UserAccountKYC />} />
          <Route path="reports/*" element={<ReportsLayout />}>
            <Route index element={<Reports />} />
            <Route path="create-rports" element={<CreateReports />} />
          </Route>
          <Route path="campaign" element={<Campaign />} />
          <Route path="task">
            <Route index element={<Task />} />
          </Route>
          <Route path="setups/*">
            <Route path="loan-setup" element={<LoanSetup />} />
            <Route path="investment-setup" element={<InvestmentSetup />} />
            <Route path="create-loan-setup" element={<CreateLoanSetup />} />
            <Route
              path="create-investment-setup"
              element={<CreateInvestmentSetup />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default PageRoutes;
