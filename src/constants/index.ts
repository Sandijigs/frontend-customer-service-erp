import homeIcon from "@/assets/icons/home-icon.svg";
import transactionsIcon from "@/assets/icons/transactions-icon.svg";
import usersIcon from "@/assets/icons/users-icon.svg";
import loansIcon from "@/assets/icons/loans-icon.svg";
import investmentIcon from "@/assets/icons/investment-icon.svg";
// import iminentMaturityIcon from "@/assets/icons/iminent-maturity-icon.svg";
// import vendorIcon from "@/assets/icons/vendor-icon.svg";
// import productIcon from "@/assets/icons/product-icon.svg";
// import campaignIcon from "@/assets/icons/campaign-icon.svg";
// import setupIcon from "@/assets/icons/setup-icon.svg";
import homeIconOrange from "@assets/icons/home-icon-orange.svg";
import transactionIconOrange from "@assets/icons/transaction-icon-orange.svg";
import usersIconOrange from "@assets/icons/users-icon-orange.svg";
import loansIconOrange from "@assets/icons/loans-icon-orange.svg";
import investmentIconOrange from "@assets/icons/investment-icon-orange.svg";
// import imminentMaturityOrange from "@assets/icons/iminent-maturity-icon-orange.svg";
// import vendorIconOrange from "@assets/icons/vendor-icon-orange.svg";
// import productIconOrange from "@assets/icons/product-icon-orange.svg";
// import campaignIconOrange from "@assets/icons/campaign-icon-orange.svg";
// import setupIconOrange from "@assets/icons/setup-icon-orange.svg";
import TaskIcon from "@assets/icons/taskIcon.svg";
import TaskIconOrange from "@assets/icons/taskIconOrange.svg";
import userKYCIcon from "@assets/icons/userKYCIcon.svg";
import userKYCIconOrange from "@assets/icons/userKYCIconOrange.svg";
import ReportIcon from "@assets/icons/ReportIcon.svg";
import ReportIconOrange from "@assets/icons/ReportIconOrange.svg";
import LogoutIcon from "@assets/icons/LogoutIcon.svg";
import LogoutIconOrange from "@assets/icons/LogOutIconOrange.svg";

export const sidebarPages = [
  {
    name: "Home",
    path: "/",
    icon: homeIcon,
    activeIcon: homeIconOrange,
  },
  {
    name: "Users",
    path: "/users",
    icon: usersIcon,
    activeIcon: usersIconOrange,
  },
  {
    name: "Task",
    path: "/task",
    icon: TaskIcon,
    activeIcon: TaskIconOrange,
  },

  {
    name: "User Account/KYC",
    path: "/user-account-kyc",
    icon: userKYCIcon,
    activeIcon: userKYCIconOrange,
  },
  {
    name: "Loans",
    path: "/loans",
    icon: loansIcon,
    activeIcon: loansIconOrange,
  },
  {
    name: "Investments",
    path: "/investments",
    icon: investmentIcon,
    activeIcon: investmentIconOrange,
  },
  {
    name: "Transactions",
    path: "/transactions",
    icon: transactionsIcon,
    activeIcon: transactionIconOrange,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: ReportIcon,
    activeIcon: ReportIconOrange,
  },
  {
    name: "Log Out",
    path: "/logout",
    icon: LogoutIcon,
    activeIcon: LogoutIconOrange,
  },
  // {
  //   name: "Campaign",
  //   path: "/campaign",
  //   icon: campaignIcon,
  //   activeIcon: campaignIconOrange,
  // },
  // {
  //   name: "Setups",
  //   path: "/setups",
  //   icon: setupIcon,
  //   activeIcon: setupIconOrange,
  //   children: [
  //     {
  //       name: "Set up Loans",
  //       path: "/setups/loan-setup",
  //     },
  //     {
  //       name: "Set up Investment",
  //       path: "/setups/investment-setup",
  //     },
  //   ],
  // },
];
