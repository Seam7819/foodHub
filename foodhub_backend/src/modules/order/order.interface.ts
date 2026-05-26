export type OrderStatus = "PLACED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";

export interface IOrderItem {
  id:    string;
  qty:   number;
  price: number;
}

export interface ICreateOrder {
  items:           IOrderItem[];
  deliveryAddress: string;
  note?:           string;
}