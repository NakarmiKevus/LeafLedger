import { useEffect, useState } from "react";
import Button from "../components/Button";
import DashboardHead from "../components/DashboardHead";
import EmptyCard from "../components/EmptyCard";
import Modal from "../components/Modal";
import RecurringBillForm from "../components/RecurringBillForm";
import Recurring from "../assets/bills.png";
import { useAuth } from "../context/useAuth";
import { useDate } from "../context/useDate";
import { getRecurringBills } from "../services/recurringBillService";
import type { RecurringBill } from "../types/recurringBill";

function Bills() {
  const { user } = useAuth();
  const { selectedMonth, selectedYear } = useDate();
  const [showForm, setShowForm] = useState(false);
  const [bills, setBills] = useState<RecurringBill[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBills = async () => {
      if (!user) {
        setBills([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setBills(await getRecurringBills(user.uid));
      } catch (error) {
        console.log("Error fetching recurring bills", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBills();
  }, [user, showForm]);

  const monthName = new Date(selectedYear, selectedMonth - 1).toLocaleString(
    "en-US",
    { month: "long" },
  );

  const formatDueDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const getBillStatus = (date: string) => {
    const dueDate = new Date(`${date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(dueDate.getTime())) return "Upcoming";
    if (dueDate.getTime() < today.getTime()) return "Overdue";
    if (dueDate.getTime() === today.getTime()) return "Due today";
    return "Upcoming";
  };

  return (
    <div className="flex flex-col gap-7 ">
      <DashboardHead
        title="Recurring bills"
        description={`${bills.length} scheduled ${
          bills.length === 1 ? "bill" : "bills"
        } for ${monthName}`}
      />
      <div className="flex flex-col justify-center gap-5 p-10">
        {loading ? (
          <p>Loading recurring bills...</p>
        ) : bills.length === 0 ? (
          <EmptyCard
            src={Recurring}
            title="No recurring bills tracked"
            description="Add rent, utilities, or subscriptions to see what's paid, due soon, or upcoming each month."
            action={
              <Button onClick={() => setShowForm(true)}>
                Add recurring bill
              </Button>
            }
          />
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-[#f4f9f5] to-white rounded-t-2xl">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-[#003B1B]">
                  Scheduled bills
                </h2>
                <span className="text-xs bg-white border border-gray-200 text-gray-500 px-2.5 py-1 rounded-full">
                  {bills.length} entities
                </span>
              </div>
              <Button onClick={() => setShowForm(true)}>
                + Add recurring bill
              </Button>
            </div>
            <div className="overflow-x-auto rounded-b-2xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-50/80 border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Bill name</th>
                    <th className="px-6 py-3 font-semibold">Due date</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold text-right">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bills.map((bill) => {
                    const status = getBillStatus(bill.nextDueDate);

                    return (
                      <tr
                        key={bill.id}
                        className="transition-colors even:bg-neutral-50/50 hover:bg-[#f0f7f2]"
                      >
                        <td className="px-6 py-4 font-medium text-gray-800">
                          {bill.billName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                          {formatDueDate(bill.nextDueDate)}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                              status === "Overdue"
                                ? "bg-rose-100 text-rose-700"
                                : status === "Due today"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-gray-800 tabular-nums">
                          ${bill.amount.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <Modal
        isOpen={showForm}
        title="Add recurring bill"
        onClose={() => setShowForm(false)}
      >
        <RecurringBillForm onClose={() => setShowForm(false)} />
      </Modal>
    </div>
  );
}
export default Bills;
