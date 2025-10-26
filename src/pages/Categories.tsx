import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Plus, 
  Edit, 
  Trash2, 
  FolderOpen,
  Utensils,
  Car,
  ShoppingBag,
  GamepadIcon,
  Zap,
  Heart,
  GraduationCap,
  Plane,
  MoreHorizontal
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const categoryIcons = {
  'food-dining': Utensils,
  'transportation': Car,
  'shopping': ShoppingBag,
  'entertainment': GamepadIcon,
  'bills-utilities': Zap,
  'healthcare': Heart,
  'education': GraduationCap,
  'travel': Plane,
  'other': MoreHorizontal,
};

// Mock data for categories
const initialCategories = [
  {
    id: '1',
    name: 'Food & Dining',
    slug: 'food-dining',
    color: '#2196F3',
    monthlyBudget: 800,
    currentSpent: 456.50,
    transactionCount: 24,
  },
  {
    id: '2',
    name: 'Transportation',
    slug: 'transportation',
    color: '#4CAF50',
    monthlyBudget: 500,
    currentSpent: 287.30,
    transactionCount: 12,
  },
  {
    id: '3',
    name: 'Shopping',
    slug: 'shopping',
    color: '#FF9800',
    monthlyBudget: 600,
    currentSpent: 423.67,
    transactionCount: 8,
  },
  {
    id: '4',
    name: 'Entertainment',
    slug: 'entertainment',
    color: '#9C27B0',
    monthlyBudget: 300,
    currentSpent: 156.80,
    transactionCount: 6,
  },
  {
    id: '5',
    name: 'Bills & Utilities',
    slug: 'bills-utilities',
    color: '#F44336',
    monthlyBudget: 1200,
    currentSpent: 1125.00,
    transactionCount: 5,
  },
  {
    id: '6',
    name: 'Healthcare',
    slug: 'healthcare',
    color: '#00BCD4',
    monthlyBudget: 400,
    currentSpent: 89.99,
    transactionCount: 2,
  },
];

export default function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryBudget, setNewCategoryBudget] = useState("");
  const { toast } = useToast();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getBudgetUsageColor = (spent: number, budget: number) => {
    const percentage = (spent / budget) * 100;
    if (percentage > 90) return 'text-destructive';
    if (percentage > 70) return 'text-warning';
    return 'text-success';
  };

  const getBudgetUsageBackground = (spent: number, budget: number) => {
    const percentage = (spent / budget) * 100;
    if (percentage > 90) return 'bg-destructive-light';
    if (percentage > 70) return 'bg-warning-light';
    return 'bg-success-light';
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;

    const newCategory = {
      id: (categories.length + 1).toString(),
      name: newCategoryName,
      slug: newCategoryName.toLowerCase().replace(/\s+/g, '-'),
      color: '#2196F3',
      monthlyBudget: parseFloat(newCategoryBudget) || 0,
      currentSpent: 0,
      transactionCount: 0,
    };

    setCategories([...categories, newCategory]);
    setNewCategoryName("");
    setNewCategoryBudget("");
    setIsAddDialogOpen(false);
    
    toast({
      title: "Category Added",
      description: `${newCategoryName} has been added to your categories.`,
    });
  };

  const handleEditCategory = () => {
    if (!editingCategory || !newCategoryName.trim()) return;

    setCategories(categories.map(cat => 
      cat.id === editingCategory.id 
        ? { 
            ...cat, 
            name: newCategoryName, 
            monthlyBudget: parseFloat(newCategoryBudget) || cat.monthlyBudget 
          }
        : cat
    ));

    setIsEditDialogOpen(false);
    setEditingCategory(null);
    setNewCategoryName("");
    setNewCategoryBudget("");
    
    toast({
      title: "Category Updated",
      description: "The category has been updated successfully.",
    });
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id));
    toast({
      title: "Category Deleted",
      description: "The category has been removed from your list.",
    });
  };

  const openEditDialog = (category: any) => {
    setEditingCategory(category);
    setNewCategoryName(category.name);
    setNewCategoryBudget(category.monthlyBudget.toString());
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gradient-primary">Categories</h1>
          <p className="text-muted-foreground">
            Manage your expense categories and monthly budgets
          </p>
        </div>
        <Button 
          className="bg-gradient-primary"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      {/* Categories Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const IconComponent = categoryIcons[category.slug as keyof typeof categoryIcons] || FolderOpen;
          const budgetUsagePercentage = (category.currentSpent / category.monthlyBudget) * 100;
          
          return (
            <Card key={category.id} className="financial-card">
              <CardHeader className="financial-card-header">
                <div className="flex items-center space-x-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <IconComponent 
                      className="h-5 w-5" 
                      style={{ color: category.color }}
                    />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {category.transactionCount} transactions this month
                    </CardDescription>
                  </div>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(category)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Spending vs Budget */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Spent this month</span>
                    <span className="font-semibold">
                      {formatCurrency(category.currentSpent)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Monthly budget</span>
                    <span className="font-semibold">
                      {formatCurrency(category.monthlyBudget)}
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min(budgetUsagePercentage, 100)}%`,
                        backgroundColor: category.color
                      }}
                    />
                  </div>
                  
                  {/* Budget Status */}
                  <div className="flex justify-between items-center">
                    <Badge 
                      variant="secondary"
                      className={`text-xs ${getBudgetUsageBackground(category.currentSpent, category.monthlyBudget)} ${getBudgetUsageColor(category.currentSpent, category.monthlyBudget)}`}
                    >
                      {budgetUsagePercentage.toFixed(0)}% used
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatCurrency(category.monthlyBudget - category.currentSpent)} remaining
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add Category Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
            <DialogDescription>
              Create a new expense category with an optional monthly budget.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Name</Label>
              <Input
                id="category-name"
                placeholder="e.g., Groceries, Gym Membership"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category-budget">Monthly Budget (Optional)</Label>
              <Input
                id="category-budget"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={newCategoryBudget}
                onChange={(e) => setNewCategoryBudget(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddCategory}
              className="bg-gradient-primary"
              disabled={!newCategoryName.trim()}
            >
              Add Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>
              Update the category name and monthly budget.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-category-name">Category Name</Label>
              <Input
                id="edit-category-name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-category-budget">Monthly Budget</Label>
              <Input
                id="edit-category-budget"
                type="number"
                step="0.01"
                value={newCategoryBudget}
                onChange={(e) => setNewCategoryBudget(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleEditCategory}
              className="bg-gradient-primary"
              disabled={!newCategoryName.trim()}
            >
              Update Category
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}