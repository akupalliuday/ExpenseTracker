import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  MoreHorizontal, 
  Plus,
  Download,
  Eye
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for expenses
const mockExpenses = [
  {
    id: '1',
    date: '2024-09-20',
    description: 'Starbucks Coffee',
    category: 'Food & Dining',
    amount: 12.50,
    paymentMethod: 'Credit Card',
  },
  {
    id: '2',
    date: '2024-09-19',
    description: 'Uber Ride',
    category: 'Transportation',
    amount: 18.75,
    paymentMethod: 'Debit Card',
  },
  {
    id: '3',
    date: '2024-09-19',
    description: 'Amazon Purchase',
    category: 'Shopping',
    amount: 89.99,
    paymentMethod: 'Credit Card',
  },
  {
    id: '4',
    date: '2024-09-18',
    description: 'Netflix Subscription',
    category: 'Entertainment',
    amount: 15.99,
    paymentMethod: 'Bank Transfer',
  },
  {
    id: '5',
    date: '2024-09-17',
    description: 'Electricity Bill',
    category: 'Bills & Utilities',
    amount: 125.00,
    paymentMethod: 'Bank Transfer',
  },
  {
    id: '6',
    date: '2024-09-16',
    description: 'Grocery Shopping',
    category: 'Food & Dining',
    amount: 67.42,
    paymentMethod: 'Debit Card',
  },
  {
    id: '7',
    date: '2024-09-15',
    description: 'Gas Station',
    category: 'Transportation',
    amount: 45.20,
    paymentMethod: 'Credit Card',
  },
  {
    id: '8',
    date: '2024-09-14',
    description: 'Movie Tickets',
    category: 'Entertainment',
    amount: 24.00,
    paymentMethod: 'Credit Card',
  },
];

const categories = [
  "All Categories",
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Education",
  "Travel",
  "Other",
];

const paymentMethods = [
  "All Methods",
  "Credit Card",
  "Debit Card",
  "Cash",
  "Bank Transfer",
  "Digital Wallet",
];

export default function Expenses() {
  const [expenses, setExpenses] = useState(mockExpenses);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("All Methods");
  const { toast } = useToast();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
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
      case 'Cash':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All Categories" || expense.category === selectedCategory;
    const matchesPaymentMethod = selectedPaymentMethod === "All Methods" || expense.paymentMethod === selectedPaymentMethod;
    
    return matchesSearch && matchesCategory && matchesPaymentMethod;
  });

  const handleEdit = (id: string) => {
    toast({
      title: "Edit Expense",
      description: "Edit functionality would be implemented here.",
    });
  };

  const handleDelete = (id: string) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
    toast({
      title: "Expense Deleted",
      description: "The expense has been removed from your records.",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your expenses are being exported to CSV format.",
    });
  };

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gradient-primary">Expenses</h1>
          <p className="text-muted-foreground">
            Manage and track all your expenses in one place
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button className="bg-gradient-primary">
            <Plus className="mr-2 h-4 w-4" />
            Add Expense
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="financial-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="mr-2 h-5 w-5 text-primary" />
            Filter & Search
          </CardTitle>
          <CardDescription>
            Find specific expenses using the filters below
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Payment Method Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Payment Method</label>
              <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {paymentMethods.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Total</label>
              <div className="flex items-center h-10 px-3 py-2 bg-muted rounded-md">
                <span className="font-semibold text-primary">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expenses Table */}
      <Card className="financial-card">
        <CardHeader>
          <CardTitle>Expense List</CardTitle>
          <CardDescription>
            Showing {filteredExpenses.length} of {expenses.length} expenses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExpenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell className="font-medium">
                      {formatDate(expense.date)}
                    </TableCell>
                    <TableCell>{expense.description}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {expense.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getPaymentMethodColor(expense.paymentMethod)}`}
                      >
                        {expense.paymentMethod}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold financial-negative">
                      -{formatCurrency(expense.amount)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(expense.id)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(expense.id)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDelete(expense.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredExpenses.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No expenses found matching your criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}