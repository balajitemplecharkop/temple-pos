export interface SevaItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  deity?: string;
  duration?: string;
  paymentLink?: string;
  benefits?: string[];
  special?: string;
}

export interface SevaType {
  id: string;
  name: string;
  description: string;
  price: number;
}
