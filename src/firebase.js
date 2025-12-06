import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage'; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDm-MjW852mG1wy8Cgm6gGjLeTmTynUHW4",
  authDomain: "josephs-associate.firebaseapp.com",
  projectId: "josephs-associate",
  storageBucket: "josephs-associate.firebasestorage.app",
  messagingSenderId: "412098325300",
  appId: "1:412098325300:web:1b9acf6b0b5aaa9c109361"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);