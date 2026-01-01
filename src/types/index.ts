export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
  category: string;
  badge?: "new" | "popular";
  spiceLevel?: number;
  customizations?: {
    proteins?: string[];
    sauces?: string[];
    toppings?: string[];
  };
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  customizations?: string[];
}

export type OrderType = "dine-in" | "takeout";

export type RootStackParamList = {
  Welcome: undefined;
  TableSelect: { orderType: OrderType };
  Menu: { orderType: OrderType; tableNumber?: string };
  ProductDetail: { item: MenuItem };
  Cart: undefined;
  Payment: { total: number };
  Confirmation: { orderNumber: string };
  OrderStatus: { orderNumber: string };
};
