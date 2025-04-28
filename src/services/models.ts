type UserObject = {
  admin: number;
  balance: number;
  ban: number;
  campaign_source: string | null;
  country: string;
  created_at: string;
  datacenter_orders: any[];
  email: string;
  email_verified_at: string | null;
  first_name: string;
  id: number;
  isp_orders: any[];
  last_login_at: string;
  last_name: string;
  profile_pic: string | null;
  sneaker_orders: any[];
  social_id: string | null;
  social_type: string | null;
  updated_at: string;
};

export type User = {
  user: UserObject;
};

export type PremiumResiPrice = { plan: string; price: string };

type IspPrice = {
  plan: string;
  product_id: number;
  plan_id: number;
  min_qty: number;
  price: string;
};

export type IspPrices = IspPrice[];

type Location = {
  code: string | null;
  created_at: string;
  id: number;
  iproyal_id: number;
  name: string;
  proxy_type_id: number;
  updated_at: string;
};

export type Locations = Location[];

export interface InvoicesProps {
  id: number;
  payment_id: string;
  proxy_id: number;
  gbs: number;
  amount: number;
  status: string;
  created_at: string;
  expire_at: string;
  days?: string;
  qty?: string;
}

export interface Invoices {
  residential: InvoicesProps[];
  datacenter: InvoicesProps[];
  isp: InvoicesProps[];
  sneaker: InvoicesProps[];
}

export interface CityOption {
  code: string;
  name: string;
}

export interface State {
  name: string;
  cities: CityOption[];
}

export interface Country {
  code: string;
  name: string;
  states: State[];
}

export interface ForgetPasswordResponse {
  email: string;
}

export interface ResTimeResponse {
  average_response_time: number;
}

export interface UsedGbResponse {
  change: number;
  total_bytes: number;
  total_requests: number;
}

type Usage = {
  bytes: number;
  in: number;
  out: number;
  total_requests: number;
  timestamp: string;
};
export interface UsageChange {
  span: "month" | "day" | "week";
  usage: Usage[];
}
