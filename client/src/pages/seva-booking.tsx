import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Form } from "@/components/ui/form";
import { ArrowLeft, CalendarCheck } from "lucide-react";
import { useLocation } from "wouter";
import { sevaBookingSchema, type SevaBookingForm } from "@/lib/schema";
import { DonorForm } from "@/components/donor-form";
import { processPayment, generateReceiptNumber } from "@/lib/payment";
import { useToast } from "@/hooks/use-toast";
import { type SevaItem, type SevaType } from "@/lib/seva-types";
import sevaData from "@/data/pooja-items.json";

// Transform the JSON data to match the expected format
const sevaTypes: SevaType[] = (sevaData as SevaItem[]).map(item => ({
  id: item.id,
  name: item.name,
  description: item.description,
  price: item.price
}));

export default function SevaBooking() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [selectedSeva, setSelectedSeva] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<SevaBookingForm>({
    resolver: zodResolver(sevaBookingSchema),
    defaultValues: {
      sevaType: "",
      sevaDate: "",
      name: "",
      email: "",
      phone: "",
      pan: "",
      dob: "",
      note: "",
    },
  });

  const selectedSevaDetails = sevaTypes.find(seva => seva.id === selectedSeva);

  async function onSubmit(values: SevaBookingForm) {
    setIsLoading(true);
    try {
      const sevaDetails = sevaTypes.find(seva => seva.id === values.sevaType);
      if (!sevaDetails) {
        toast({
          title: "Error",
          description: "Please select a valid seva type",
          variant: "destructive",
        });
        return;
      }

      // Process payment
      const paymentResult = await processPayment(sevaDetails.price, {
        name: values.name,
        email: values.email,
        phone: values.phone,
        sevaType: sevaDetails.name,
        sevaDate: values.sevaDate,
      });

      if (paymentResult.success) {
        const receiptNumber = generateReceiptNumber();
        
        // Navigate to receipt page with data
        navigate(`/receipt?receiptNumber=${receiptNumber}&transactionId=${paymentResult.transactionId}&sevaType=${sevaDetails.name}&amount=${sevaDetails.price}&donorName=${values.name}&sevaDate=${values.sevaDate}`);
        
        toast({
          title: "Booking Successful!",
          description: `Your seva booking for ${sevaDetails.name} has been confirmed.`,
        });
      } else {
        toast({
          title: "Payment Failed",
          description: "Please try again or contact support.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        title: "Error",
        description: "An error occurred while processing your booking.",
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
          Seva Booking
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

      {/* Seva Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Seva Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <Label className="text-base font-medium">Choose Your Seva</Label>
                <RadioGroup
                  value={selectedSeva}
                  onValueChange={(value) => {
                    setSelectedSeva(value);
                    form.setValue("sevaType", value);
                  }}
                  className="space-y-3 max-h-96 overflow-y-auto pr-2"
                >
                  {sevaTypes.map((seva) => (
                    <div 
                      key={seva.id} 
                      className={`flex items-center space-x-3 p-3 border rounded-lg transition-all duration-200 cursor-pointer hover:border-primary ${
                        selectedSeva === seva.id 
                          ? 'border-primary bg-primary/10' 
                          : 'border-border'
                      }`}
                      onClick={() => {
                        setSelectedSeva(seva.id);
                        form.setValue("sevaType", seva.id);
                      }}
                    >
                      <RadioGroupItem 
                        value={seva.id} 
                        id={seva.id}
                        className="border-primary text-primary"
                      />
                      <div className="flex-1 min-w-0">
                        <Label htmlFor={seva.id} className="cursor-pointer block">
                          <div className="font-semibold text-foreground text-base mb-1">
                            {seva.name}
                          </div>
                          <div className="text-sm text-muted-foreground mb-2 line-clamp-2">
                            {seva.description}
                          </div>
                          <div className="text-lg font-bold text-primary">
                            ₹{seva.price.toLocaleString()}
                          </div>
                        </Label>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Date Selection */}
              <div className="space-y-2">
                <Label htmlFor="sevaDate">Preferred Date</Label>
                <Input
                  id="sevaDate"
                  type="date"
                  {...form.register("sevaDate")}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full"
                />
                {form.formState.errors.sevaDate && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.sevaDate.message}
                  </p>
                )}
              </div>

              {/* Selected Seva Summary */}
              {selectedSevaDetails && (
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    Selected Seva
                  </h3>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-foreground">
                        {selectedSevaDetails.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedSevaDetails.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">
                        ₹{selectedSevaDetails.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Donor Information */}
              <DonorForm
                form={form}
                onSubmit={onSubmit}
                isLoading={isLoading}
                submitText="Book Seva"
              />

              {/* Information Footer */}
              <div className="text-sm text-muted-foreground bg-muted p-4 rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Important Information:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• All seva bookings are subject to availability</li>
                  <li>• You will receive a confirmation email after booking</li>
                  <li>• Please arrive 15 minutes before your scheduled time</li>
                  <li>• Traditional attire is recommended</li>
                  <li>• Payment confirmation will be sent via SMS and email</li>
                </ul>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
