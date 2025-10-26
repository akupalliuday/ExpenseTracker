import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, Target, Calendar, CreditCard } from "lucide-react";

interface SummaryCardsProps {
  totalExpenses: number;
  monthlyBudget: number;
  previousMonthExpenses: number;
  transactionCount: number;
}

export function SummaryCards({ 
  totalExpenses, 
  monthlyBudget, 
  previousMonthExpenses,
  transactionCount 
}: SummaryCardsProps) {
  const budgetUsedPercentage = (totalExpenses / monthlyBudget) * 100;
  const expenseChange = totalExpenses - previousMonthExpenses;
  const isIncreased = expenseChange > 0;
  const changePercentage = previousMonthExpenses > 0 ? Math.abs((expenseChange / previousMonthExpenses) * 100) : 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {/* Total Expenses Card */}
      <Card className="financial-card">
        <CardHeader className="financial-card-header">
          <CardTitle className="text-sm font-medium flex items-center">
            <DollarSign className="h-4 w-4 mr-2 text-primary" />
            Total Expenses
          </CardTitle>
          <div className="flex items-center space-x-2">
            {isIncreased ? (
              <TrendingUp className="h-4 w-4 text-destructive" />
            ) : (
              <TrendingDown className="h-4 w-4 text-success" />
            )}
            <span className={`text-xs ${isIncreased ? 'text-destructive' : 'text-success'}`}>
              {isIncreased ? '+' : '-'}{changePercentage.toFixed(1)}%
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="financial-card-value">
            {formatCurrency(totalExpenses)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {isIncreased ? 'More' : 'Less'} than last month
          </p>
        </CardContent>
      </Card>

      {/* Monthly Budget Card */}
      <Card className="financial-card">
        <CardHeader className="financial-card-header">
          <CardTitle className="text-sm font-medium flex items-center">
            <Target className="h-4 w-4 mr-2 text-success" />
            Monthly Budget
          </CardTitle>
          <div className="flex items-center space-x-2">
            <span className={`text-xs px-2 py-1 rounded-full ${
              budgetUsedPercentage > 90 
                ? 'bg-destructive-light text-destructive' 
                : budgetUsedPercentage > 70 
                ? 'bg-warning-light text-warning'
                : 'bg-success-light text-success'
            }`}>
              {budgetUsedPercentage.toFixed(0)}% used
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="financial-card-value text-success">
            {formatCurrency(monthlyBudget)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {formatCurrency(monthlyBudget - totalExpenses)} remaining
          </p>
        </CardContent>
      </Card>

      {/* Transaction Count Card */}
      <Card className="financial-card">
        <CardHeader className="financial-card-header">
          <CardTitle className="text-sm font-medium flex items-center">
            <CreditCard className="h-4 w-4 mr-2 text-accent-foreground" />
            Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="financial-card-value text-accent-foreground">
            {transactionCount}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            This month
          </p>
        </CardContent>
      </Card>

      {/* Average per Day Card */}
      <Card className="financial-card">
        <CardHeader className="financial-card-header">
          <CardTitle className="text-sm font-medium flex items-center">
            <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
            Daily Average
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="financial-card-value text-muted-foreground">
            {formatCurrency(totalExpenses / new Date().getDate())}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Per day this month
          </p>
        </CardContent>
      </Card>
    </div>
  );
}