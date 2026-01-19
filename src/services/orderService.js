import { collection, addDoc, getDocs, query, where, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

// Save order to Firestore
export const saveOrder = async (userId, orderData) => {
  try {
    const ordersRef = collection(db, "orders");
    const order = {
      userId,
      ...orderData,
      createdAt: serverTimestamp(),
      status: 'pending'
    };
    const docRef = await addDoc(ordersRef, order);
    return { id: docRef.id, ...order };
  } catch (error) {
    console.error("Error saving order:", error);
    throw error;
  }
};

// Get user's orders
export const getUserOrders = async (userId) => {
  try {
    const ordersRef = collection(db, "orders");
    const q = query(ordersRef, where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return orders;
  } catch (error) {
    console.error("Error getting orders:", error);
    throw error;
  }
};

// Save user profile data
export const saveUserProfile = async (userId, profileData) => {
  try {
    const usersRef = collection(db, "users");
    const profile = {
      userId,
      ...profileData,
      updatedAt: serverTimestamp()
    };
    const docRef = await addDoc(usersRef, profile);
    return { id: docRef.id, ...profile };
  } catch (error) {
    console.error("Error saving user profile:", error);
    throw error;
  }
};
