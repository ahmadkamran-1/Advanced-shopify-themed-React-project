// Import Firebase auth functions
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "./firebase";

// REGISTER - Create a new user account
export const registerUser = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

// LOGIN - Sign in existing user
export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

// LOGOUT - Sign out current user
export const logoutUser = async () => {
  await signOut(auth);
};

// GET CURRENT USER - Check who's logged in
export const getCurrentUser = () => {
  return auth.currentUser;
};

// LISTEN TO AUTH CHANGES - Track login/logout in real-time
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};
