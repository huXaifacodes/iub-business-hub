export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  images: string[];
  videoUrl?: string;
  seller: {
    name: string;
    email: string;
    whatsapp: string;
    department?: string;
  };
  createdBy: string;
  featured?: boolean;
}
