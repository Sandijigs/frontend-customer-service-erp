// Sample data for the dashboard. Every figure on the home and task pages is
// derived from these values, so totals and percentages always agree.

export const CURRENT_USER = { name: "Simbiat Buhari", role: "Risk Admin" };

export const TASKS = { open: 312, inProgress: 100, completed: 503, overdue: 85 };
export const TOTAL_TASKS =
  TASKS.open + TASKS.inProgress + TASKS.completed + TASKS.overdue;

// Share of all tasks, as a whole-number percentage for progress bars.
export const shareOfTasks = (count: number) =>
  Math.round((count / TOTAL_TASKS) * 100);

export const TASK_PRIORITY = { high: 180, medium: 300, low: 520 };

export const CUSTOMERS = { active: 8240, inactive: 1760 };
export const TOTAL_CUSTOMERS = CUSTOMERS.active + CUSTOMERS.inactive;

export const SEGMENTS = { personal: 7000, business: 3000 };

export const formatNumber = (value: number) => value.toLocaleString("en-US");

export const percentOf = (part: number, whole: number) =>
  `${Math.round((part / whole) * 100)}%`;

export const RECENT_TASKS = [
  {
    "S/N": "1",
    Assignee: "Paul Jack",
    Category: "Personal Info",
    "Request Details": "Verify phone number",
    "Date/Time": "02/12/2026, 10:23",
    "Due Date/Time": "03/12/2026, 10:23",
    "SLA ID/Time Used": "SLA-104 / 6h",
    Status: "Review",
    Priority: "High",
    Actions: "View",
  },
  {
    "S/N": "2",
    Assignee: "Sarah Ferguson",
    Category: "KYC",
    "Request Details": "Upload valid ID",
    "Date/Time": "02/12/2026, 09:05",
    "Due Date/Time": "04/12/2026, 09:05",
    "SLA ID/Time Used": "SLA-207 / 2h",
    Status: "Open",
    Priority: "Medium",
    Actions: "View",
  },
  {
    "S/N": "3",
    Assignee: "David Okafor",
    Category: "Loans",
    "Request Details": "Restructure repayment plan",
    "Date/Time": "01/12/2026, 14:40",
    "Due Date/Time": "02/12/2026, 14:40",
    "SLA ID/Time Used": "SLA-311 / 18h",
    Status: "Completed",
    Priority: "High",
    Actions: "View",
  },
  {
    "S/N": "4",
    Assignee: "Amaka Eze",
    Category: "Transactions",
    "Request Details": "Reverse failed transfer",
    "Date/Time": "29/11/2026, 11:12",
    "Due Date/Time": "30/11/2026, 11:12",
    "SLA ID/Time Used": "SLA-412 / 3d",
    Status: "Overdue",
    Priority: "High",
    Actions: "View",
  },
];
