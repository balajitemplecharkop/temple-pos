import { useState, useEffect } from 'react';
import sevaData from '../data/pooja-items.json';

export interface SevaItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  deity: string;
  duration: string;
  paymentLink: string;
  benefits: string[];
  special?: string;
}

export function useSevaData() {
  const [sevaItems, setSevaItems] = useState<SevaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Since we're importing the JSON directly, it's already loaded
      setSevaItems(sevaData as SevaItem[]);
      setLoading(false);
    } catch (err) {
      setError('Failed to load seva data');
      setLoading(false);
    }
  }, []);

  return { sevaItems, loading, error };
}
