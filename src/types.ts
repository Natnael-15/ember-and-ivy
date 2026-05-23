export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'prelude' | 'main' | 'dessert';
  labels?: string[]; // e.g., 'VG', 'GF', 'DF'
  imageUrl?: string;
}

export interface TastingCourse {
  id: string;
  act: string;
  title: string;
  description: string;
  badge?: string;
  labels?: string[];
  imageUrl?: string;
}

export interface WinePairing {
  name: string;
  price: number;
  description: string;
  notes: string[];
}

export interface GalleryPhoto {
  id: string;
  url: string;
  category: 'space' | 'craft' | 'plates';
  title: string;
  description: string;
  aspect?: 'wide' | 'tall' | 'square';
}

export interface Reservation {
  partySize: number;
  date: string;
  time: string;
  occasion: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  referenceCode?: string;
  tableType?: 'dining-room' | 'hearth-counter' | 'outdoor-terrace';
}

export interface PrivateDiningInquiry {
  name: string;
  email: string;
  phone: string;
  guests: number;
  preferredDate: string;
  timeOfDay: 'lunch' | 'dinner';
  occasion: string;
  notes: string;
  submitted: boolean;
}
