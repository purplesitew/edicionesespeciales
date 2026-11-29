
 // ==========================================
 // ACCESO ARMY - EDICIONES ESPECIALES
 // CONEXIÓN A FIREBASE DE RULETA INSTA ARMY
 // ==========================================

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import {
    getAuth,
    signInAnonymously,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";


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

const authRuletaArmy = getAuth(appRuletaArmy);

onAuthStateChanged(authRuletaArmy, async (usuario) => {

    if (usuario) {
        console.log("💜 Conexión anónima establecida.");
        return;
    }

    try {
        await signInAnonymously(authRuletaArmy);
        console.log("💜 Acceso anónimo iniciado.");
    } catch (error) {
        console.error(
            "No se pudo iniciar la conexión anónima:",
            error
        );
    }

});


console.log("💜 Conexión Firebase de Ruleta preparada");
