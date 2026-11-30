import { Expense } from "@/count/types/expense";
import dayjs from "dayjs";
import { Button } from "./ui/button";
import { EllipsisVertical, PenBoxIcon, Trash } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import ExpenseForm from "./ExpenseForm";
import { useState } from "react";

export default function DataTable({
  expenses,
  onDeleteExpense,
  onUpdateExpense,
}: {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
  onUpdateExpense: (updatedExpense: Expense) => void;
}) {
  const [editingTask, setEditingTask] = useState<Expense | null>(null);
  let totalAmout: number = 0;
  for (let i = 0; i < expenses.length; i++) {
    totalAmout += expenses[i].amount;
  }
  return (
    <div className="my-10">
      <div className="border border-gray-200 rounded-lg h-96 overflow-hidden flex flex-col">
        <div className="overflow-x-auto scrollbar-thin flex-1 min-h-0 flex flex-col">
          <div className="min-w-160 flex flex-col flex-1 min-h-0">
            <ul className="flex items-center p-1 border-b border-gray-200 font-semibold text-neutral-400 px-3">
              <li className="w-3/10">Title</li>
              <li className="w-2/10">Amount</li>
              <li className="w-2/10">Date</li>
              <li className="w-2/10">Category</li>
              <li className="w-1/10">Action</li>
            </ul>
            <div className="overflow-auto scrollbar-thin h-full">
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <ul
                    key={expense.id}
                    className="flex items-center p-3 border-b border-gray-200 font-semibold text-neutral-700 "
                  >
                    <li className="w-3/10 capitalize">{expense.title}</li>
                    <li className="w-2/10">
                      $ {typeof expense.amount === "number" && expense.amount}
                    </li>
                    <li className="w-2/10">
                      {dayjs(expense.date).format("DD.MMM.YYYY")}
                    </li>
                    <li className="w-2/10">{expense.category}</li>
                    <div className="w-1/10 md:flex items-center gap-1 text-black hidden ">
                      <Button
                        variant={"outline"}
                        onClick={() => setEditingTask(expense)}
                      >
                        <PenBoxIcon />
                      </Button>
                      <Button
                        variant={"outline"}
                        onClick={() => onDeleteExpense(expense.id)}
                      >
                        <Trash />
                      </Button>
                    </div>
                    <div className="md:hidden">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button variant={"outline"}>
                              <EllipsisVertical />
                            </Button>
                          }
                        />
                        <DropdownMenuContent>
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Action</DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() => setEditingTask(expense)}
                            >
                              <PenBoxIcon /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onDeleteExpense(expense.id)}
                            >
                              <Trash /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </ul>
                ))
              ) : (
                <ul className="flex items-center p-3 border-b border-gray-200 font-semibold text-neutral-700">
                  <li className="w-full text-center">Empty data!</li>
                </ul>
              )}
            </div>
            <ul className="flex items-center p-3 font-bold border-t border-gray-600">
              <li className="w-3/10">Total</li>
              <li className="w-7/10">$ {totalAmout}</li>
            </ul>
          </div>
        </div>
      </div>
      {editingTask && (
        <ExpenseForm
          status="Edit"
          editingTask={editingTask}
          open={Boolean(editingTask)}
          setOpen={(open: boolean) => {
            if (!open) setEditingTask(null);
          }}
          onUpdateExpense={onUpdateExpense}
        />
      )}
    </div>
  );
}
