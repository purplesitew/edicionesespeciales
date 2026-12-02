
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


 // ==========================================
 // VERIFICAR ACCESO ARMY CON CLOUDFLARE
 // MODO PRUEBA - SIN BLOQUEAR EL CATÁLOGO
 // ==========================================
const modalJinEspecial =
    document.getElementById("modalJinEspecial");

const btnPersonalizarJinEspecial =
    document.getElementById("btnPersonalizarJinEspecial");

const cerrarModalJinEspecial =
    document.getElementById("cerrarModalJinEspecial");

 // ==========================================
 // CUMPLEAÑOS JIN 2026
 // RECORDAR FELICITACIÓN COMPLETADA
 // ==========================================

const CLAVE_JIN_COMPLETADO =
    "felicitacionJin2026Completada";

function jinYaCompletado() {

    try {

        return localStorage.getItem(
            CLAVE_JIN_COMPLETADO
        ) === "si";

    } catch (error) {

        return false;

    }
}

// Ocultar CERRAR hasta completar la felicitación
if (cerrarModalJinEspecial) {

    cerrarModalJinEspecial.style.display =
        jinYaCompletado() ? "block" : "none";

}


const SMARTLINK_JIN_ESPECIAL =
    "https://arwf.org/4/48f699d1ce8fdb028c5da863cb56ff61";

const modalAccesoArmy =
    document.getElementById("modalAccesoArmy");

const formAccesoArmy =
    document.getElementById("formAccesoArmy");

const mensajeAccesoArmy =
    document.getElementById("mensajeAccesoArmy");

const avisoRuletaArmy =
    document.getElementById("avisoRuletaArmy");

const btnVerificarArmy =
    document.getElementById("btnVerificarArmy");

const URL_VERIFICACION_ARMY =
    "https://acceso-ediciones-army.armyinsta80.workers.dev";


 // ==========================================
 // ACCESO ARMY OBLIGATORIO
 // EDICIONES ESPECIALES
 // ==========================================

if (modalAccesoArmy) {

    // Mostrar el formulario después de
    // los 5 segundos de bienvenida.
    setTimeout(() => {

        modalAccesoArmy.classList.remove("oculta");

    }, 5000);

    // Impedir utilizar el catálogo hasta
    // que Cloudflare autorice la entrada.
    const aplicacionArmy =
        document.getElementById("aplicacion");

    if (aplicacionArmy) {
        aplicacionArmy.inert = true;
    }

}

if (formAccesoArmy) {

    formAccesoArmy.addEventListener(
        "submit",
        async (evento) => {

            evento.preventDefault();

            const nombre = document
                .getElementById("nombreAccesoArmy")
                .value.trim();

            const codigo = document
                .getElementById("codigoAccesoArmy")
                .value.trim()
                .toUpperCase()
                .replace(/\s+/g, "");

            avisoRuletaArmy.classList.add("oculta");

            mensajeAccesoArmy.textContent =
                "💜 Verificando tu credencial...";

            btnVerificarArmy.disabled = true;

            try {

                const respuesta = await fetch(
                    URL_VERIFICACION_ARMY,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            nombre: nombre,
                            codigo: codigo
                        })
                    }
                );

                const datos = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(
                        "No se pudo completar la verificación."
                    );
                }

                if (datos.autorizado === true) {

                    mensajeAccesoArmy.textContent =
                        "✅ ¡Acceso autorizado, ARMY!";

                    
// ==========================================
// ACCESO AUTORIZADO Y EDICIÓN ESPECIAL JIN
// ==========================================

setTimeout(() => {

    // Cerrar el formulario de acceso
    modalAccesoArmy.classList.add("oculta");

    // Desbloquear el catálogo
    const aplicacionArmy =
        document.getElementById("aplicacion");

    if (aplicacionArmy) {
        aplicacionArmy.inert = false;
    }

    // Mostrar la edición especial de Jin
    if (modalJinEspecial) {

        modalJinEspecial.classList.remove("oculta");

        modalJinEspecial.setAttribute(
            "aria-hidden",
            "false"
        );

        console.log(
            "💜 Edición especial de Jin mostrada"
        );

    } else {

        console.error(
            "No se encontró modalJinEspecial"
        );

    }

}, 1000);

                } else {

                    mensajeAccesoArmy.textContent =
                        "💜 No encontramos una participación completada con esos datos.";

                    avisoRuletaArmy.classList.remove("oculta");

                }

            } catch (error) {

                console.error(
                    "Error al verificar ARMY:",
                    error
                );

                mensajeAccesoArmy.textContent =
                    "❌ No pudimos conectar con Firebase. Inténtalo nuevamente.";

            } finally {

                btnVerificarArmy.disabled = false;

            }

        }
    );

}


 // ==========================================
 // BOTÓN JUGAR A LA RULETA
 // ACCESO DESDE EDICIONES ESPECIALES
 // ==========================================

const btnIrRuletaArmy =
    document.getElementById("btnIrRuletaArmy");

if (btnIrRuletaArmy) {

    btnIrRuletaArmy.addEventListener("click", () => {

        window.location.href =
            "https://purplesitew.github.io/ruletainstaarmy/";

    });

}
// ==========================================
// EDICIÓN ESPECIAL CUMPLEAÑOS DE JIN
// ==========================================

let primerClickJinEspecial = false;

if (btnPersonalizarJinEspecial) {
    btnPersonalizarJinEspecial.addEventListener("click", () => {

        if (!primerClickJinEspecial) {

            window.open(
                SMARTLINK_JIN_ESPECIAL,
                "_blank",
                "noopener,noreferrer"
            );

            primerClickJinEspecial = true;
            btnPersonalizarJinEspecial.textContent =
                "CONTINUAR PERSONALIZACIÓN";

            return;
        }

        if (modalJinEspecial) {
            modalJinEspecial.classList.add("oculta");
            modalJinEspecial.setAttribute("aria-hidden", "true");
        }

        // Aquí después vamos a abrir la personalización
        // de HPDJIN2026PLANTILLA.jpg
        document.dispatchEvent(
            new CustomEvent("abrirEdicionJinEspecial")
        );

    });
}

if (cerrarModalJinEspecial) {
    cerrarModalJinEspecial.addEventListener("click", () => {
        if (modalJinEspecial) {
            modalJinEspecial.classList.add("oculta");
            modalJinEspecial.setAttribute("aria-hidden", "true");
        }
    });
}
