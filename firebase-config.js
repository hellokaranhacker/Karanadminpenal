// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCEdf1yVaoJcA0fSzquHEpQiH91pEnOdC0",
  authDomain: "karan-vip.firebaseapp.com",
  databaseURL: "https://karan-vip-default-rtdb.firebaseio.com",
  projectId: "karan-vip",
  storageBucket: "karan-vip.firebasestorage.app",
  messagingSenderId: "221468875363",
  appId: "1:221468875363:web:7fa17f372124617faaf656",
  measurementId: "G-SJJLB1F2GW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };