export interface UserProfile {
  phone: string;
  name: string;
  role: 'farmer' | 'buyer' | 'fpo' | 'transporter' | 'admin';
  location: string;
  details?: any;
}

export interface ProduceListing {
  id: string;
  crop: string;
  variety: string;
  grade: 'A' | 'B' | 'C';
  quantity: number;
  unit: string;
  price: number;
  farmerName: string;
  farmLocation: string;
  harvestDate: string;
  shelfLifeHours: number;
  spoilageRisk: number;
  freshness: number;
  storageCondition: string;
  availableFrom: string;
  availableUntil: string;
  description?: string;
}

export interface BuyerRequirement {
  id: string;
  buyerName: string;
  crop: string;
  quantity: number;
  unit: string;
  grade: 'A' | 'B' | 'C';
  maxPrice: number;
  deliveryLocation: string;
  deliveryDeadlineHours: number;
  minFreshness: number;
  specialReqs?: string;
  status: 'active' | 'fulfilled';
}

export interface Auction {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  grade: 'A' | 'B' | 'C';
  currentBid: number;
  bids: { bidder: string; amount: number; time: string }[];
  timeLeft: string;
  bidsCount: number;
  type: 'buyer' | 'seller';
  initiator: string;
}

export interface Pool {
  id: string;
  crop: string;
  requiredQty: number;
  currentQty: number;
  unit: string;
  saving: number;
  members: { name: string; quantity: number; status: 'pending' | 'accepted' }[];
  deadline: string;
  pickupSchedule?: string;
}

export interface Order {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  price: number;
  status: 'Created' | 'Seller Confirmed' | 'Transport Assigned' | 'Pickup Scheduled' | 'Picked Up' | 'In Transit' | 'Delivered' | 'Payment Completed' | 'Completed';
  buyerName: string;
  farmerName: string;
  date: string;
  spoilageRisk?: number;
  transitSavings?: number;
  paymentDetails?: { method: string; txId: string; amount: number };
}

export interface TransportJob {
  id: string;
  buyerName: string;
  pickups: { name: string; quantity: number; location: string; status: 'Pending' | 'Arrived' | 'Loaded' }[];
  destination: string;
  distance: number;
  duration: string;
  earnings: number;
  capacity: number;
  utilization: number;
  status: 'available' | 'assigned' | 'active' | 'delivered';
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export const INITIAL_USERS: UserProfile[] = [
  { phone: '9876543210', name: 'Ravi Kumar', role: 'farmer', location: 'Chikballapur, Karnataka', details: { farmSize: '5 acres' } },
  { phone: '8765432109', name: 'Hotel ABC (Anand)', role: 'buyer', location: 'Indiranagar, Bengaluru', details: { businessType: 'Hotel/Restaurant' } },
  { phone: '7654321098', name: 'FPO Samriddhi', role: 'fpo', location: 'Kolar, Karnataka', details: { membersCount: 142 } },
  { phone: '6543210987', name: 'Rajesh Transports', role: 'transporter', location: 'Yeswanthpur, Bengaluru', details: { vehicleType: 'Tata Ace (2.5 Ton)' } },
  { phone: '5432109876', name: 'Admin Officer', role: 'admin', location: 'Bengaluru Head Office' }
];

export const INITIAL_PRODUCE: ProduceListing[] = [
  {
    id: 'prod-1',
    crop: 'Tomatoes',
    variety: 'Vaishnavi',
    grade: 'A',
    quantity: 800,
    unit: 'kg',
    price: 32,
    farmerName: 'Ravi Kumar',
    farmLocation: 'Chikballapur (60km away)',
    harvestDate: '2026-08-30',
    shelfLifeHours: 48,
    spoilageRisk: 12,
    freshness: 91,
    storageCondition: 'Ambient Shade',
    availableFrom: '2026-08-30',
    availableUntil: '2026-09-02',
    description: 'Freshly harvested vine tomatoes. Rich red color and firm texture.'
  },
  {
    id: 'prod-2',
    crop: 'Tomatoes',
    variety: 'Hybrid',
    grade: 'A',
    quantity: 700,
    unit: 'kg',
    price: 31,
    farmerName: 'Farmer A (Suresh)',
    farmLocation: 'Sidlaghatta (75km away)',
    harvestDate: '2026-08-29',
    shelfLifeHours: 36,
    spoilageRisk: 34,
    freshness: 78,
    storageCondition: 'Ambient Shade',
    availableFrom: '2026-08-29',
    availableUntil: '2026-09-01'
  },
  {
    id: 'prod-3',
    crop: 'Tomatoes',
    variety: 'Desi',
    grade: 'B',
    quantity: 500,
    unit: 'kg',
    price: 30,
    farmerName: 'Farmer C (Gopal)',
    farmLocation: 'Kolar (86km away)',
    harvestDate: '2026-08-30',
    shelfLifeHours: 24,
    spoilageRisk: 78,
    freshness: 65,
    storageCondition: 'Ventilated Crate',
    availableFrom: '2026-08-30',
    availableUntil: '2026-08-31'
  },
  {
    id: 'prod-4',
    crop: 'Onions',
    variety: 'Nasik Red',
    grade: 'A',
    quantity: 1500,
    unit: 'kg',
    price: 45,
    farmerName: 'Farmer B (Anil)',
    farmLocation: 'Chitradurga (200km away)',
    harvestDate: '2026-08-25',
    shelfLifeHours: 240,
    spoilageRisk: 8,
    freshness: 95,
    storageCondition: 'Dry Ventilated Shed',
    availableFrom: '2026-08-26',
    availableUntil: '2026-09-10'
  }
];

export const INITIAL_REQUIREMENTS: BuyerRequirement[] = [
  {
    id: 'req-1',
    buyerName: 'Hotel ABC',
    crop: 'Tomatoes',
    quantity: 2000,
    unit: 'kg',
    grade: 'A',
    maxPrice: 35,
    deliveryLocation: 'Indiranagar, Bengaluru',
    deliveryDeadlineHours: 24,
    minFreshness: 80,
    status: 'active'
  }
];

export const INITIAL_POOLS: Pool[] = [
  {
    id: 'pool-1',
    crop: 'Tomatoes',
    requiredQty: 2000,
    currentQty: 1200,
    unit: 'kg',
    saving: 4200,
    members: [
      { name: 'Ravi Kumar', quantity: 700, status: 'accepted' },
      { name: 'Farmer A (Suresh)', quantity: 500, status: 'accepted' }
    ],
    deadline: '12 hours left',
    pickupSchedule: 'Tomorrow 06:00 AM'
  }
];

export const INITIAL_AUCTIONS: Auction[] = [
  {
    id: 'auc-1',
    crop: 'Tomatoes',
    quantity: 2000,
    unit: 'kg',
    grade: 'A',
    currentBid: 31.5,
    bids: [
      { bidder: 'Hotel ABC', amount: 31.5, time: '10 mins ago' },
      { bidder: 'Metro Wholesale', amount: 30.9, time: '20 mins ago' }
    ],
    timeLeft: '02:14:38',
    bidsCount: 5,
    type: 'buyer',
    initiator: 'Hotel ABC'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    crop: 'Tomatoes',
    quantity: 700,
    unit: 'kg',
    price: 32,
    status: 'Seller Confirmed',
    buyerName: 'Hotel ABC',
    farmerName: 'Ravi Kumar',
    date: '2026-08-30',
    spoilageRisk: 12,
    transitSavings: 1500
  }
];

export const INITIAL_JOBS: TransportJob[] = [
  {
    id: 'job-501',
    buyerName: 'Hotel ABC',
    pickups: [
      { name: 'Ravi Kumar', quantity: 700, location: 'Chikballapur', status: 'Pending' },
      { name: 'Farmer A', quantity: 800, location: 'Sidlaghatta', status: 'Pending' },
      { name: 'Farmer C', quantity: 500, location: 'Kolar', status: 'Pending' }
    ],
    destination: 'Hotel ABC, Indiranagar',
    distance: 86,
    duration: '2.5 Hours',
    earnings: 4800,
    capacity: 2500,
    utilization: 80,
    status: 'available'
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif-1',
    title: 'New Pool Request',
    message: 'Farmer A wants to join your tomato pool.',
    time: '5 mins ago',
    read: false
  },
  {
    id: 'notif-2',
    title: 'New Buyer Requirement',
    message: 'Hotel ABC needs 2,000 kg Tomatoes nearby.',
    time: '1 hour ago',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Auction Update',
    message: 'Your bid of ₹31.50/kg has been registered.',
    time: '2 hours ago',
    read: true
  }
];
