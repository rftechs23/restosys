export type OrderStatus =
  | 'Pending'
  | 'PaymentVerification'
  | 'Accepted'
  | 'Cooking'
  | 'Ready'
  | 'Served'
  | 'Rejected';

export type OrderType = 'WalkIn' | 'TableQR' | 'OnlinePreOrder';

export type PaymentMethod = 'Cash' | 'QR';

export type PaymentStatus = 'Unpaid' | 'PendingVerification' | 'Paid' | 'Cancelled';

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description?: string;
  isAvailable: boolean;
}

export interface OrderItem {
  menuItemId: number;
  menuItemName: string;
  quantity: number;
  unitPrice: number;
  notes?: string;
}

export interface Order {
  id: number;
  orderType: OrderType;
  tableNumber?: number;
  customerName?: string;
  customerContact?: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
  notes?: string;
}
