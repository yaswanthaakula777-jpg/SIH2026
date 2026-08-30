import { create } from 'zustand';
import {
  marketplaceService,
  requirementService,
  poolService,
  auctionService,
  orderService,
  transportService,
  paymentService,
  notificationService,
  matchingService,
  RecommendationPlan,
} from '../services';
import {
  ProduceListing,
  BuyerRequirement,
  Pool,
  Auction,
  Order,
  TransportJob,
  SystemNotification,
} from '../services/mockData';

interface DataState {
  produce: ProduceListing[];
  requirements: BuyerRequirement[];
  pools: Pool[];
  auctions: Auction[];
  orders: Order[];
  jobs: TransportJob[];
  notifications: SystemNotification[];
  recommendations: RecommendationPlan[];
  loading: boolean;
  error: string | null;

  fetchProduce: () => Promise<void>;
  fetchRequirements: () => Promise<void>;
  fetchPools: () => Promise<void>;
  fetchAuctions: () => Promise<void>;
  fetchOrders: () => Promise<void>;
  fetchJobs: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchRecommendations: (reqId: string) => Promise<void>;

  addProduceItem: (item: any) => Promise<void>;
  addRequirement: (req: any) => Promise<void>;
  joinPool: (poolId: string, farmerName: string, quantity: number) => Promise<void>;
  placeBid: (auctionId: string, bidder: string, amount: number) => Promise<void>;
  createOrderFromPlan: (plan: RecommendationPlan, buyerName: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: string) => Promise<void>;
  acceptJob: (jobId: string) => Promise<void>;
  updateCheckpoint: (jobId: string, stopIdx: number, status: any) => Promise<void>;
  processPayment: (orderId: string, method: string, amount: number) => Promise<void>;
  markNotificationRead: (notifId: string) => Promise<void>;
}

export const useDataStore = create<DataState>((set, get) => ({
  produce: [],
  requirements: [],
  pools: [],
  auctions: [],
  orders: [],
  jobs: [],
  notifications: [],
  recommendations: [],
  loading: false,
  error: null,

  fetchProduce: async () => {
    try {
      set({ loading: true, error: null });
      const data = await marketplaceService.getProduce();
      set({ produce: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  fetchRequirements: async () => {
    try {
      set({ loading: true, error: null });
      const data = await requirementService.getRequirements();
      set({ requirements: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  fetchPools: async () => {
    try {
      set({ loading: true, error: null });
      const data = await poolService.getPools();
      set({ pools: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  fetchAuctions: async () => {
    try {
      set({ loading: true, error: null });
      const data = await auctionService.getAuctions();
      set({ auctions: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  fetchOrders: async () => {
    try {
      set({ loading: true, error: null });
      const data = await orderService.getOrders();
      set({ orders: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  fetchJobs: async () => {
    try {
      set({ loading: true, error: null });
      const data = await transportService.getAvailableJobs();
      set({ jobs: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  fetchNotifications: async () => {
    try {
      const data = await notificationService.getNotifications();
      set({ notifications: data });
    } catch (e) {}
  },

  fetchRecommendations: async (reqId) => {
    try {
      set({ loading: true, error: null });
      const data = await matchingService.getRecommendations(reqId);
      set({ recommendations: data, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  addProduceItem: async (item) => {
    try {
      set({ loading: true });
      await marketplaceService.addProduce(item);
      const updated = await marketplaceService.getProduce();
      set({ produce: updated, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
      throw e;
    }
  },

  addRequirement: async (req) => {
    try {
      set({ loading: true });
      await requirementService.createRequirement(req);
      const updated = await requirementService.getRequirements();
      set({ requirements: updated, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
      throw e;
    }
  },

  joinPool: async (poolId, farmerName, quantity) => {
    try {
      set({ loading: true });
      await poolService.joinPool(poolId, farmerName, quantity);
      const updated = await poolService.getPools();
      set({ pools: updated, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  placeBid: async (auctionId, bidder, amount) => {
    try {
      set({ loading: true });
      await auctionService.placeBid(auctionId, bidder, amount);
      const updated = await auctionService.getAuctions();
      set({ auctions: updated, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
      throw e;
    }
  },

  createOrderFromPlan: async (plan, buyerName) => {
    try {
      set({ loading: true });
      await orderService.createOrderFromPlan(plan, buyerName);
      const ords = await orderService.getOrders();
      const jbs = await transportService.getAvailableJobs();
      set({ orders: ords, jobs: jbs, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  updateOrderStatus: async (orderId, status) => {
    try {
      set({ loading: true });
      await orderService.updateOrderStatus(orderId, status);
      const ords = await orderService.getOrders();
      set({ orders: ords, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  acceptJob: async (jobId) => {
    try {
      set({ loading: true });
      await transportService.acceptJob(jobId);
      const jbs = await transportService.getAvailableJobs();
      const ords = await orderService.getOrders();
      set({ jobs: jbs, orders: ords, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  updateCheckpoint: async (jobId, stopIdx, status) => {
    try {
      set({ loading: true });
      await transportService.updateCheckpoint(jobId, stopIdx, status);
      const jbs = await transportService.getAvailableJobs();
      const ords = await orderService.getOrders();
      set({ jobs: jbs, orders: ords, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  processPayment: async (orderId, method, amount) => {
    try {
      set({ loading: true });
      await paymentService.processPayment(orderId, method, amount);
      const ords = await orderService.getOrders();
      set({ orders: ords, loading: false });
    } catch (e: any) {
      set({ error: e.message, loading: false });
    }
  },

  markNotificationRead: async (notifId) => {
    try {
      await notificationService.markAsRead(notifId);
      const notifs = await notificationService.getNotifications();
      set({ notifications: notifs });
    } catch (e) {}
  },
}));
