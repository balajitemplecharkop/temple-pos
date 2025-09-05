import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CreditCard } from "lucide-react";
import { useLocation } from "wouter";
import { recurringDonationSchema, type RecurringDonationForm } from "@shared/schema";
import { DonorForm } from "@/components/donor-form";
import { processPayment, generateReceiptNumber } from "@/lib/payment";
import { useToast } from "@/hooks/use-toast";

const presetAmounts = [252, 504, 1008, 2016, 4032, 8064];
const presetDurations = [12, 24, 36, 48, 60, 72];

export default function RecurringDonation() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [customDuration, setCustomDuration] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RecurringDonationForm>({
    resolver: zodResolver(recurringDonationSchema),
    defaultValues: {
      amount: "",
      customAmount: "",
      duration: "",
      customDuration: "",
      name: "",
      email: "",
      phone: "",
      pan: "",
      dob: "",
      note: "",
    },
  });

  const finalAmount = selectedAmount || parseInt(customAmount) || 0;
  const finalDuration = selectedDuration || parseInt(customDuration) || 0;
  const totalAmount = finalAmount * finalDuration;

  async function onSubmit(values: RecurringDonationForm) {
    setIsLoading(true);
    try {
      const amount = selectedAmount || parseInt(values.customAmount || "0");
      const duration = selectedDuration || parseInt(values.customDuration || "0");
      
      if (!amount || !duration) {
        toast({
          title: "Error",
          description: "Please select amount and duration",
          variant: "destructive",
        });
        return;
      }

      const result = await processPayment(amount * duration, values);
      
      if (result.success) {
        const donationData = {
          type: "Recurring Donation",
          amount,
          duration,
          totalAmount: amount * duration,
          transactionId: result.transactionId,
          receiptNumber: generateReceiptNumber(),
          donorDetails: values,
        };
        
        navigate("/receipt", { 
          state: donationData 
        });
        
        toast({
          title: "Payment Successful",
          description: "Your recurring donation has been processed successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Payment Failed",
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
          Recurring Donation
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

      {/* Amount Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Amount</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                type="button"
                className={`p-3 text-center border rounded-lg cursor-pointer hover:border-primary transition-colors ${
                  selectedAmount === amount ? "border-primary bg-primary/10" : "border-border"
                }`}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
                data-testid={`button-amount-${amount}`}
              >
                <span className="font-semibold">₹{amount.toLocaleString()}</span>
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="custom-amount">Custom Amount</Label>
            <Input
              id="custom-amount"
              type="number"
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              data-testid="input-custom-amount"
            />
          </div>
        </CardContent>
      </Card>

      {/* Duration Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Duration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {presetDurations.map((duration) => (
              <button
                key={duration}
                type="button"
                className={`p-3 text-center border rounded-lg cursor-pointer hover:border-primary transition-colors ${
                  selectedDuration === duration ? "border-primary bg-primary/10" : "border-border"
                }`}
                onClick={() => {
                  setSelectedDuration(duration);
                  setCustomDuration("");
                }}
                data-testid={`button-duration-${duration}`}
              >
                <span className="font-semibold">{duration} mo</span>
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="custom-duration">Custom Duration (months)</Label>
            <Input
              id="custom-duration"
              type="number"
              placeholder="Enter months"
              value={customDuration}
              onChange={(e) => {
                setCustomDuration(e.target.value);
                setSelectedDuration(null);
              }}
              data-testid="input-custom-duration"
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-primary">Donation Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between">
            <span>Monthly Amount:</span>
            <span className="font-semibold" data-testid="text-selected-amount">
              ₹{finalAmount.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Duration:</span>
            <span className="font-semibold" data-testid="text-selected-duration">
              {finalDuration} months
            </span>
          </div>
          <hr className="border-border" />
          <div className="flex justify-between text-lg">
            <span className="font-semibold">Total Amount:</span>
            <span className="font-bold text-primary" data-testid="text-total-amount">
              ₹{totalAmount.toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>

      <DonorForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        submitText="Proceed to Payment"
        submitIcon={<CreditCard className="w-5 h-5 mr-2" />}
      />
    </div>
  );
}
