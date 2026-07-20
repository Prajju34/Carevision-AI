import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCOdJ6RIitzWULTwNDf9n7TgC3X-b_dmQQ",
  authDomain: "pulseguard-ai-f872e.firebaseapp.com",
  projectId: "pulseguard-ai-f872e",
  storageBucket: "pulseguard-ai-f872e.firebasestorage.app",
  messagingSenderId: "921403906976",
  appId: "1:921403906976:web:707d7ef3a16a82dda0e2c5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;