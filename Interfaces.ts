export interface TaskDataType {
  "S/N": string;
  Assignee: string;
  Category: string;
  "Request Details": string;
  "Date/Time": string;
  "Due Date/Time": string;
  "SLA ID/Time Used": string;
  Status: string[];
  Priority: string;
  Actions: string;
}
export interface LoanDataType {
  "S/N": string;
  "Amount Taken": string;
  Tenor: string;
  "Interest Amount": string;
  "Repayment Amount": string;
  " Amount Paid": string;
}
