import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

export async function createOrder(userId, items, total) {
  const orderData = {
    userId,
    items: items.map(({ id, name, price, quantity, image, description }) => ({
      id,
      name,
      price,
      quantity,
      image: image || null,
      description: description || null,
    })),
    total: Math.round(total * 100) / 100,
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'orders'), orderData);
  return {
    orderId: docRef.id,
    ...orderData,
    createdAt: new Date().toISOString(),
  };
}
