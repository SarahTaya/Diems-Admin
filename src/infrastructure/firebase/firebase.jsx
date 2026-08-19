import { initializeApp } from "firebase/app";
import { getMessaging, isSupported } from "firebase/messaging";

export const VAPID_KEY =
  "BEbCv-Wt9ggDkABY7nj8sDaxlTtavEKBQZ-FeMFYl1JTRugeIH5UsOQuvGwfSfHB6dsLacl1_A1PLOO2kzNfJao";

const firebaseConfig = {
  apiKey: "AIzaSyD-iJC93HO0gmoBOQTwaeVZbR7rka7iAaA",
  authDomain: "diems-295cf.firebaseapp.com",
  projectId: "diems-295cf",
  storageBucket: "diems-295cf.firebasestorage.app",
  messagingSenderId: "353322891028",
  appId: "1:353322891028:web:cbd0eaa9d74cd22b82f401",
};

const firebaseApp = initializeApp(firebaseConfig);

let messagingInstance = null;

export async function getFirebaseMessaging() {
  const supported = await isSupported();

  if (!supported) {
    console.warn(
      "Firebase Messaging is not supported in this browser."
    );
    return null;
  }

  if (!messagingInstance) {
    messagingInstance = getMessaging(firebaseApp);
  }

  return messagingInstance;
}

export default firebaseApp;