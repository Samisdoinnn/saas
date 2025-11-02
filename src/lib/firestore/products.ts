import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  QueryConstraint,
  DocumentSnapshot,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Product, ProductFilters } from '@/types';

export const getProducts = async (
  filters?: ProductFilters,
  pageSize: number = 20,
  lastDoc?: DocumentSnapshot
): Promise<{ products: Product[]; lastDoc: DocumentSnapshot | null }> => {
  if (!db) throw new Error('Firestore not initialized');

  const productsRef = collection(db, 'products');
  const constraints: QueryConstraint[] = [];

  // Apply filters
  if (filters?.category) {
    constraints.push(where('category', '==', filters.category));
  }

  if (filters?.priceRange) {
    constraints.push(where('price', '>=', filters.priceRange[0]));
    constraints.push(where('price', '<=', filters.priceRange[1]));
  }

  // Apply sorting
  if (filters?.sortBy === 'price-low') {
    constraints.push(orderBy('price', 'asc'));
  } else if (filters?.sortBy === 'price-high') {
    constraints.push(orderBy('price', 'desc'));
  } else if (filters?.sortBy === 'newest') {
    constraints.push(orderBy('createdAt', 'desc'));
  } else {
    constraints.push(orderBy('featured', 'desc'));
    constraints.push(orderBy('createdAt', 'desc'));
  }

  constraints.push(limit(pageSize));

  if (lastDoc) {
    constraints.push(startAfter(lastDoc));
  }

  const q = query(productsRef, ...constraints);
  const snapshot = await getDocs(q);

  const products = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Product));

  const lastVisible = snapshot.docs[snapshot.docs.length - 1] || null;

  return { products, lastDoc: lastVisible };
};

export const getProductById = async (productId: string): Promise<Product | null> => {
  if (!db) throw new Error('Firestore not initialized');

  const productRef = doc(db, 'products', productId);
  const productSnap = await getDoc(productRef);

  if (!productSnap.exists()) return null;

  return {
    id: productSnap.id,
    ...productSnap.data(),
  } as Product;
};

export const searchProducts = async (searchTerm: string): Promise<Product[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const productsRef = collection(db, 'products');
  const snapshot = await getDocs(productsRef);

  const products = snapshot.docs
    .map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Product))
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

  return products;
};

export const createProduct = async (product: Omit<Product, 'id'>): Promise<string> => {
  if (!db) throw new Error('Firestore not initialized');

  const productsRef = collection(db, 'products');
  const newProductRef = doc(productsRef);
  
  await setDoc(newProductRef, {
    ...product,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return newProductRef.id;
};

export const updateProduct = async (productId: string, updates: Partial<Product>): Promise<void> => {
  if (!db) throw new Error('Firestore not initialized');

  const productRef = doc(db, 'products', productId);
  await updateDoc(productRef, {
    ...updates,
    updatedAt: new Date(),
  });
};

export const deleteProduct = async (productId: string): Promise<void> => {
  if (!db) throw new Error('Firestore not initialized');

  const productRef = doc(db, 'products', productId);
  await deleteDoc(productRef);
};

export const getFeaturedProducts = async (count: number = 8): Promise<Product[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const productsRef = collection(db, 'products');
  const q = query(
    productsRef,
    where('featured', '==', true),
    orderBy('createdAt', 'desc'),
    limit(count)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Product));
};

export const getProductsByCategory = async (category: string, count: number = 20): Promise<Product[]> => {
  if (!db) throw new Error('Firestore not initialized');

  const productsRef = collection(db, 'products');
  const q = query(
    productsRef,
    where('category', '==', category),
    orderBy('createdAt', 'desc'),
    limit(count)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as Product));
};
