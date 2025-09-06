import { z } from "zod";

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

export type DonorDetails = z.infer<typeof donorDetailsSchema>;
export type RecurringDonationForm = z.infer<typeof recurringDonationSchema>;
export type SevaBookingForm = z.infer<typeof sevaBookingSchema>;
export type MaterialDonationForm = z.infer<typeof materialDonationSchema>;
export type CustomDonationForm = z.infer<typeof customDonationSchema>;
