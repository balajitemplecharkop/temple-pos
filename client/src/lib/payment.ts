interface PaymentResult {
  success: boolean;
  transactionId: string;
  error?: string;
}

export async function processPayment(
  amount: number,
  donorDetails: any
): Promise<PaymentResult> {
  return new Promise((resolve) => {
    // Simulate Razorpay payment processing
    setTimeout(() => {
      const transactionId = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
      console.log('Payment processed successfully:', {
        amount,
        donorDetails,
        transactionId
      });
      
      resolve({
        success: true,
        transactionId
      });
    }, 3000); // 3 second delay to simulate payment processing
  });
}

export function generateReceiptNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000);
  return `TMD${year}${month}${day}${random}`;
}
