import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, CalendarCheck, Info } from "lucide-react";
import { useLocation } from "wouter";
import { sevaBookingSchema, type SevaBookingForm } from "@shared/schema";
import { DonorForm } from "@/components/donor-form";
import { processPayment, generateReceiptNumber } from "@/lib/payment";
import { useToast } from "@/hooks/use-toast";

const sevaTypes = [
  { id: "annadanam", name: "Annadanam", description: "Free meal service", price: 501 },
  { id: "archana", name: "Archana", description: "Special prayer service", price: 151 },
  { id: "abhishekam", name: "Abhishekam", description: "Sacred ritual bath", price: 1008 },
  { id: "havan", name: "Havan", description: "Fire ceremony", price: 2016 },
];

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
          description: "Please select a seva type",
          variant: "destructive",
        });
        return;
      }

      const result = await processPayment(sevaDetails.price, values);
      
      if (result.success) {
        const donationData = {
          type: "Seva Booking",
          sevaType: sevaDetails.name,
          sevaDate: values.sevaDate,
          amount: sevaDetails.price,
          transactionId: result.transactionId,
          receiptNumber: generateReceiptNumber(),
          donorDetails: values,
        };
        
        navigate("/receipt", { 
          state: donationData 
        });
        
        toast({
          title: "Booking Confirmed",
          description: "Your seva booking has been confirmed successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Booking Failed",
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
        <CardContent>
          <RadioGroup
            value={selectedSeva}
            onValueChange={setSelectedSeva}
            className="space-y-3"
          >
            {sevaTypes.map((seva) => (
              <div
                key={seva.id}
                className={`flex items-center p-3 border rounded-lg cursor-pointer hover:border-primary transition-colors ${
                  selectedSeva === seva.id ? "border-primary bg-primary/5" : "border-border"
                }`}
                onClick={() => setSelectedSeva(seva.id)}
                data-testid={`radio-seva-${seva.id}`}
              >
                <RadioGroupItem value={seva.id} id={seva.id} className="mr-3" />
                <div className="flex-1">
                  <div className="font-semibold">{seva.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {seva.description} - ₹{seva.price}
                  </div>
                </div>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Date Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Date</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="seva-date">Seva Date</Label>
            <Input
              id="seva-date"
              type="date"
              {...form.register("sevaDate")}
              data-testid="input-seva-date"
            />
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Info className="w-4 h-4" />
            <span data-testid="text-info">
              Seva bookings are subject to temple schedule availability
            </span>
          </div>
        </CardContent>
      </Card>

      {selectedSevaDetails && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary">Booking Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold" data-testid="text-selected-seva">
                  {selectedSevaDetails.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {selectedSevaDetails.description}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-primary text-lg" data-testid="text-seva-price">
                  ₹{selectedSevaDetails.price}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <DonorForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        submitText="Book Seva"
        submitIcon={<CalendarCheck className="w-5 h-5 mr-2" />}
      />
    </div>
  );
}
