const firebaseConfig = {
  apiKey: "AIzaSyDdWxlGW5VpSVP2sUcJygRdKOjqkLqJG8I",
  authDomain: "nook-3bd2b.firebaseapp.com",
  projectId: "nook-3bd2b",
  storageBucket: "nook-3bd2b.firebasestorage.app",
  messagingSenderId: "569820568040",
  appId: "1:569820568040:web:840d7872e60fda9861ac5d",
  measurementId: "G-7L54S3S0X3"
};

firebase.initializeApp(firebaseConfig);
window.db = firebase.firestore();


console.log("firebase loaded")