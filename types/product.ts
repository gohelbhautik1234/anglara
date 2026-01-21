import { Interface } from "readline";

export interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  rating: Rating;
}

export interface Arrivals {
  title: string;
  products?: Product[];
  reviewsData?: Reviews[];
}

export interface Rating {
  rate: number;
  count: number;
}

export interface Reviews {
  id: number;
  name: string;
  rating: number;
  verified: Boolean;
  message: string;
  active: Boolean;
}

export interface cartItem {
  productId: number;
  quantity: number;
}
export interface CartProduct extends Product {
  quantity: number;
  totalPrice: number;
}

export interface CartItemProps {
  products: CartProduct[];
  order?: {};
  addQuantity?: (id: number) => void;
  removeItemsQuantity?: (id: number) => void;
  DeleteItem?: (id: number) => void;
}

export interface BillProps {
  order: Bill;
}

export interface Bill {
  sub_total: number;
  discount: number;
  delivery_fee: number;
  total_bill: number;
}
