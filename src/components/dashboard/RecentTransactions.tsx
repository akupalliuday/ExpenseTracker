import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Utensils, 
  Car, 
  ShoppingBag, 
  GamepadIcon, 
  Zap, 
  Heart,
  ArrowRight,
  MoreHorizontal 
} from "lucide-react";

const categoryIcons = {
  'Food & Dining': Utensils,
  'Transportation': Car,
  'Shopping': ShoppingBag,
  'Entertainment': GamepadIcon,
  'Bills & Utilities': Zap,
  'Healthcare': Heart,
};

const recentTransactions = [
  {
    id: '1',
    description: 'Starbucks Coffee',
    category: 'Food & Dining',
    amount: 12.50,
    date: '2024-09-20',
    paymentMethod: 'Credit Card'
  },
  {
    id: '2',
    description: 'Uber Ride',
    category: 'Transportation',
    amount: 18.75,
    date: '2024-09-19',
    paymentMethod: 'Debit Card'
  },
  {
    id: '3',
    description: 'Amazon Purchase',
    category: 'Shopping',
    amount: 89.99,
    date: '2024-09-19',
    paymentMethod: 'Credit Card'
  },
  {
    id: '4',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    amount: 15.99,
    date: '2024-09-18',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: '5',
    description: 'Electricity Bill',
    category: 'Bills & Utilities',
    amount: 125.00,
    date: '2024-09-17',
    paymentMethod: 'Bank Transfer'
  },
];

export function RecentTransactions() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getPaymentMethodColor = (method: string) => {
    switch (method) {
      case 'Credit Card':
        return 'bg-primary-light text-primary';
      case 'Debit Card':
        return 'bg-success-light text-success';
      case 'Bank Transfer':
        return 'bg-warning-light text-warning';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="financial-card">
      <CardHeader className="financial-card-header">
        <CardTitle className="financial-card-title">Recent Transactions</CardTitle>
        <CardDescription>
          Your latest expenses and activities
        </CardDescription>
        <Button variant="ghost" size="sm" className="ml-auto">
          View All
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentTransactions.map((transaction) => {
          const IconComponent = categoryIcons[transaction.category as keyof typeof categoryIcons] || MoreHorizontal;
          
          return (
            <div key={transaction.id} className="expense-item">
              <div className="expense-item-content">
                <div className="expense-item-icon">
                  <IconComponent className="h-5 w-5 text-primary" />
                </div>
                <div className="expense-item-details">
                  <div className="expense-item-title">
                    {transaction.description}
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="expense-item-subtitle">
                      {transaction.category}
                    </span>
                    <span className="text-muted-foreground">•</span>
                    <span className="expense-item-subtitle">
                      {formatDate(transaction.date)}
                    </span>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`text-xs mt-1 ${getPaymentMethodColor(transaction.paymentMethod)}`}
                  >
                    {transaction.paymentMethod}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <div className="expense-item-amount financial-negative">
                  -{formatCurrency(transaction.amount)}
                </div>
              </div>
            </div>
          );
        })}
        
        <Button variant="outline" className="w-full mt-4">
          View All Transactions
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}