"use client";

import DataTable from "@/components/DataTable";
import ExpenseChart from "@/components/ExpenseChart";
import ExpenseForm from "@/components/ExpenseForm";
import { Expense } from "@/count/types/expense";
import { useMemo, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "genius-expense";
const EMPTY_EXPENSES: Expense[] = [];

let cachedRaw: string | null = null;
let cachedExpenses: Expense[] = EMPTY_EXPENSES;

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getExpensesSnapshot(): Expense[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedExpenses;

    cachedRaw = raw;
    if (!raw) {
      cachedExpenses = EMPTY_EXPENSES;
      return cachedExpenses;
    }

    const parsed = JSON.parse(raw);
    cachedExpenses = Array.isArray(parsed) ? parsed : EMPTY_EXPENSES;
    return cachedExpenses;
  } catch {
    cachedExpenses = EMPTY_EXPENSES;
    return cachedExpenses;
  }
}

function getServerSnapshot(): Expense[] {
  return EMPTY_EXPENSES;
}

export default function Home() {
  const expenses = useSyncExternalStore(
    subscribeToStorage,
    getExpensesSnapshot,
    getServerSnapshot,
  );
  const [addOpen, setAddOpen] = useState(false);

  function saveExpenses(nextExpenses: Expense[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextExpenses));
      window.dispatchEvent(new Event("storage"));
    } catch {
      return;
    }
  }

  const categoryTotals = useMemo(() => {
    const totals = {
      Food: { amount: 0, color: "#880D1E" },
      Transport: { amount: 0, color: "#DD2D4A" },
      Utilities: { amount: 0, color: "#084B83" },
      Entertainment: { amount: 0, color: "#F49CBB" },
      Shopping: { amount: 0, color: "#97ABB1" },
      Other: { amount: 0, color: "#FAA6FF" },
    };

    for (const expense of expenses) {
      if (expense.category in totals) {
        totals[expense.category as keyof typeof totals].amount +=
          expense.amount;
      } else {
        totals.Other.amount += expense.amount;
      }
    }

    return totals;
  }, [expenses]);

  function handleAddExpense(newExpense: Expense) {
    saveExpenses([newExpense, ...expenses]);
  }

  function handleDeleteExpense(id: string) {
    saveExpenses(expenses.filter((item) => item.id !== id));
  }

  function handleUpdateExpense(updatedExpense: Expense) {
    saveExpenses(
      expenses.map((item) =>
        item.id === updatedExpense.id ? updatedExpense : item,
      ),
    );
  }
  return (
    <div className="p-5 max-w-4xl mx-auto w-full py-10 tracking-tight">
      {/* Title Section */}
      <div
        className="flex justify-between my-10 scroll-mt-20"
        id="transactions"
      >
        <div className="text-3xl font-light">Transactions</div>
        <div>
          <ExpenseForm
            onAddExpense={handleAddExpense}
            status="Add"
            open={addOpen}
            setOpen={setAddOpen}
          />
        </div>
      </div>
      <DataTable
        expenses={expenses}
        onDeleteExpense={handleDeleteExpense}
        onUpdateExpense={handleUpdateExpense}
      />

      {/* Pie Chart */}
      <div id="chart" className="scroll-mt-20 my-20">
        <ExpenseChart categoryTotals={categoryTotals} />
      </div>
    </div>
  );
}
