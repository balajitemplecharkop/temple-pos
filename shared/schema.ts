import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const donations = pgTable("donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // "recurring", "seva", "material", "custom"
  amount: decimal("amount", { precision: 10, scale: 2 }),
  duration: integer("duration"), // months for recurring donations
  sevaType: text("seva_type"), // for seva bookings
  sevaDate: text("seva_date"), // for seva bookings
  materialName: text("material_name"), // for material donations
  quantity: text("quantity"), // for material donations
  estimatedValue: decimal("estimated_value", { precision: 10, scale: 2 }), // for material donations
  donorName: text("donor_name").notNull(),
  donorEmail: text("donor_email").notNull(),
  donorPhone: text("donor_phone").notNull(),
  donorPan: text("donor_pan"),
  donorDob: text("donor_dob"),
  specialNote: text("special_note"),
  transactionId: text("transaction_id"),
  receiptNumber: text("receipt_number"),
  status: text("status").default("completed"), // "pending", "completed", "failed"
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const donorDetailsSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  pan: z.string().optional(),
  dob: z.string().optional(),
  note: z.string().optional(),
});

export const recurringDonationSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  customAmount: z.string().optional(),
  duration: z.string().min(1, "Duration is required"),
  customDuration: z.string().optional(),
}).merge(donorDetailsSchema);

export const sevaBookingSchema = z.object({
  sevaType: z.string().min(1, "Seva type is required"),
  sevaDate: z.string().min(1, "Seva date is required"),
}).merge(donorDetailsSchema);

export const materialDonationSchema = z.object({
  materialName: z.string().min(1, "Material name is required"),
  quantity: z.string().min(1, "Quantity is required"),
  estimatedValue: z.string().optional(),
}).merge(donorDetailsSchema);

export const customDonationSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
}).merge(donorDetailsSchema);

export const insertDonationSchema = createInsertSchema(donations).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type DonorDetails = z.infer<typeof donorDetailsSchema>;
export type RecurringDonationForm = z.infer<typeof recurringDonationSchema>;
export type SevaBookingForm = z.infer<typeof sevaBookingSchema>;
export type MaterialDonationForm = z.infer<typeof materialDonationSchema>;
export type CustomDonationForm = z.infer<typeof customDonationSchema>;
