import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Order, OrderStatus, OrderStatusUpdate } from '@/types';

export const createOrder = async (order: Omit<Order, 'id' | 'orderNumber'>): Promise<string> => {
  if (!db) throw new Error('Firestore not initialized');

  const ordersRef = collection(db, 'orders');
  const newOrderRef = doc(ordersRef);
  
  // Generate order number
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  const newOrder: Order = {
    ...order,
    id: newOrderRef.id,
    orderNumber,
    createdAt: new Date(),
    updatedAt: new Date(),
    statusHistory: [
      {
        status: order.status,
        timestamp: new Date(),
        note: 'Order created',
      },
    ],
  };

  await setDoc(newOrderRef, newOrder);
  return newOrderRef.id;
};

export const getOrderById = async (orderId: string): Promise<Order | null> => {
  if (!db) throw new Error('Firestore not initialized');

  const orderRef = doc(db, 'orders', orderId);
  const orderSnap = await getDoc(orderRef);

  if (!orderSnap.exists()) return null;

  return {
    id: orderSnap.id,
    ...orderSnap.data(),
  } as Order;
};

export const getOrdersByUser = async (userId: string): Promise<Order[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const ordersRef = collection(db, 'orders');
  const q = query(
    ordersRef,
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Order));
};

export const getAllOrders = async (limitCount: number = 100): Promise<Order[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const ordersRef = collection(db, 'orders');
  const q = query(
    ordersRef,
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Order));
};

export const getOrdersByStatus = async (status: OrderStatus): Promise<Order[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const ordersRef = collection(db, 'orders');
  const q = query(
    ordersRef,
    where('status', '==', status),
    orderBy('createdAt', 'desc')
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Order));
};

export const updateOrderStatus = async (
  orderId: string,
  status: OrderStatus,
  note?: string
): Promise<void> => {
  if (!db) throw new Error('Firestore not initialized');

  const orderRef = doc(db, 'orders', orderId);
  const orderSnap = await getDoc(orderRef);

  if (!orderSnap.exists()) throw new Error('Order not found');

  const order = orderSnap.data() as Order;
  const statusUpdate: OrderStatusUpdate = {
    status,
    timestamp: new Date(),
    note,
  };

  await updateDoc(orderRef, {
    status,
    statusHistory: [...order.statusHistory, statusUpdate],
    updatedAt: new Date(),
  });
};

export const updateTrackingNumber = async (orderId: string, trackingNumber: string): Promise<void> => {
  if (!db) throw new Error('Firestore not initialized');

  const orderRef = doc(db, 'orders', orderId);
  await updateDoc(orderRef, {
    trackingNumber,
    updatedAt: new Date(),
  });
};

export const getRecentOrders = async (count: number = 10): Promise<Order[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const ordersRef = collection(db, 'orders');
  const q = query(
    ordersRef,
    orderBy('createdAt', 'desc'),
    limit(count)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Order));
};
