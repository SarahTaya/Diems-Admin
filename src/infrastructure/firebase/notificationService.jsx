import { getToken, onMessage } from "firebase/messaging";
import {
  getFirebaseMessaging,
  VAPID_KEY,
} from "./firebase";

async function getActiveServiceWorkerRegistration() {
  const registration = await navigator.serviceWorker.register(
    "/firebase-messaging-sw.js"
  );

  await navigator.serviceWorker.ready;

  if (registration.active) {
    return registration;
  }

  return new Promise((resolve, reject) => {
    const serviceWorker =
      registration.installing || registration.waiting;

    if (!serviceWorker) {
      reject(new Error("Service Worker did not become active."));
      return;
    }

    serviceWorker.addEventListener("statechange", () => {
      if (serviceWorker.state === "activated") {
        resolve(registration);
      }
    });
  });
}

export async function requestNotificationToken() {
  try {
    if (!("Notification" in window)) {
      console.error("Notifications are not supported.");
      return null;
    }

    if (!("serviceWorker" in navigator)) {
      console.error("Service Workers are not supported.");
      return null;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      console.warn("Notification permission was not granted.");
      return null;
    }

    const messaging = await getFirebaseMessaging();

    if (!messaging) {
      return null;
    }

    const serviceWorkerRegistration =
      await getActiveServiceWorkerRegistration();

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration,
    });

    console.log("FCM Token:", token);

    return token || null;
  } catch (error) {
    console.error("Failed to get FCM token:", error);
    console.error("Error code:", error?.code);
    console.error("Error message:", error?.message);

    return null;
  }
}

export async function subscribeToForegroundNotifications(callback) {
  const messaging = await getFirebaseMessaging();
  if (!messaging) return () => {};

  return onMessage(messaging, (payload) => {
    console.log("Foreground notification received:", payload);
    callback(payload);
  });
}
