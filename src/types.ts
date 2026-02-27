export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  district: string;
  thana: string;
  paymentMethod: 'COD' | 'bKash' | 'Nagad';
  deliveryCharge: number;
  total: number;
}
