import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Heart } from "lucide-react";
import { useLocation } from "wouter";
import { customDonationSchema, type CustomDonationForm } from "@shared/schema";
import { DonorForm } from "@/components/donor-form";
import { processPayment, generateReceiptNumber } from "@/lib/payment";
import { useToast } from "@/hooks/use-toast";

const quickAmounts = [101, 501, 1001];

export default function CustomDonation() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CustomDonationForm>({
    resolver: zodResolver(customDonationSchema),
    defaultValues: {
      amount: "",
      name: "",
      email: "",
      phone: "",
      pan: "",
      dob: "",
      note: "",
    },
  });

  async function onSubmit(values: CustomDonationForm) {
    setIsLoading(true);
    try {
      const donationAmount = parseFloat(values.amount);
      
      if (!donationAmount || donationAmount <= 0) {
        toast({
          title: "Error",
          description: "Please enter a valid donation amount",
          variant: "destructive",
        });
        return;
      }

      const result = await processPayment(donationAmount, values);
      
      if (result.success) {
        const donationData = {
          type: "Custom Donation",
          amount: donationAmount,
          transactionId: result.transactionId,
          receiptNumber: generateReceiptNumber(),
          donorDetails: values,
        };
        
        navigate("/receipt", { 
          state: donationData 
        });
        
        toast({
          title: "Donation Successful",
          description: "Thank you for your generous donation",
        });
      }
    } catch (error) {
      toast({
        title: "Donation Failed",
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
          Custom Donation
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

      {/* Amount Input */}
      <Card>
        <CardHeader>
          <CardTitle>Donation Amount</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">
              Amount <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                ₹
              </span>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                min="1"
                step="0.01"
                className="pl-8"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  form.setValue("amount", e.target.value);
                }}
                data-testid="input-amount"
              />
            </div>
            {form.formState.errors.amount && (
              <p className="text-sm text-destructive">
                {form.formState.errors.amount.message}
              </p>
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            {quickAmounts.map((quickAmount) => (
              <Button
                key={quickAmount}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setAmount(quickAmount.toString());
                  form.setValue("amount", quickAmount.toString());
                }}
                data-testid={`button-quick-amount-${quickAmount}`}
              >
                ₹{quickAmount.toLocaleString()}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {amount && parseFloat(amount) > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary">Donation Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <span className="text-lg">Donation Amount:</span>
              <span className="font-bold text-primary text-xl" data-testid="text-donation-amount">
                ₹{parseFloat(amount).toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      <DonorForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        submitText="Donate Now"
        submitIcon={<Heart className="w-5 h-5 mr-2" />}
      />
    </div>
  );
}
