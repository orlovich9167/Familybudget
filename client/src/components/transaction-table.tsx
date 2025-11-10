import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Trash2, Edit, TrendingUp, TrendingDown } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  type Transaction,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from "@shared/schema";

interface TransactionTableProps {
  transactions: Transaction[];
  isLoading: boolean;
}

export function TransactionTable({ transactions, isLoading }: TransactionTableProps) {
  const { toast } = useToast();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/transactions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Транзакция удалена",
        description: "Транзакция успешно удалена",
      });
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось удалить транзакцию",
        variant: "destructive",
      });
    },
  });

  const getCategoryLabel = (transaction: Transaction) => {
    const categories = transaction.type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
    return categories.find((c) => c.value === transaction.category)?.label || transaction.category;
  };

  if (isLoading) {
    return (
      <Card className="p-8">
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-md bg-muted" />
          ))}
        </div>
      </Card>
    );
  }

  if (transactions.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <TrendingUp className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold" data-testid="text-no-transactions">
            Нет транзакций
          </h3>
          <p className="mt-2 text-sm text-muted-foreground" data-testid="text-empty-state-hint">
            Начните добавлять доходы и расходы для отслеживания вашего бюджета
          </p>
        </div>
      </Card>
    );
  }

  // Sort transactions by date (newest first)
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Card>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-32">Дата</TableHead>
              <TableHead>Описание</TableHead>
              <TableHead className="w-40">Категория</TableHead>
              <TableHead className="w-32 text-right">Сумма</TableHead>
              <TableHead className="w-20"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedTransactions.map((transaction) => (
              <TableRow key={transaction.id} data-testid={`row-transaction-${transaction.id}`}>
                <TableCell className="font-mono text-sm" data-testid={`text-date-${transaction.id}`}>
                  {format(new Date(transaction.date), "dd MMM yyyy", { locale: ru })}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {transaction.type === "income" ? (
                      <TrendingUp className="h-4 w-4 text-chart-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                    <span 
                      className="font-medium"
                      data-testid={`text-description-${transaction.id}`}
                    >
                      {transaction.description}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span 
                    className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium"
                    data-testid={`text-category-${transaction.id}`}
                  >
                    {getCategoryLabel(transaction)}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={`font-mono text-base font-semibold ${
                      transaction.type === "income" ? "text-chart-1" : "text-destructive"
                    }`}
                    data-testid={`text-amount-${transaction.id}`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {parseFloat(transaction.amount).toLocaleString("ru-RU", {
                      style: "currency",
                      currency: "RUB",
                      minimumFractionDigits: 0,
                    })}
                  </span>
                </TableCell>
                <TableCell>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        data-testid={`button-delete-${transaction.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Удалить транзакцию?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Это действие нельзя отменить. Транзакция будет удалена из вашего бюджета.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel data-testid="button-cancel-delete">Отмена</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => deleteMutation.mutate(transaction.id)}
                          data-testid="button-confirm-delete"
                        >
                          Удалить
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
