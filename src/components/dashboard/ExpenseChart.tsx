import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categoryData = [
  { name: 'Food & Dining', value: 1200, color: '#2196F3' },
  { name: 'Transportation', value: 800, color: '#4CAF50' },
  { name: 'Shopping', value: 600, color: '#FF9800' },
  { name: 'Entertainment', value: 400, color: '#9C27B0' },
  { name: 'Bills & Utilities', value: 1500, color: '#F44336' },
  { name: 'Healthcare', value: 300, color: '#00BCD4' },
];

const monthlyTrendData = [
  { month: 'Jan', expenses: 3200 },
  { month: 'Feb', expenses: 2800 },
  { month: 'Mar', expenses: 3500 },
  { month: 'Apr', expenses: 3100 },
  { month: 'May', expenses: 2900 },
  { month: 'Jun', expenses: 4800 },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(value);
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium">{payload[0].payload.name || payload[0].payload.month}</p>
        <p className="text-primary">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

export function ExpenseChart() {
  return (
    <Card className="financial-card col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>Expense Analysis</CardTitle>
        <CardDescription>
          View your spending patterns by category and monthly trends
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="categories" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="categories">By Category</TabsTrigger>
            <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
          </TabsList>
          
          <TabsContent value="categories" className="space-y-4">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Category Legend */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {categoryData.map((category) => (
                <div key={category.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm font-medium">{category.name}</span>
                  <span className="text-sm text-muted-foreground ml-auto">
                    {formatCurrency(category.value)}
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="trends" className="space-y-4">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="month" 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="expenses" 
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Lowest: {formatCurrency(Math.min(...monthlyTrendData.map(d => d.expenses)))}</span>
              <span>Highest: {formatCurrency(Math.max(...monthlyTrendData.map(d => d.expenses)))}</span>
              <span>Average: {formatCurrency(monthlyTrendData.reduce((sum, item) => sum + item.expenses, 0) / monthlyTrendData.length)}</span>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}