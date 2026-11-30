export type Category =
  | "Food"
  | "Transport"
  | "Utilities"
  | "Entertainment"
  | "Shopping"
  | "Other";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: Category;
}
