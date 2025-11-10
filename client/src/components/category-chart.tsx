import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  type Transaction,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from "@shared/schema";

interface CategoryChartProps {
  transactions: Transaction[];
  type: "income" | "expense";
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export function CategoryChart({ transactions, type }: CategoryChartProps) {
  const chartData = useMemo(() => {
    const filtered = transactions.filter((t) => t.type === type);
    const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

    const dataMap = new Map<string, number>();

    filtered.forEach((t) => {
      const current = dataMap.get(t.category) || 0;
      dataMap.set(t.category, current + parseFloat(t.amount));
    });

    return Array.from(dataMap.entries())
      .map(([category, value]) => ({
        name: categories.find((c) => c.value === category)?.label || category,
        value: Math.round(value),
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions, type]);

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const percent = ((payload[0].value / total) * 100).toFixed(1);
      return (
        <div className="rounded-lg border bg-background p-3 shadow-md">
          <p className="font-medium">{payload[0].name}</p>
          <p className="font-mono text-sm text-muted-foreground">
            {payload[0].value.toLocaleString("ru-RU", {
              style: "currency",
              currency: "RUB",
              minimumFractionDigits: 0,
            })}
          </p>
          <p className="text-xs text-muted-foreground">{percent}%</p>
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            {type === "expense" ? "Расходы по категориям" : "Доходы по категориям"}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center">
          <p 
            className="text-sm text-muted-foreground"
            data-testid={`text-${type}-no-data`}
          >
            Нет данных для отображения
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {type === "expense" ? "Расходы по категориям" : "Доходы по категориям"}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Всего:{" "}
          <span 
            className="font-mono font-semibold"
            data-testid={`text-${type}-total`}
          >
            {total.toLocaleString("ru-RU", {
              style: "currency",
              currency: "RUB",
              minimumFractionDigits: 0,
            })}
          </span>
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                formatter={(value, entry: any) => {
                  const percent = ((entry.payload.value / total) * 100).toFixed(0);
                  return `${value} (${percent}%)`;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
