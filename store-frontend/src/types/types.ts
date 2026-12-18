const OrderStatus = {
  Pending: "Pending",
  Processing: "Processing",
  Shipped: "Shipped",
  Delivered: "Delivered",
  Cancelled: "Cancelled",
  Returned: "Returned",
};

export interface Category {
  id: number;
  name: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface Book {
  id?: number;
  title: string;
  author: string;
  description: string;
  price: number;
  imageUrl: string;
  category?: Category;
  genres?: Genre[];
}

export interface CartItem {
  bookId: number;
  quantity: number;
  book: Book;
}

export interface OrderItem {
  orderId?: number;
  bookId: number;
  quantity: number;
  price: number;
  book?: Book;
}

export interface Address {
  street: string;
  city: string;
  zipCode: number;
  country: string;
}


export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface Order {
  id?: number;
  costumerId?: number;
  createdAt?: number;
  status?: string;
  total: number;
  orderItems: OrderItem[];
  phoneNumber: string;
  deliveryMethod: string;
  paymentMethod: string;
  address?: Address;
  costumer?: User;
}