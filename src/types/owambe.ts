export type StepId = 1 | 2 | 3 | 4 | 5;

export type ScheduleId = 'reception' | 'trad';

export type DeliveryMode = 'relay' | 'pickup';

export type GiftMode = 'cash' | 'chowstore';

export interface AsoEbiOption {
  id: string;
  code: string;
  swatchVariant: 'emerald' | 'gold' | 'neutral';
  title: string;
  fabricName: string;
  price: number;
  description: string;
}

export interface RegistryItem {
  id: string;
  title: string;
  itemName: string;
  category: string;
  price: number;
}

export interface LagosZone {
  name: string;
  fee: number;
}

export interface OwambeState {
  currentStep: StepId;
  scheduleId: ScheduleId;
  guestName: string;
  guestPhone: string;
  attending: boolean;
  meal: string;
  fabricId: string;
  deliveryMode: DeliveryMode;
  lagosZone: string;
  deliveryAddress: string;
  giftMode: GiftMode;
  cashAmount: number;
  blessingNote: string;
  coverFee: boolean;
  registryItemId: string | null;
}
