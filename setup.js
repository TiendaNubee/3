// ==============================
// 🔥 Firebase SDK
// ==============================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ==============================
// 🔑 Configuración Firebase
// ==============================
const firebaseConfig = {
  apiKey: "AIzaSyDDw1o7W7zunauctieFRwcNcMX0v69PIYI",
  authDomain: "tienda3-33382.firebaseapp.com",
  projectId: "tienda3-33382",
  storageBucket: "tienda3-33382.firebasestorage.app",
  messagingSenderId: "789804392884",
  appId: "1:226063534622:web:f3e61ae68ddf064c0f3c0f"
};

// ==============================
// 🚀 Init
// ==============================
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("🔥 Firebase conectado");

// ==============================
// ⚙️ SETUP
// ==============================
async function setup() {
  console.log("⚙️ Iniciando setup...");

  // SETTINGS
  const settingsRef = doc(db, "settings", "main");
  const settingsSnap = await getDoc(settingsRef);

  if (!settingsSnap.exists()) {
    await setDoc(settingsRef, {
      header: "",
      whatsapp: ""
    });
    console.log("✅ settings/main creado");
  } else {
    console.log("ℹ️ settings/main ya existe");
  }

  // CATEGORÍAS
  const categoriasIniciales = ["Ropa", "Zapatillas", "Accesorios"];
  const catRef = collection(db, "categories");
  const catSnap = await getDocs(catRef);

  const existentes = [];
  catSnap.forEach(d => existentes.push(d.data().name));

  for (const nombre of categoriasIniciales) {
    if (!existentes.includes(nombre)) {
      await addDoc(catRef, { name: nombre });
      console.log("✅ Categoría creada:", nombre);
    }
  }

  console.log("🎉 SETUP COMPLETADO");
}

setup();
