import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, PackageCheck } from "lucide-react";
import { useLocation } from "wouter";
import { materialDonationSchema, type MaterialDonationForm } from "@shared/schema";
import { DonorForm } from "@/components/donor-form";
import { processPayment, generateReceiptNumber } from "@/lib/payment";
import { useToast } from "@/hooks/use-toast";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export default function MaterialDonation() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<MaterialDonationForm>({
    resolver: zodResolver(materialDonationSchema),
    defaultValues: {
      materialName: "",
      quantity: "",
      estimatedValue: "",
      name: "",
      email: "",
      phone: "",
      pan: "",
      dob: "",
      note: "",
    },
  });

  async function onSubmit(values: MaterialDonationForm) {
    setIsLoading(true);
    try {
      const estimatedValue = parseFloat(values.estimatedValue || "0");
      
      const result = await processPayment(estimatedValue, values);
      
      if (result.success) {
        const donationData = {
          type: "Material Donation",
          materialName: values.materialName,
          quantity: values.quantity,
          estimatedValue,
          transactionId: result.transactionId,
          receiptNumber: generateReceiptNumber(),
          donorDetails: values,
        };
        
        navigate("/receipt", { 
          state: donationData 
        });
        
        toast({
          title: "Donation Submitted",
          description: "Your material donation has been recorded successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold" data-testid="text-page-title">
          Material Donation
        </h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate("/")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
      </div>

      {/* Material Details */}
      <Card>
        <CardHeader>
          <CardTitle>Material Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="material-name">
              Material Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="material-name"
              placeholder="e.g., Rice, Oil, Flowers, Incense"
              {...form.register("materialName")}
              data-testid="input-material-name"
            />
            {form.formState.errors.materialName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.materialName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">
              Quantity <span className="text-destructive">*</span>
            </Label>
            <Input
              id="quantity"
              placeholder="e.g., 10 kg, 2 liters, 100 pieces"
              {...form.register("quantity")}
              data-testid="input-quantity"
            />
            {form.formState.errors.quantity && (
              <p className="text-sm text-destructive">
                {form.formState.errors.quantity.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="estimated-value">Estimated Value (Optional)</Label>
            <Input
              id="estimated-value"
              type="number"
              placeholder="Enter estimated value in ₹"
              {...form.register("estimatedValue")}
              data-testid="input-estimated-value"
            />
          </div>
        </CardContent>
      </Card>

      <DonorForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        submitText="Submit Material Donation"
        submitIcon={<PackageCheck className="w-5 h-5 mr-2" />}
      />
    </div>
  );
}
