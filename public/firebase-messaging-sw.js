importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyD-iJC93HO0gmoBOQTwaeVZbR7rka7iAaA",
  authDomain: "diems-295cf.firebaseapp.com",
  projectId: "diems-295cf",
  storageBucket: "diems-295cf.firebasestorage.app",
  messagingSenderId: "353322891028",
  appId: "1:353322891028:web:cbd0eaa9d74cd22b82f401",
});

// const messaging = 

firebase.messaging();

// messaging.onBackgroundMessage((payload) => {
//   console.log("Background message received:", payload);

//   const title =
//     payload.notification?.title ||
//     payload.data?.title ||
//     "إشعار جديد";

//   const options = {
//     body:
//       payload.notification?.body ||
//       payload.data?.body ||
//       "لديك إشعار جديد",
//   };

//   self.registration.showNotification(title, options);
// });