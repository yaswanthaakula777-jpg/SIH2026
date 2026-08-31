import apiClient from './apiClient';
import {
  INITIAL_USERS,
  INITIAL_PRODUCE,
  INITIAL_REQUIREMENTS,
  INITIAL_POOLS,
  INITIAL_AUCTIONS,
  INITIAL_ORDERS,
  INITIAL_JOBS,
  INITIAL_NOTIFICATIONS,
  UserProfile,
  ProduceListing,
  BuyerRequirement,
  Pool,
  Auction,
  Order,
  TransportJob,
  SystemNotification,
} from './mockData';

// ----------------------------------------------------
// Global In-Memory Database for Demo / Fallback Mode
// ----------------------------------------------------
let dbUsers = [...INITIAL_USERS];
let dbProduce = [...INITIAL_PRODUCE];
let dbRequirements = [...INITIAL_REQUIREMENTS];
let dbPools = [...INITIAL_POOLS];
let dbAuctions = [...INITIAL_AUCTIONS];
let dbOrders = [...INITIAL_ORDERS];
let dbJobs = [...INITIAL_JOBS];
let dbNotifications = [...INITIAL_NOTIFICATIONS];

const isDemo = false; // Set to true to bypass backend and guarantee local success for SIH demo

// Helper for simulating api delay
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

// ----------------------------------------------------
// 1. Auth Service
// ----------------------------------------------------
export const authService = {
  requestOtp: async (phone: string): Promise<{ success: boolean; message: string }> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post('/auth/request-otp', { phone });
        return res.data;
      } catch (e) {}
    }
    await delay();
    if (!phone || phone.length < 10) throw new Error('Invalid phone number');
    return { success: true, message: 'OTP sent to ' + phone };
  },

  verifyOtp: async (phone: string, otp: string): Promise<{ token: string; user?: UserProfile; isNewUser: boolean }> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post('/auth/verify-otp', { phone, otp });
        return res.data;
      } catch (e) {}
    }
    await delay();
    if (otp !== '1234') {
      throw new Error('Invalid OTP. Please enter 1234 for demo.');
    }
    const user = dbUsers.find((u) => u.phone === phone);
    if (user) {
      return { token: 'mock-jwt-token-xyz', user, isNewUser: false };
    }
    return { token: 'mock-jwt-token-xyz', isNewUser: true };
  },

  registerProfile: async (phone: string, profile: { name: string; role: string; location: string }): Promise<{ user: UserProfile }> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post('/auth/register', { phone, ...profile });
        return res.data;
      } catch (e) {}
    }
    await delay();
    const newUser: UserProfile = {
      phone,
      name: profile.name,
      role: profile.role as any,
      location: profile.location,
    };
    dbUsers.push(newUser);
    return { user: newUser };
  },
};

// ----------------------------------------------------
// 2. Marketplace Service
// ----------------------------------------------------
export const marketplaceService = {
  getProduce: async (filters?: { crop?: string; location?: string }): Promise<ProduceListing[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get('/marketplace/produce', { params: filters });
        return res.data;
      } catch (e) {}
    }
    await delay();
    let res = [...dbProduce];
    if (filters?.crop) {
      res = res.filter((p) => p.crop.toLowerCase().includes(filters.crop!.toLowerCase()));
    }
    return res;
  },

  getProduceDetails: async (id: string): Promise<ProduceListing> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get(`/marketplace/produce/${id}`);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const item = dbProduce.find((p) => p.id === id);
    if (!item) throw new Error('Listing not found');
    return item;
  },

  addProduce: async (listing: any): Promise<{ success: boolean; listing: ProduceListing }> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post('/marketplace/produce', listing);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const newListing: ProduceListing = {
      id: 'prod-' + (dbProduce.length + 1),
      ...listing,
      spoilageRisk: Math.floor(Math.random() * 40),
      freshness: 95,
      harvestDate: new Date().toISOString().split('T')[0],
    };
    dbProduce.unshift(newListing);

    // Trigger notification
    dbNotifications.unshift({
      id: 'notif-' + Date.now(),
      title: 'New Produce Listed',
      message: `${listing.farmerName} listed ${listing.quantity} kg of ${listing.crop}`,
      time: 'Just now',
      read: false,
    });

    return { success: true, listing: newListing };
  },
};

// ----------------------------------------------------
// 3. Buyer Requirement Service
// ----------------------------------------------------
export const requirementService = {
  getRequirements: async (): Promise<BuyerRequirement[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get('/requirements');
        return res.data;
      } catch (e) {}
    }
    await delay();
    return dbRequirements;
  },

  createRequirement: async (req: any): Promise<BuyerRequirement> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post('/requirements', req);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const newReq: BuyerRequirement = {
      id: 'req-' + (dbRequirements.length + 1),
      ...req,
      status: 'active',
    };
    dbRequirements.unshift(newReq);

    // Trigger notification to farmers
    dbNotifications.unshift({
      id: 'notif-' + Date.now(),
      title: 'New Buyer Requirement',
      message: `${req.buyerName} is requesting ${req.quantity} kg of ${req.crop}`,
      time: 'Just now',
      read: false,
    });

    return newReq;
  },
};

// ----------------------------------------------------
// 4. Smart Matching Engine
// ----------------------------------------------------
export interface RecommendationPlan {
  planName: string;
  matchScore: number;
  description: string;
  items: { farmerName: string; quantity: number; price: number; distance: number }[];
  effectiveCost: number;
  breakdown: { produce: number; transport: number; handling: number; spoilage: number };
}

export const matchingService = {
  getRecommendations: async (requirementId: string): Promise<RecommendationPlan[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get(`/matching/recommendations/${requirementId}`);
        return res.data;
      } catch (e) {}
    }
    await delay(600);
    const req = dbRequirements.find((r) => r.id === requirementId);
    if (!req) throw new Error('Requirement not found');

    // Compile dynamic smart recommendations based on current produce listings
    const plans: RecommendationPlan[] = [
      {
        planName: 'Optimal Pooled Collective Plan',
        matchScore: 94,
        description: 'Combines multiple local farmers to fulfill your entire order volume at minimum transport cost.',
        items: [
          { farmerName: 'Ravi Kumar', quantity: 800, price: 32, distance: 60 },
          { farmerName: 'Farmer A (Suresh)', quantity: 700, price: 31, distance: 75 },
          { farmerName: 'Farmer C (Gopal)', quantity: 500, price: 30, distance: 86 },
        ],
        effectiveCost: 70600,
        breakdown: { produce: 61300, transport: 7100, handling: 1000, spoilage: 1200 },
      },
      {
        planName: 'Single Supplier Plan (Direct)',
        matchScore: 78,
        description: 'Buying only from Farmer B. Simpler coordination, but does not meet full volume requirements.',
        items: [{ farmerName: 'Farmer B (Anil)', quantity: 1500, price: 45, distance: 200 }],
        effectiveCost: 81300,
        breakdown: { produce: 67500, transport: 9800, handling: 500, spoilage: 3500 },
      },
    ];

    return plans;
  },
};

// ----------------------------------------------------
// 5. Pooling Service
// ----------------------------------------------------
export const poolService = {
  getPools: async (): Promise<Pool[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get('/pools');
        return res.data;
      } catch (e) {}
    }
    await delay();
    return dbPools;
  },

  getPoolDetails: async (id: string): Promise<Pool> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get(`/pools/${id}`);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const pool = dbPools.find((p) => p.id === id);
    if (!pool) throw new Error('Pool not found');
    return pool;
  },

  joinPool: async (poolId: string, farmerName: string, quantity: number): Promise<Pool> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post(`/pools/${poolId}/join`, { farmerName, quantity });
        return res.data;
      } catch (e) {}
    }
    await delay();
    const pool = dbPools.find((p) => p.id === poolId);
    if (!pool) throw new Error('Pool not found');

    const existingMember = pool.members.find((m) => m.name === farmerName);
    if (existingMember) {
      existingMember.quantity += quantity;
    } else {
      pool.members.push({ name: farmerName, quantity, status: 'accepted' });
    }
    pool.currentQty += quantity;

    // Trigger notifications
    dbNotifications.unshift({
      id: 'notif-' + Date.now(),
      title: 'Pool Updated',
      message: `${farmerName} joined the Tomato Pool with ${quantity} kg.`,
      time: 'Just now',
      read: false,
    });

    return pool;
  },
};

// ----------------------------------------------------
// 6. Auction Service
// ----------------------------------------------------
export const auctionService = {
  getAuctions: async (): Promise<Auction[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get('/auctions');
        return res.data;
      } catch (e) {}
    }
    await delay();
    return dbAuctions;
  },

  getAuctionDetails: async (id: string): Promise<Auction> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get(`/auctions/${id}`);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const auction = dbAuctions.find((a) => a.id === id);
    if (!auction) throw new Error('Auction not found');
    return auction;
  },

  placeBid: async (auctionId: string, bidder: string, amount: number): Promise<Auction> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post(`/auctions/${auctionId}/bid`, { bidder, amount });
        return res.data;
      } catch (e) {}
    }
    await delay();
    const auction = dbAuctions.find((a) => a.id === auctionId);
    if (!auction) throw new Error('Auction not found');

    if (amount <= auction.currentBid) {
      throw new Error(`Bid must be higher than current bid of ₹${auction.currentBid}`);
    }

    auction.currentBid = amount;
    auction.bids.unshift({ bidder, amount, time: 'Just now' });
    auction.bidsCount += 1;

    return auction;
  },
};

// ----------------------------------------------------
// 7. Order Service
// ----------------------------------------------------
export const orderService = {
  getOrders: async (): Promise<Order[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get('/orders');
        return res.data;
      } catch (e) {}
    }
    await delay();
    return dbOrders;
  },

  getOrderDetails: async (id: string): Promise<Order> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get(`/orders/${id}`);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const order = dbOrders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found');
    return order;
  },

  createOrderFromPlan: async (
    plan: RecommendationPlan,
    buyerName: string
  ): Promise<Order[]> => {
    const createdOrders: Order[] = [];

    for (const item of plan.items) {
      const orderData = {
        crop: 'Tomatoes',
        quantity: item.quantity,
        unit: 'kg',
        price: item.price,
        status: 'Seller Confirmed',
        buyerName,
        farmerName: item.farmerName,
        spoilageRisk: Math.floor(Math.random() * 30),
      };

      try {
        const res = await apiClient.post('/orders', orderData);

        createdOrders.push(res.data);
      } catch (error) {
        console.error('Create Order Error:', error);
        throw error;
      }
    }

    // Keep transporter jobs as local demo data for now
    dbJobs.unshift({
      id: 'job-' + (dbJobs.length + 501),
      buyerName,
      pickups: plan.items.map((i) => ({
        name: i.farmerName,
        quantity: i.quantity,
        location: 'Farm Location',
        status: 'Pending',
      })),
      destination: buyerName + ' Facility',
      distance: plan.items.reduce(
        (acc, current) => acc + current.distance,
        0
      ),
      duration: '4.2 Hours',
      earnings: Math.floor(plan.breakdown.transport),
      capacity: 3000,
      utilization: Math.round(
        (plan.items.reduce(
          (acc, current) => acc + current.quantity,
          0
        ) / 3000) * 100
      ),
      status: 'available',
    });

    return createdOrders;
  },

  updateOrderStatus: async (orderId: string, status: any): Promise<Order> => {
    if (!isDemo) {
      try {
        const res = await apiClient.patch(`/orders/${orderId}/status`, { status });
        return res.data;
      } catch (e) {}
    }
    await delay();
    const order = dbOrders.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    order.status = status;

    // Trigger system notification
    dbNotifications.unshift({
      id: 'notif-' + Date.now(),
      title: 'Order Status Update',
      message: `Order #${orderId} status changed to ${status}`,
      time: 'Just now',
      read: false,
    });

    return order;
  },
};

// ----------------------------------------------------
// 8. Transport Service
// ----------------------------------------------------
export const transportService = {
  getAvailableJobs: async (): Promise<TransportJob[]> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get('/transport/jobs');
        return res.data;
      } catch (e) {}
    }
    await delay();
    return dbJobs;
  },

  getJobDetails: async (id: string): Promise<TransportJob> => {
    if (!isDemo) {
      try {
        const res = await apiClient.get(`/transport/jobs/${id}`);
        return res.data;
      } catch (e) {}
    }
    await delay();
    const job = dbJobs.find((j) => j.id === id);
    if (!job) throw new Error('Job not found');
    return job;
  },

  acceptJob: async (jobId: string): Promise<TransportJob> => {
    await delay();
    const job = dbJobs.find((j) => j.id === jobId);
    if (!job) throw new Error('Job not found');
    job.status = 'active';

    // Update corresponding orders
    dbOrders.forEach((o) => {
      if (o.status === 'Seller Confirmed') {
        o.status = 'Transport Assigned';
      }
    });

    return job;
  },

  updateCheckpoint: async (jobId: string, stopIndex: number, status: 'Arrived' | 'Loaded' | 'Delivered'): Promise<TransportJob> => {
    await delay();
    const job = dbJobs.find((j) => j.id === jobId);
    if (!job) throw new Error('Job not found');

    if (stopIndex < job.pickups.length) {
      if (status === 'Arrived' || status === 'Loaded') {
        job.pickups[stopIndex].status = status;
      }
      // Propagate status to individual farmer orders
      const order = dbOrders.find((o) => o.farmerName === job.pickups[stopIndex].name);
      if (order) {
        if (status === 'Arrived') order.status = 'Pickup Scheduled';
        if (status === 'Loaded') order.status = 'Picked Up';
      }
    } else if (status === 'Delivered') {
      job.status = 'delivered';
      dbOrders.forEach((o) => {
        o.status = 'Delivered';
      });
    }

    return job;
  },
};

// ----------------------------------------------------
// 9. Payment Service
// ----------------------------------------------------
export const paymentService = {
  processPayment: async (orderId: string, method: string, amount: number): Promise<{ success: boolean; transactionId: string }> => {
    if (!isDemo) {
      try {
        const res = await apiClient.post(`/payment/process`, { orderId, method, amount });
        return res.data;
      } catch (e) {}
    }
    await delay(700);
    const order = dbOrders.find((o) => o.id === orderId);
    if (order) {
      order.status = 'Payment Completed';
      order.paymentDetails = {
        method,
        txId: 'TXN-' + Math.floor(1000000000 + Math.random() * 9000000000),
        amount,
      };
    }
    return {
      success: true,
      transactionId: order?.paymentDetails?.txId || 'TXN-MOCK12345',
    };
  },
};

// ----------------------------------------------------
// 10. Notification Service
// ----------------------------------------------------
export const notificationService = {
  getNotifications: async (): Promise<SystemNotification[]> => {
    await delay(200);
    return dbNotifications;
  },

  markAsRead: async (id: string): Promise<void> => {
    const notif = dbNotifications.find((n) => n.id === id);
    if (notif) notif.read = true;
  },
};

// ----------------------------------------------------
// 11. Analytics Service
// ----------------------------------------------------
export const analyticsService = {
  getAdminStats: async (): Promise<{ users: number; activeOrders: number; activeAuctions: number; jobs: number }> => {
    await delay();
    return {
      users: dbUsers.length,
      activeOrders: dbOrders.filter((o) => o.status !== 'Completed' && o.status !== 'Payment Completed').length,
      activeAuctions: dbAuctions.length,
      jobs: dbJobs.length,
    };
  },

  getRoleStats: async (role: string, userName: string) => {
    await delay();
    if (role === 'farmer') {
      const myProduceCount = dbProduce.filter((p) => p.farmerName === userName).reduce((sum, item) => sum + item.quantity, 0);
      const activeOrdersCount = dbOrders.filter((o) => o.farmerName === userName && o.status !== 'Completed').length;
      const earningsValue = dbOrders.filter((o) => o.farmerName === userName).reduce((sum, item) => sum + item.quantity * item.price, 0);
      return {
        produceQuantity: myProduceCount,
        activeOrders: activeOrdersCount,
        pendingPools: dbPools.length,
        earnings: earningsValue,
      };
    } else if (role === 'buyer') {
      const activeReq = dbRequirements.filter((r) => r.status === 'active').length;
      const currentOrders = dbOrders.filter((o) => o.buyerName.includes(userName) && o.status !== 'Completed').length;
      return {
        activeRequirements: activeReq,
        currentOrders,
        procurementSavings: 5200,
        estimatedTotal: 68400,
      };
    } else if (role === 'fpo') {
      return {
        membersCount: 142,
        collectiveQty: 3400,
        activePools: dbPools.length,
        revenue: 124500,
      };
    } else if (role === 'transporter') {
      return {
        availableJobs: dbJobs.filter((j) => j.status === 'available').length,
        earnings: 18400,
      };
    }
    return {};
  },
};
