import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { ExpenseChart } from "@/components/dashboard/ExpenseChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";

export default function Dashboard() {
  // Mock data - in a real app, this would come from your state management or API
  const dashboardData = {
    totalExpenses: 4800,
    monthlyBudget: 6000,
    previousMonthExpenses: 4200,
    transactionCount: 45,
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gradient-primary">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your financial activity this month.
        </p>
      </div>

      {/* Summary Cards */}
      <SummaryCards
        totalExpenses={dashboardData.totalExpenses}
        monthlyBudget={dashboardData.monthlyBudget}
        previousMonthExpenses={dashboardData.previousMonthExpenses}
        transactionCount={dashboardData.transactionCount}
      />

      {/* Charts and Recent Transactions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <ExpenseChart />
        <RecentTransactions />
      </div>
    </div>
  );
}