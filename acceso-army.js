
 // ==========================================
 // ACCESO ARMY - EDICIONES ESPECIALES
 // CONEXIÓN A FIREBASE DE RULETA INSTA ARMY
 // ==========================================

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

// Base de datos existente de la Ruleta
const firebaseConfig = {
    apiKey: "AIzaSyDyDugE_7ox6iuMuzXB77fNlnUyw0eNTEY",
    authDomain: "ruletainstaarmy.firebaseapp.com",
    projectId: "ruletainstaarmy",
    storageBucket: "ruletainstaarmy.firebasestorage.app",
    messagingSenderId: "583239690513",
    appId: "1:583239690513:web:f43e0dc1e7eb5b873d84b0",
    measurementId: "G-FLLM7G9PEN"
};

// Inicializar la conexión
const appRuletaArmy = initializeApp(
    firebaseConfig,
    "acceso-ediciones-army"
);

const dbRuletaArmy = getFirestore(appRuletaArmy);

console.log("💜 Conexión Firebase de Ruleta preparada");
