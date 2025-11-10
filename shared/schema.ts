import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type", { enum: ["income", "expense"] }).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  date: timestamp("date").notNull().defaultNow(),
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
}).extend({
  amount: z.coerce.number().positive("Сумма должна быть положительной"),
  description: z.string().min(1, "Описание обязательно"),
  category: z.string().min(1, "Категория обязательна"),
  date: z.coerce.date(),
});

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

// Predefined categories for budget management
export const EXPENSE_CATEGORIES = [
  { value: "food", label: "Продукты", icon: "ShoppingCart" },
  { value: "transport", label: "Транспорт", icon: "Car" },
  { value: "utilities", label: "Коммунальные услуги", icon: "Home" },
  { value: "entertainment", label: "Развлечения", icon: "Film" },
  { value: "health", label: "Здоровье", icon: "Heart" },
  { value: "education", label: "Образование", icon: "BookOpen" },
  { value: "shopping", label: "Покупки", icon: "ShoppingBag" },
  { value: "other", label: "Прочее", icon: "MoreHorizontal" },
] as const;

export const INCOME_CATEGORIES = [
  { value: "salary", label: "Зарплата", icon: "Briefcase" },
  { value: "freelance", label: "Фриланс", icon: "Laptop" },
  { value: "investment", label: "Инвестиции", icon: "TrendingUp" },
  { value: "gift", label: "Подарок", icon: "Gift" },
  { value: "other", label: "Прочее", icon: "MoreHorizontal" },
] as const;
