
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

// Permitir cerrar sin completar la felicitación
if (cerrarModalJinEspecial) {

    cerrarModalJinEspecial.style.display = "block";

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

  // Mostrar BeinTiSiete antes del registro
setTimeout(() => {

    if (beinTiSieteYaCompletado()) {

        // Si ya completó la edición,
        // mostrar el formulario de acceso.
        modalAccesoArmy.classList.remove("oculta");

    } else {

        // Mostrar la edición obligatoria.
        modalBeinTiSieteObligatorio
            .classList.remove("oculta");

        modalBeinTiSieteObligatorio
            .setAttribute("aria-hidden", "false");

    }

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
// ==========================================
// BEINTISIETE 2027 OBLIGATORIO
// ==========================================

const CLAVE_BEINTISIETE_OBLIGATORIO =
    "BeinTiSiete2027ObligatorioCompletado";

const modalBeinTiSieteObligatorio =
    document.getElementById(
        "modalBeinTiSieteObligatorio"
    );

const editorBeinTiSieteObligatorio =
    document.getElementById(
        "editor-beintisiete-obligatorio"
    );

const btnPersonalizarBeinTiSieteObligatorio =
    document.getElementById(
        "btnPersonalizarBeinTiSieteObligatorio"
    );

function beinTiSieteYaCompletado() {

    try {

        return localStorage.getItem(
            CLAVE_BEINTISIETE_OBLIGATORIO
        ) === "si";

    } catch (error) {

        return false;

    }

}

if (btnPersonalizarBeinTiSieteObligatorio) {

    btnPersonalizarBeinTiSieteObligatorio
        .addEventListener("click", () => {

            modalBeinTiSieteObligatorio
                .classList.add("oculta");

            modalBeinTiSieteObligatorio
                .setAttribute("aria-hidden", "true");

            editorBeinTiSieteObligatorio
                .classList.remove("oculta");

            window.scrollTo(0, 0);

        });

}
// ==========================================
// GENERAR BEINTISIETE OBLIGATORIO
// ==========================================

const btnGenerarBeinTiSieteObligatorio =
    document.getElementById(
        "btnGenerarBeinTiSieteObligatorio"
    );

btnGenerarBeinTiSieteObligatorio
    .addEventListener("click", async () => {

    const nombre = document.getElementById(
        "nombreBeinTiSieteObligatorio"
    ).value.trim();

    if (!nombre) {
        alert("Por favor, escribe tu nombre.");
        return;
    }

    const canvas = document.getElementById(
        "canvasBeinTiSieteObligatorio"
    );

    const contexto = canvas.getContext("2d");

    try {

        await document.fonts.load(
            '65px "AstralMeltArmy"'
        );

        const plantilla = new Image();

        await new Promise((resolve, reject) => {

            plantilla.onload = resolve;
            plantilla.onerror = reject;
            plantilla.src = "./BeinTiSieteplantilla.jpg";

        });

        canvas.width = 960;
        canvas.height = 1280;

        contexto.drawImage(
            plantilla, 0, 0, 960, 1280
        );

        let tamano = 65;

        contexto.textAlign = "center";
        contexto.textBaseline = "bottom";
        contexto.fillStyle = "#D4AF37";
        contexto.font = `${tamano}px "AstralMeltArmy"`;

        while (
            contexto.measureText(nombre).width > 420 &&
            tamano > 20
        ) {

            tamano--;

            contexto.font =
                `${tamano}px "AstralMeltArmy"`;

        }

        contexto.fillText(nombre, 558, 718, 420);

        document.getElementById(
            "btnDescargarBeinTiSieteObligatorio"
        ).style.display = "block";

    } catch (error) {

        console.error(error);

        alert("No se pudo generar la edición.");

    }

});
// ==========================================
// ABRIR VENTANA TIKTOK BEINTISIETE OBLIGATORIO
// ==========================================

const modalTikTokBeinTiSieteObligatorio =
    document.getElementById(
        "modalTikTokBeinTiSieteObligatorio"
    );

const btnDescargarBeinTiSieteObligatorio =
    document.getElementById(
        "btnDescargarBeinTiSieteObligatorio"
    );

const btnTikTokBeinTiSieteObligatorio =
    document.getElementById(
        "btnTikTokBeinTiSieteObligatorio"
    );

btnDescargarBeinTiSieteObligatorio
    .addEventListener("click", () => {

        modalTikTokBeinTiSieteObligatorio
            .classList.remove("oculta");

        modalTikTokBeinTiSieteObligatorio
            .setAttribute("aria-hidden", "false");

    });
// ==========================================
// IMAGEN PROMOCIONAL BEINTISIETE PARA TIKTOK
// ==========================================

async function crearTikTokBeinTiSieteObligatorio() {

    const imagen = new Image();

    await new Promise((resolve, reject) => {

        imagen.onload = resolve;
        imagen.onerror = reject;
        imagen.src = "./BeinTiSiete.jpg";

    });

    const canvas = document.createElement("canvas");

    canvas.width = 960;
    canvas.height = 1280;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(imagen, 0, 0, 960, 1280);

   // Franja promocional compacta
ctx.fillStyle = "rgba(65, 10, 85, 0.88)";
ctx.beginPath();
ctx.roundRect(160, 550, 640, 145, 20);
ctx.fill();

// Texto promocional
ctx.fillStyle = "#FFFFFF";
ctx.textAlign = "center";
ctx.font = "bold 40px Arial";

ctx.fillText("Ahora Veitisiete se escribe", 480, 605);

ctx.fillStyle = "#F5D98C";
ctx.font = "bold 48px Arial";

ctx.fillText("con B de BTS", 480, 665);

    const blob = await new Promise(resolve => {

        canvas.toBlob(resolve, "image/jpeg", 0.98);

    });

    return new File(
        [blob],
        "BeinTiSiete-TikTok.jpg",
        { type: "image/jpeg" }
    );

}
// ==========================================
// FINALIZAR BEINTISIETE OBLIGATORIO
// ==========================================

let archivoTikTokBeinTiSiete = null;

btnTikTokBeinTiSieteObligatorio
    .addEventListener("click", async () => {

    const boton = btnTikTokBeinTiSieteObligatorio;

    const mensaje = document.getElementById(
        "mensajeTikTokBeinTiSieteObligatorio"
    );

    boton.disabled = true;

    try {

        if (!archivoTikTokBeinTiSiete) {

            const canvas = document.getElementById(
                "canvasBeinTiSieteObligatorio"
            );

            archivoTikTokBeinTiSiete =
                await crearTikTokBeinTiSieteObligatorio();

            // Descargar edición personalizada
            const enlace = document.createElement("a");

            enlace.href = canvas.toDataURL(
                "image/jpeg", 0.98
            );

            enlace.download = "BeinTiSiete2027.jpg";

            document.body.appendChild(enlace);
            enlace.click();
            enlace.remove();

            mensaje.textContent =
                "💜 Tu edición está lista. Ahora compártela.";

            boton.textContent = "COMPARTIR EN TIKTOK";

            return;

        }

        // Compartir imagen promocional
        if (
            navigator.share &&
            navigator.canShare &&
            navigator.canShare({
                files: [archivoTikTokBeinTiSiete]
            })
        ) {

            await navigator.share({
                files: [archivoTikTokBeinTiSiete]
            });

        } else {

            const url = URL.createObjectURL(
                archivoTikTokBeinTiSiete
            );

            const enlace = document.createElement("a");

            enlace.href = url;
            enlace.download = "BeinTiSiete-TikTok.jpg";

            document.body.appendChild(enlace);
            enlace.click();
            enlace.remove();

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 30000);

            window.open(
                "https://www.tiktok.com/upload",
                "_blank",
                "noopener,noreferrer"
            );

        }

        // Recordar edición completada
        localStorage.setItem(
            CLAVE_BEINTISIETE_OBLIGATORIO,
            "si"
        );

        // Cerrar ventana de TikTok
        modalTikTokBeinTiSieteObligatorio
            .classList.add("oculta");

        modalTikTokBeinTiSieteObligatorio
            .setAttribute("aria-hidden", "true");

        // Cerrar editor obligatorio
        editorBeinTiSieteObligatorio
            .classList.add("oculta");

        // Mostrar formulario de registro
        modalAccesoArmy.classList.remove("oculta");

        window.scrollTo(0, 0);

    } catch (error) {

        if (error.name === "AbortError") {

            mensaje.textContent =
                "Comparte tu edición para continuar.";

        } else {

            console.error(error);

            mensaje.textContent =
                "No se pudo completar. Inténtalo nuevamente.";

        }

    } finally {

        boton.disabled = false;

    }

});
