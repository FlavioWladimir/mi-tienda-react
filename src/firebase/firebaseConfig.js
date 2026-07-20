// src/firebase/firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Tus credenciales de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC3KBSvh_dSuT4ArTBAEp8jVg9qu3qj3nM",
  authDomain: "mi-tienda-react-5f105.firebaseapp.com",
  projectId: "mi-tienda-react-5f105",
  storageBucket: "mi-tienda-react-5f105.firebasestorage.app",
  messagingSenderId: "222276751547",
  appId: "1:222276751547:web:f5acb8622d37aa25e1199e"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;