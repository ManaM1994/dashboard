export interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phoneNumber: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: number;
  amount: number;
  status: "successful" | "pending" | "failed";
  createdAt: string;
  type?: string;
  description?: string;
}

export interface Order {
  id: number;
  symbol: string;
  type: "buy" | "sell";
  amount: number;
  price: number;
  status: "complete" | "pending" | "failed";
  createdAt: string;
}

export interface ActivityStatistics {
  successful: number;
  pending: number;
  failed: number;
  totalAmount: number;
}

export interface OrderStatistics extends ActivityStatistics {
  complete: number;
  buy: number;
  sell: number;
  totalVolume: number;
}

export interface Activities {
  deposits: {
    total: number;
    count: number;
    recent: Transaction[];
    statistics: ActivityStatistics;
  };
  orders: {
    total: number;
    count: number;
    recent: Order[];
    statistics: OrderStatistics;
  };
  withdraws: {
    total: number;
    count: number;
    recent: Transaction[];
    statistics: ActivityStatistics;
  };
}

export interface Summary {
  totalDeposits: number;
  totalWithdraws: number;
  totalOrders: number;
  netDeposits: number;
  accountAge: number;
  lastActivity: string | null;
}

export interface UserSummaryResponse {
  message: string;
  data: {
    user: User;
    activities: Activities;
    summary: Summary;
  };
}
export interface PlatformUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  balance: number;
}
