import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Printer, Download, Home } from "lucide-react";
import { useLocation } from "wouter";

interface DonationData {
  type: string;
  amount?: number;
  duration?: number;
  totalAmount?: number;
  sevaType?: string;
  sevaDate?: string;
  materialName?: string;
  quantity?: string;
  estimatedValue?: number;
  transactionId: string;
  receiptNumber: string;
  donorDetails: {
    name: string;
    email: string;
    phone: string;
    pan?: string;
    dob?: string;
    note?: string;
  };
}

export default function Receipt() {
  const [location, navigate] = useLocation();
  const [donationData, setDonationData] = useState<DonationData | null>(null);

  useEffect(() => {
    // In a real app, this would come from router state or API
    // For now, using mock data since wouter doesn't support state
    const mockData: DonationData = {
      type: "Custom Donation",
      amount: 1001,
      totalAmount: 1001,
      transactionId: "TXN" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      receiptNumber: "TMD202412151001",
      donorDetails: {
        name: "John Doe",
        email: "john@example.com",
        phone: "+91 98765 43210",
        pan: "ABCDE1234F",
        note: "For temple maintenance",
      },
    };
    setDonationData(mockData);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    alert("Receipt download functionality would be implemented with a PDF library");
  };

  if (!donationData) {
    return (
      <div className="text-center">
        <p className="text-muted-foreground">Loading receipt...</p>
      </div>
    );
  }

  const currentDate = new Date().toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4 mb-8">
        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-green-500" data-testid="text-success-title">
          Payment Successful!
        </h2>
        <p className="text-muted-foreground" data-testid="text-success-description">
          Your donation has been processed successfully
        </p>
      </div>

      {/* Receipt Card */}
      <Card id="receipt-content">
        <CardContent className="p-6">
          <div className="text-center mb-6 pb-4 border-b border-border">
            <h3 className="text-xl font-bold" data-testid="text-temple-name">
              Shri Mahadev Temple
            </h3>
            <p className="text-sm text-muted-foreground">Donation Receipt</p>
            <p className="text-xs text-muted-foreground mt-2">
              Receipt #: <span data-testid="text-receipt-number">{donationData.receiptNumber}</span>
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Date & Time</label>
                <p className="font-medium" data-testid="text-transaction-date">
                  {currentDate}
                </p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Transaction ID</label>
                <p className="font-medium font-mono text-sm" data-testid="text-transaction-id">
                  {donationData.transactionId}
                </p>
              </div>
            </div>

            <hr className="border-border" />

            <div className="space-y-2">
              <h4 className="font-semibold">Donor Information</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p data-testid="text-donor-name">{donationData.donorDetails.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Email:</span>
                  <p data-testid="text-donor-email">{donationData.donorDetails.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Phone:</span>
                  <p data-testid="text-donor-phone">{donationData.donorDetails.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">PAN:</span>
                  <p data-testid="text-donor-pan">{donationData.donorDetails.pan || "N/A"}</p>
                </div>
              </div>
            </div>

            <hr className="border-border" />

            <div className="space-y-2">
              <h4 className="font-semibold">Donation Details</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span data-testid="text-donation-type">{donationData.type}</span>
                </div>
                
                {donationData.type === "Recurring Donation" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Amount:</span>
                      <span data-testid="text-monthly-amount">
                        ₹{donationData.amount?.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span data-testid="text-duration">
                        {donationData.duration} months
                      </span>
                    </div>
                  </>
                )}
                
                {donationData.type === "Seva Booking" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Seva Type:</span>
                      <span data-testid="text-seva-type">{donationData.sevaType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span data-testid="text-seva-date">{donationData.sevaDate}</span>
                    </div>
                  </>
                )}
                
                {donationData.type === "Material Donation" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Material:</span>
                      <span data-testid="text-material-name">{donationData.materialName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span data-testid="text-quantity">{donationData.quantity}</span>
                    </div>
                  </>
                )}
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-semibold" data-testid="text-amount">
                    ₹{(donationData.totalAmount || donationData.amount || donationData.estimatedValue || 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <hr className="border-border" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total Amount:</span>
              <span className="text-primary" data-testid="text-final-amount">
                ₹{(donationData.totalAmount || donationData.amount || donationData.estimatedValue || 0).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <p className="text-xs text-muted-foreground text-center">
              This is a computer generated receipt. Thank you for your generous donation to Shri Mahadev Temple.
              Your contribution helps us serve the community better.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            onClick={handlePrint}
            data-testid="button-print"
          >
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button 
            variant="outline" 
            onClick={handleDownload}
            data-testid="button-download"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
        <Button 
          className="w-full h-12 text-lg font-semibold" 
          onClick={() => navigate("/")}
          data-testid="button-home"
        >
          <Home className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
