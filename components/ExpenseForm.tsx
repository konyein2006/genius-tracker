"use client";

import { Input } from "./ui/input";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormEvent, useState } from "react";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Category, Expense } from "@/count/types/expense";
import { Calendar1, ChartLine } from "lucide-react";

const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Other",
];

function parseLocalDate(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return new Date(dateStr);
  return new Date(year, month - 1, day);
}

export default function ExpenseForm({
  onAddExpense,
  status,
  editingTask,
  open,
  setOpen,
  onUpdateExpense,
}: {
  onAddExpense?: (expense: Expense) => void;
  onUpdateExpense?: (expense: Expense) => void;
  status: "Edit" | "Add";
  editingTask?: Expense | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const isEdit = status === "Edit" && Boolean(editingTask);

  const [title, setTitle] = useState<string>(isEdit ? editingTask!.title : "");
  const [amount, setAmount] = useState<number | undefined>(
    isEdit ? editingTask!.amount : undefined,
  );
  const [category, setCategory] = useState<Category | undefined>(
    isEdit ? editingTask!.category : undefined,
  );
  const [date, setDate] = useState<Date | undefined>(
    isEdit && editingTask!.date ? parseLocalDate(editingTask!.date) : undefined,
  );
  const [error, setError] = useState<string>("");

  const handleCategoryChange = (value: string | null) => {
    if (!value) {
      return;
    }
    if (CATEGORIES.includes(value as Category)) {
      setCategory(value as Category);
    }
  };

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Please enter a transcation title.");
      return;
    }

    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      setError("Please enter a valid amount greater than 0.");
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    if (!date) {
      setError("Please pick a date.");
      return;
    }

    setError("");

    if (status === "Edit" && editingTask) {
      const updatedExpense: Expense = {
        ...editingTask,
        title: trimmedTitle,
        amount,
        date: format(date, "yyyy-MM-dd"),
        category,
      };
      onUpdateExpense?.(updatedExpense);
    } else {
      const newExpense: Expense = {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        amount,
        date: format(date, "yyyy-MM-dd"),
        category,
      };
      onAddExpense?.(newExpense);
    }

    setTitle("");
    setAmount(undefined);
    setCategory(undefined);
    setDate(undefined);
    setOpen(false);
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {status === "Add" && (
        <DialogTrigger
          render={
            <Button type="button">
              <ChartLine /> Add expense
            </Button>
          }
        />
      )}
      <DialogContent className="max-w-xl mx-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {status === "Add" ? "Add an expense" : "Edit an expense"}
            </DialogTitle>
            <DialogDescription>
              {status === "Add"
                ? "Log a new transaction with its amount, category, and date."
                : "Edit an expense"}
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="title">Title</FieldLabel>
                <Input
                  id="title"
                  placeholder="Something..."
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="amount">Amount</FieldLabel>
                <Input
                  id="amount"
                  placeholder="$100.."
                  required
                  type="number"
                  value={amount ?? ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAmount(val === "" ? undefined : Number(val));
                  }}
                />
              </Field>
              <div className="grid grid-cols-2 justify-between gap-10">
                <Field>
                  <FieldLabel htmlFor="category">Category</FieldLabel>
                  <Select
                    value={category ?? ""}
                    onValueChange={handleCategoryChange}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {CATEGORIES.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="date">Date</FieldLabel>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          variant={"outline"}
                          id="date"
                          className={"justify-between"}
                        >
                          {date ? (
                            format(date, "PPP")
                          ) : (
                            <>
                              <span>Pick a date</span>
                              <Calendar1 />
                            </>
                          )}
                        </Button>
                      }
                    />
                    <PopoverContent className={"w-auto p-0"} align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                      />
                    </PopoverContent>
                  </Popover>
                </Field>
              </div>
              {error && (
                <p className="text-sm text-red-500" role="alert">
                  {error}
                </p>
              )}
            </FieldGroup>
          </FieldGroup>
          <DialogFooter>
            <Button type="submit" className={"w-full"}>
              {status === "Add" ? "Submit" : "Update"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
