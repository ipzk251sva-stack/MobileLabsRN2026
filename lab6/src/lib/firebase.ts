import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0QMdlTBJDhRvq8G4Bs1MEB-B40K70GkU",
  authDomain: "lab6-6dc3b.firebaseapp.com",
  projectId: "lab6-6dc3b",
  storageBucket: "lab6-6dc3b.firebasestorage.app",
  messagingSenderId: "422384267333",
  appId: "1:422384267333:web:bfcd14b0b48575c268332c",
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

function createAuth() {
  try {
    return initializeAuth(firebaseApp, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch (error) {
    if ((error as { code?: string }).code === "auth/already-initialized") return getAuth(firebaseApp);
    throw error;
  }
}

export const auth = createAuth();
export const db = getFirestore(firebaseApp);
