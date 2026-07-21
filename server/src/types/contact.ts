export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  serviceType: ServiceType;
  message: string;
}

export type ServiceType =
  | 'Custom Embroidery'
  | 'Laser Cutting'
  | 'Bulk Orders'
  | 'Other Inquiry';

export const SERVICE_TYPES: ServiceType[] = [
  'Custom Embroidery',
  'Laser Cutting',
  'Bulk Orders',
  'Other Inquiry',
];
