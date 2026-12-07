export type ProductCategory = 'Semua' | 'OTP' | 'Akun' | 'Software';

export type ProductSubCategory =
  | 'OTP Email'
  | 'OTP Nomor'
  | 'Akun AI'
  | 'Akun FB'
  | 'Akun TikTok'
  | 'KPT Uploader';

export type VisualPresetType =
  | 'otp-email'
  | 'otp-nomor'
  | 'akun-fb'
  | 'akun-tiktok'
  | 'api-console'
  | 'workflow-pack';

export interface ProductVariant {
  id: string;
  label: string;
  capacityNote: string;
  normalPrice: number;
  promoPrice?: number;
  features: string[];
}

export interface VirtualProduct {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  subCategory: ProductSubCategory;
  deliveryType: string;
  platform: string;
  summary: string;
  description: string;
  imageUrl?: string;
  visualPreset?: VisualPresetType;
  promoCodeEligible?: boolean;
  highlightNote?: string;
  variants: ProductVariant[];
  specs: { label: string; value: string }[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  productName: string;
  variantLabel: string;
  category: string;
  unitPrice: number;
  normalPrice: number;
  promoEligible: boolean;
  quantity: number;
  imageUrl?: string;
  visualPreset?: VisualPresetType;
}

export type PaymentChannelId = 'qris' | 'va_bca' | 'ewallet';

export interface OrderReceipt {
  orderNumber: string;
  buyerName: string;
  buyerEmail: string;
  buyerWhatsapp: string;
  paymentMethod: string;
  paymentCode: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  createdAt: string;
  status: 'awaiting_payment' | 'payment_verified' | 'paid';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type AppView = 'storefront' | 'client-area';

export type ClientTab =
  | 'dashboard'
  | 'orders'
  | 'tracking'
  | 'wishlist'
  | 'licenses'
  | 'downloads'
  | 'billing'
  | 'support'
  | 'api-keys'
  | 'webhooks'
  | 'profile';

export interface BoundDevice {
  id: string;
  name: string;
  os: string;
  boundAt: string;
}

export interface ClientLicense {
  id: string;
  productName: string;
  planName: string;
  licenseKey: string;
  purchasedAt: string;
  expiryLabel: string;
  status: 'active' | 'revoked';
  maxDevices: number;
  devices: BoundDevice[];
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'open' | 'waiting' | 'closed';
  createdAt: string;
  lastReply: string;
  message: string;
}

export interface ClientProfile {
  fullName: string;
  email: string;
  company: string;
  twoFactorEnabled: boolean;
  loginNotifications: boolean;
}

export interface BillingDetails {
  company: string;
  npwp: string;
  address: string;
}

export interface ClientApiKey {
  id: string;
  label: string;
  prefix: string;
  createdAt: string;
  lastUsed: string;
  status: 'active' | 'revoked';
}

export interface ClientWebhook {
  id: string;
  url: string;
  events: string;
  status: 'active' | 'paused';
  lastStatus: string;
}
