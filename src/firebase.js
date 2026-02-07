import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAIZBGxdRED3kFB3dZIg-Iz__zc9SENJw",
    authDomain: "student-task-manager-b6705.firebaseapp.com",
    projectId: "student-task-manager-b6705",
    storageBucket: "student-task-manager-b6705.firebasestorage.app",
    messagingSenderId: "42860414631",
    appId: "1:42860414631:web:b4fefbeca810e6b3b6902"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
