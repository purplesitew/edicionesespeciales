document.addEventListener("DOMContentLoaded", () => {

 
const pantallaInicio = document.getElementById("pantalla-inicio");
const aplicacion = document.getElementById("aplicacion");

// ==========================================
// PANTALLA DE INICIO - 5 SEGUNDOS
// ==========================================

setTimeout(() => {
    pantallaInicio.style.display = "none";
    aplicacion.classList.remove("oculta");
}, 5000);

// ==========================================
// GALERÍA DE DISEÑOS
// ==========================================

const listaDisenos = document.getElementById("lista-disenos");

 // ==========================================
 // BANNER ANIMADO DE REDES SOCIALES
 // EDICIONES ESPECIALES
 // ==========================================

const contenedorBannerRedes = document.createElement("div");

contenedorBannerRedes.id = "contenedorBannerRedes";

const videoBannerRedes = document.createElement("video");

videoBannerRedes.id = "videoBannerRedes";
videoBannerRedes.src = "./bannerredes.mp4";

videoBannerRedes.autoplay = true;
videoBannerRedes.loop = true;
videoBannerRedes.muted = true;
videoBannerRedes.playsInline = true;

videoBannerRedes.setAttribute("playsinline", "");
videoBannerRedes.setAttribute("muted", "");

contenedorBannerRedes.appendChild(videoBannerRedes);

// Colocar debajo de todas las ediciones
listaDisenos.insertAdjacentElement(
    "afterend",
    contenedorBannerRedes
);

 // ==========================================
 // REDES SOCIALES - EDICIONES ESPECIALES
 // ==========================================

const enlacesBannerRedes = document.createElement("div");

enlacesBannerRedes.id = "enlacesBannerRedes";
enlacesBannerRedes.hidden = true;

const redesEdiciones = [
    {
        nombre: "📸 Instagram",
        url: "https://www.instagram.com/instaarmyapp?avpt=dWo3cjNnOGZ1MzY="
    },
    {
        nombre: "🎵 TikTok",
        url: "https://www.tiktok.com/@.insta.army?_r=1&_t=ZS-9BUe94W2gWS"
    },
    {
        nombre: "💬 WhatsApp",
        url: "https://whatsapp.com/channel/0029Vajbcp8HrDZaqeDwz40B"
    },
    {
        nombre: "🎧 Spotify",
        url: "https://open.spotify.com/user/31xaeo7phap7drobik6xnzcqku7y?si=uslDZHkaSKGEr3KkowHR7Q&utm_source=copy-link"
    }
];

redesEdiciones.forEach((red) => {

    const enlace = document.createElement("a");

    enlace.href = red.url;
    enlace.textContent = red.nombre;
    enlace.className = "botonRedEdiciones";

    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";

    enlacesBannerRedes.appendChild(enlace);

});

contenedorBannerRedes.appendChild(enlacesBannerRedes);

// ==========================================
// TOCAR EL VIDEO PARA MOSTRAR LAS REDES
// ==========================================

videoBannerRedes.style.cursor = "pointer";

videoBannerRedes.setAttribute("role", "button");
videoBannerRedes.setAttribute("tabindex", "0");
videoBannerRedes.setAttribute("aria-label", "Mostrar redes sociales");
videoBannerRedes.setAttribute("aria-expanded", "false");

function alternarRedesEdiciones() {

    const mostrar = enlacesBannerRedes.hidden;

    enlacesBannerRedes.hidden = !mostrar;

    videoBannerRedes.setAttribute(
        "aria-expanded",
        String(mostrar)
    );

}

videoBannerRedes.addEventListener(
    "click",
    alternarRedesEdiciones
);

videoBannerRedes.addEventListener("keydown", (evento) => {

    if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        alternarRedesEdiciones();
    }

});

    const vistaPrevia = document.getElementById("vista-previa");
    const imagenVistaPrevia = document.getElementById("imagen-vista-previa");
    
// ==========================================
// ANUNCIO ADSTERRA EN VISTAS PREVIAS
// EDICIONES ESPECIALES
// ==========================================

const anuncioVistaPrevia = document.createElement("div");

anuncioVistaPrevia.id = "anuncioVistaPrevia";
anuncioVistaPrevia.hidden = true;

const marcoAnuncioPrevia = document.createElement("iframe");

marcoAnuncioPrevia.id = "marcoAnuncioPrevia";
marcoAnuncioPrevia.title = "Publicidad";
marcoAnuncioPrevia.width = "300";
marcoAnuncioPrevia.height = "250";
marcoAnuncioPrevia.setAttribute(
    "referrerpolicy",
    "strict-origin-when-cross-origin"
);

anuncioVistaPrevia.appendChild(marcoAnuncioPrevia);

imagenVistaPrevia.insertAdjacentElement(
    "afterend",
    anuncioVistaPrevia
);

    const btnCerrar = document.getElementById("btnCerrar");
   const btnDescargar = document.getElementById("btnDescargar");

    let disenoSeleccionado = null;

    // CAMBIA ESTE NÚMERO SEGÚN LA CANTIDAD
    // DE DISEÑOS QUE SUBAS A GITHUB
   const cantidadDisenos = 8;

    
// ==========================================
// GALERÍA DE EDICIONES ESPECIALES
// ==========================================

// Primeras 8 imágenes: descarga disponible
const calendarios = [
    "E1.jpg",
    "E2.jpg",
    "E3.jpg",
    "E4.jpg",
    "E5.jpg",
    "E6.jpg",
    "E7.jpg",
    "E8.jpg"
];
// ==========================================
// REVERSOS EXCLUSIVOS DE CALENDARIOS E1-E8
// ==========================================

const reversosCalendarios = {
    "E1.jpg": "E1REVERSO.jpg",
    "E2.jpg": "E2REVERSO.jpg",
    "E3.jpg": "E3REVERSO.jpg",
    "E4.jpg": "E4REVERSO.jpg",
    "E5.jpg": "E5REVERSO.jpg",
    "E6.jpg": "E6REVERSO.jpg",
    "E7.jpg": "E7REVERSO.jpg",
    "E8.jpg": "E8REVERSO.jpg"
};

const instruccionesCalendarios = "instruccionesE.jpg";


const edicionesPendientes = [
 


    // ==========================================
    // ORDEN PRINCIPAL DE EDICIONES ESPECIALES
    // DESPUÉS DE LOS CALENDARIOS E1 - E8
    // ==========================================
    "BeinTiSiete.jpg",
    "instaarmybank.jpg",
    "instaarmybankplatinum.jpg",
    "instaarmybienestar.jpg",
    "diplomainstaarmy.jpg",
    "CertificadodebautismoInstaarmy.jpg",
    "instarmymember.jpg",
    "felicitacionjimininstarmy.jpg",
    "felicitacionVinstaarmy.jpg",
    "felicitacionJKinstaarmy.jpg",
    "runjininstaarmy.jpg",
    "Etiquetacola.jpg",
    "instaarmy2026.jpg",
    "actadenacimiento.jpg",


    // ==========================================
    // RESTO DE EDICIONES
    // CONSERVAR EN EL CATÁLOGO
    // ==========================================

    "felicitacionjiminkorean.jpg",
    "felicitacionsugainstaarmy.jpg",
    "instaarmygolden.jpg",
    "welcomebts.jpg",
    "Mndiainstaarmy.jpg",
    "instaarmyswim.jpg",
    "instaarmyfelicitacionjin.jpg",
    "mcmorialinstaarmy.jpg",
    "instaarmyfesta2026.jpg",
    "instaarmycomeback.jpg",
    "instaarmyhoseok.jpg",
    "armyween.jpg",
    "instarmyoreo.jpg"

];


const todosLosDisenos = [
    ...calendarios,
    ...edicionesPendientes
];

    
 // ==========================================
 // SISTEMA SEGUNDA OPORTUNIDAD
 // REGISTRO DE EDICIONES VISITADAS
 // ==========================================

const CLAVE_VISTAS_ARMY = "edicionesArmyVisitadas";

let edicionesVisitadasArmy = new Set();

try {

    const guardadas = JSON.parse(
        localStorage.getItem(CLAVE_VISTAS_ARMY) || "[]"
    );

    if (Array.isArray(guardadas)) {

        edicionesVisitadasArmy = new Set(
            guardadas.filter(archivo =>
                todosLosDisenos.includes(archivo)
            )
        );

    }

} catch (error) {

    console.warn(
        "No se pudo recuperar el progreso de visitas:",
        error
    );

}

// Saber si ya abrió todas las ediciones
function todasLasEdicionesVisitadas() {

    return todosLosDisenos.every(archivo =>
        edicionesVisitadasArmy.has(archivo)
    );

}

// ==========================================
// SEGUNDA OPORTUNIDAD
// CONTROL DE EDICIONES DISPONIBLES
// ==========================================

const CLAVE_OPORTUNIDADES_ARMY =
    "oportunidadesEdicionesArmy";

let oportunidadesArmy = 1;

try {

    const oportunidadesGuardadas =
        localStorage.getItem(CLAVE_OPORTUNIDADES_ARMY);

    if (oportunidadesGuardadas !== null) {

        const cantidad = Number(oportunidadesGuardadas);

        if (
            Number.isInteger(cantidad) &&
            cantidad >= 0
        ) {
            oportunidadesArmy = cantidad;
        }

    }

} catch (error) {

    console.warn(
        "No se pudieron recuperar las oportunidades:",
        error
    );

}

// Comprobar si puede crear una edición
function puedeCrearEdicionArmy() {

    return (
        todasLasEdicionesVisitadas() &&
        oportunidadesArmy > 0
    );

}

// Consumir una oportunidad al terminar una edición
function consumirOportunidadArmy() {

    if (!puedeCrearEdicionArmy()) {
        return false;
    }

    oportunidadesArmy--;

    try {
        localStorage.setItem(
            CLAVE_OPORTUNIDADES_ARMY,
            String(oportunidadesArmy)
        );
    } catch (error) {
        console.warn(
            "No se pudo guardar la oportunidad:",
            error
        );
    }

    return true;
}

// Entregar una nueva oportunidad
function otorgarOportunidadArmy() {

    oportunidadesArmy++;

    try {
        localStorage.setItem(
            CLAVE_OPORTUNIDADES_ARMY,
            String(oportunidadesArmy)
        );
    } catch (error) {
        console.warn(
            "No se pudo guardar la oportunidad:",
            error
        );
    }

}

// ==========================================
// SEGUNDA OPORTUNIDAD
// REGISTRAR EDICIÓN TERMINADA
// ==========================================

function registrarEdicionTerminadaArmy() {

    // Comprobar que tenga una oportunidad disponible
    if (!puedeCrearEdicionArmy()) {

        console.log(
            "🔒 La ARMY no tiene oportunidades disponibles."
        );

        return false;
    }

    // Descontar una sola oportunidad
    const consumida = consumirOportunidadArmy();

    if (!consumida) {
        return false;
    }

    console.log(
        "💜 Edición terminada correctamente."
    );

    console.log(
        "🎁 Oportunidades restantes:",
        oportunidadesArmy
    );

    // Avisar al sistema que terminó una edición
    window.dispatchEvent(
        new CustomEvent("edicionArmyTerminada", {
            detail: {
                oportunidadesRestantes: oportunidadesArmy
            }
        })
    );

    return true;
}

    
const btnAvisarEdicion = document.getElementById(
    "btnAvisarEdicion"
);

 // Botón exclusivo para BeinTiSiete 2027

const btnPersonalizarBeinTiSiete = document.createElement("button");

btnPersonalizarBeinTiSiete.type = "button";
btnPersonalizarBeinTiSiete.id = "btnPersonalizarBeinTiSiete";
btnPersonalizarBeinTiSiete.textContent = "✨ PERSONALIZAR MI BEINTISIETE";
btnPersonalizarBeinTiSiete.style.display = "none";

btnPersonalizarBeinTiSiete.style.background = "#D4AF37";
btnPersonalizarBeinTiSiete.style.color = "#111111";
btnPersonalizarBeinTiSiete.style.border = "2px solid #f5d98c";
btnPersonalizarBeinTiSiete.style.borderRadius = "12px";
btnPersonalizarBeinTiSiete.style.padding = "13px 16px";
btnPersonalizarBeinTiSiete.style.fontWeight = "bold";
btnPersonalizarBeinTiSiete.style.cursor = "pointer";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarBeinTiSiete,
    btnAvisarEdicion
);

 btnPersonalizarBeinTiSiete.addEventListener("click", () => {

    if (!puedeCrearEdicionArmy()) {
        return;
    }

    vistaPrevia.classList.add("oculta");

    document.getElementById("menu-disenos")
        .classList.add("oculta");

    document.getElementById("nombreBeinTiSiete").value = "";

    document.getElementById("btnDescargarBeinTiSiete")
        .style.display = "none";

    const canvas = document.getElementById("canvasBeinTiSiete");

    canvas.width = 960;
    canvas.height = 1280;

    document.getElementById("editor-beintisiete")
        .classList.remove("oculta");

    window.scrollTo(0, 0);

});
 // GENERAR BEINTISIETE 2027

document.getElementById("btnGenerarBeinTiSiete")
    .addEventListener("click", async () => {

    const nombre = document.getElementById(
        "nombreBeinTiSiete"
    ).value.trim();

    if (!nombre) {
        alert("Por favor, escribe tu nombre.");
        return;
    }

    const canvas = document.getElementById("canvasBeinTiSiete");
    const contexto = canvas.getContext("2d");

    try {

        await document.fonts.load('65px "AstralMeltArmy"');

        const plantilla = new Image();

        await new Promise((resolve, reject) => {
            plantilla.onload = resolve;
            plantilla.onerror = reject;
            plantilla.src = "./BeinTiSieteplantilla.jpg";
        });

        canvas.width = 960;
        canvas.height = 1280;

        contexto.drawImage(plantilla, 0, 0, 960, 1280);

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
            contexto.font = `${tamano}px "AstralMeltArmy"`;
        }

        contexto.fillText(nombre, 558, 718, 420);

        document.getElementById("btnDescargarBeinTiSiete")
            .style.display = "block";

    } catch (error) {

        console.error(error);
        alert("No se pudo generar la edición.");

    }

});

 // DESCARGAR BEINTISIETE Y COMPARTIR EN TIKTOK

document.getElementById("btnDescargarBeinTiSiete")
    .addEventListener("click", async () => {

    if (!puedeCrearEdicionArmy()) {
        alert("💜 Ya utilizaste tu oportunidad.");
        return;
    }

    const boton = document.getElementById(
        "btnDescargarBeinTiSiete"
    );

    boton.disabled = true;

    try {

        const canvas = document.getElementById(
            "canvasBeinTiSiete"
        );

        const imagenOriginal = canvas.toDataURL(
            "image/jpeg",
            0.98
        );

        const respuesta = await fetch(imagenOriginal);
        const blob = await respuesta.blob();

        calendarioArchivo = new File(
            [blob],
            "BeinTiSiete.jpg",
            { type: "image/jpeg" }
        );

        if (calendarioURL) {
            URL.revokeObjectURL(calendarioURL);
        }

        calendarioURL = URL.createObjectURL(
            calendarioArchivo
        );

        const imagenTikTok = await crearImagenTikTokEdicion(
            "./BeinTiSiete.jpg"
        );

        const respuestaTikTok = await fetch(imagenTikTok);
        const blobTikTok = await respuestaTikTok.blob();

        archivoTikTokPreparado = new File(
            [blobTikTok],
            "BeinTiSiete-TikTok.jpg",
            { type: "image/jpeg" }
        );

        btnCompartirTikTok.disabled = false;

        modalTikTok.classList.remove("oculta");

        mensajeTikTok.textContent =
            "💜 ¡Tu edición BeinTiSiete está lista! " +
            "Apóyanos compartiéndola en TikTok.";

        btnDescargaAlternativa.classList.add("oculta");

    } catch (error) {

        console.error(error);
        alert("No se pudo preparar la descarga.");

    } finally {

        boton.disabled = false;

    }

});

 // CERRAR EDITOR BEINTISIETE

document.getElementById("btnCerrarBeinTiSiete")
    .addEventListener("click", () => {

    document.getElementById("editor-beintisiete")
        .classList.add("oculta");

    document.getElementById("menu-disenos")
        .classList.remove("oculta");

    window.scrollTo(0, 0);

});
    // Botón exclusivo para personalizar Insta Army Bank
const btnPersonalizarBank = document.createElement("button");
    // Botón exclusivo para personalizar Insta Army Bienestar
const btnPersonalizarBienestar = document.createElement("button");

btnPersonalizarBienestar.type = "button";
btnPersonalizarBienestar.id = "btnPersonalizarBienestar";
btnPersonalizarBienestar.textContent = "💜 PERSONALIZAR MI TARJETA BIENESTAR";
btnPersonalizarBienestar.style.display = "none";

btnPersonalizarBienestar.style.background = "#6a0dad";
btnPersonalizarBienestar.style.color = "#ffffff";
btnPersonalizarBienestar.style.border = "2px solid #c58aff";
btnPersonalizarBienestar.style.borderRadius = "12px";
btnPersonalizarBienestar.style.padding = "13px 16px";
btnPersonalizarBienestar.style.fontWeight = "bold";
btnPersonalizarBienestar.style.cursor = "pointer";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarBienestar,
    btnAvisarEdicion
);
    // Botón exclusivo para personalizar Insta Army Bank Platinum
const btnPersonalizarBankPlatinum = document.createElement("button");

btnPersonalizarBankPlatinum.type = "button";
btnPersonalizarBankPlatinum.id = "btnPersonalizarBankPlatinum";
btnPersonalizarBankPlatinum.textContent =
    "💜 PERSONALIZAR MI TARJETA PLATINUM";
btnPersonalizarBankPlatinum.style.display = "none";

btnPersonalizarBankPlatinum.style.background = "#6a0dad";
btnPersonalizarBankPlatinum.style.color = "#ffffff";
btnPersonalizarBankPlatinum.style.border = "2px solid #c58aff";
btnPersonalizarBankPlatinum.style.borderRadius = "12px";
btnPersonalizarBankPlatinum.style.padding = "13px 16px";
btnPersonalizarBankPlatinum.style.fontWeight = "bold";
btnPersonalizarBankPlatinum.style.cursor = "pointer";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarBankPlatinum,
    btnAvisarEdicion
);

btnPersonalizarBank.type = "button";
btnPersonalizarBank.id = "btnPersonalizarBank";
btnPersonalizarBank.textContent = "💜 PERSONALIZAR MI TARJETA";
btnPersonalizarBank.style.display = "none";

btnPersonalizarBank.style.background = "#6a0dad";
btnPersonalizarBank.style.color = "#ffffff";
btnPersonalizarBank.style.border = "2px solid #c58aff";
btnPersonalizarBank.style.borderRadius = "12px";
btnPersonalizarBank.style.padding = "13px 16px";
btnPersonalizarBank.style.fontWeight = "bold";
btnPersonalizarBank.style.cursor = "pointer";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarBank,
    btnAvisarEdicion
);

// ==========================================
// BOTÓN EXCLUSIVO CERTIFICADO DE BAUTISMO
// ==========================================

const btnPersonalizarCertificadoBautismo =
    document.createElement("button");

btnPersonalizarCertificadoBautismo.type = "button";
btnPersonalizarCertificadoBautismo.id =
    "btnPersonalizarCertificadoBautismo";

btnPersonalizarCertificadoBautismo.textContent =
    "💜 PERSONALIZAR CERTIFICADO";

btnPersonalizarCertificadoBautismo.style.display = "none";

btnPersonalizarCertificadoBautismo.style.background = "#6a0dad";
btnPersonalizarCertificadoBautismo.style.color = "#ffffff";
btnPersonalizarCertificadoBautismo.style.border = "2px solid #c58aff";
btnPersonalizarCertificadoBautismo.style.borderRadius = "12px";
btnPersonalizarCertificadoBautismo.style.padding = "13px 16px";
btnPersonalizarCertificadoBautismo.style.fontWeight = "bold";
btnPersonalizarCertificadoBautismo.style.cursor = "pointer";

// Colocar el botón junto al de Insta Army Bank
btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarCertificadoBautismo,
    btnAvisarEdicion
);

   
 // ==========================================
 // BOTÓN PERSONALIZAR ACTA DE NACIMIENTO
 // ==========================================

const btnPersonalizarActaNacimiento =
    document.createElement("button");

btnPersonalizarActaNacimiento.type = "button";

btnPersonalizarActaNacimiento.id =
    "btnPersonalizarActaNacimiento";

btnPersonalizarActaNacimiento.textContent =
    "💜 PERSONALIZAR ACTA DE NACIMIENTO";

btnPersonalizarActaNacimiento.style.display = "none";

btnPersonalizarActaNacimiento.style.background =
    "linear-gradient(135deg, #6a0dad, #b06cff)";

btnPersonalizarActaNacimiento.style.color = "#ffffff";
btnPersonalizarActaNacimiento.style.border = "2px solid #c58aff";
btnPersonalizarActaNacimiento.style.borderRadius = "14px";
btnPersonalizarActaNacimiento.style.padding = "14px 18px";
btnPersonalizarActaNacimiento.style.fontWeight = "bold";
btnPersonalizarActaNacimiento.style.cursor = "pointer";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarActaNacimiento,
    btnAvisarEdicion
);
 
// ==========================================
// BOTÓN EXCLUSIVO DIPLOMA INSTA ARMY
// ==========================================

const btnPersonalizarDiploma = document.createElement("button");

btnPersonalizarDiploma.type = "button";
btnPersonalizarDiploma.id = "btnPersonalizarDiploma";

btnPersonalizarDiploma.textContent =
    "💜 PERSONALIZAR MI DIPLOMA";

btnPersonalizarDiploma.style.display = "none";

btnPersonalizarDiploma.style.background = "#6a0dad";
btnPersonalizarDiploma.style.color = "#ffffff";
btnPersonalizarDiploma.style.border = "2px solid #c58aff";
btnPersonalizarDiploma.style.borderRadius = "12px";
btnPersonalizarDiploma.style.padding = "14px 18px";
btnPersonalizarDiploma.style.fontWeight = "bold";
btnPersonalizarDiploma.style.cursor = "pointer";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarDiploma,
    btnAvisarEdicion
);

    
// ==========================================
// BOTÓN EXCLUSIVO ETIQUETA COLA
// ==========================================

const btnPersonalizarEtiquetaCola =
    document.createElement("button");

btnPersonalizarEtiquetaCola.type = "button";
btnPersonalizarEtiquetaCola.id = "btnPersonalizarEtiquetaCola";

btnPersonalizarEtiquetaCola.textContent =
    "💜 PERSONALIZAR MI ETIQUETA";

btnPersonalizarEtiquetaCola.style.display = "none";

btnPersonalizarEtiquetaCola.style.background = "#6a0dad";
btnPersonalizarEtiquetaCola.style.color = "#ffffff";
btnPersonalizarEtiquetaCola.style.border = "2px solid #c58aff";
btnPersonalizarEtiquetaCola.style.borderRadius = "12px";
btnPersonalizarEtiquetaCola.style.padding = "14px 18px";
btnPersonalizarEtiquetaCola.style.fontWeight = "bold";
btnPersonalizarEtiquetaCola.style.cursor = "pointer";

// Colocar el botón en la vista previa
btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizarEtiquetaCola,
    btnAvisarEdicion
);

todosLosDisenos.forEach((archivo) => {

    const imagen = document.createElement("img");

    imagen.src = "./" + archivo;
    imagen.alt = "Edición especial " + archivo;
    imagen.className = "plantilla-diseno";
    imagen.loading = "lazy";

    // Ocultar únicamente imágenes que no carguen
    imagen.onerror = () => {
        imagen.remove();
    };

    imagen.addEventListener("click", () => {

        
        // ==========================================
        // CERRAR EDITORES ANTERIORES
        // AL SELECCIONAR OTRA EDICIÓN
        // ==========================================

       const editoresArmy = [
    "editor-instaarmybank",
    "editor-instaarmybankplatinum",
    "editor-instaarmybienestar",
    "editor-certificado-bautismo",
    "editor-diploma-instaarmy",
    "editor-etiqueta-cola",
    "editor-instaarmy2026",
    "editor-beintisiete"
];

        editoresArmy.forEach((idEditor) => {

            const editor = document.getElementById(idEditor);

            if (editor) {
                editor.classList.add("oculta");
            }

        });

        disenoSeleccionado = archivo;

        
// ==========================================
// GUARDAR CADA EDICIÓN QUE LA ARMY VISITA
// ==========================================

edicionesVisitadasArmy.add(archivo);

try {

    localStorage.setItem(
        CLAVE_VISTAS_ARMY,
        JSON.stringify([...edicionesVisitadasArmy])
    );

} catch (error) {

    console.warn(
        "No se pudo guardar la visita:",
        error
    );

}

// Mostrar progreso en la consola
console.log(
    "💜 Ediciones visitadas:",
    edicionesVisitadasArmy.size,
    "de",
    todosLosDisenos.length
);

if (todasLasEdicionesVisitadas()) {

    console.log(
        "💜 ¡La ARMY ya exploró todo el catálogo!"
    );

}


        imagenVistaPrevia.src = "./" + archivo;

        const esCalendario = calendarios.includes(archivo);

        // E1-E8 conservan su descarga y TikTok
        btnDescargar.style.display = esCalendario
            ? "inline-block"
            : "none";

        btnPersonalizar2026.style.display =
    archivo === "instaarmy2026.jpg"
        ? "inline-block"
        : "none";

        if (archivo === "instaarmy2026.jpg") {
    btnAvisarEdicion.style.display = "none";
    btnDescargar.style.display = "none";
}

     // ==========================================
// MOSTRAR BOTÓN PERSONALIZAR ACTA
// ==========================================

btnPersonalizarActaNacimiento.style.display =
    archivo === "actadenacimiento.jpg"
        ? "inline-block"
        : "none";
          // ==========================================
// MOSTRAR BOTÓN PERSONALIZAR DIPLOMA
// ==========================================

btnPersonalizarDiploma.style.display =
    archivo === "diplomainstaarmy.jpg"
        ? "inline-block"
        : "none";

        const esBienestar =
    archivo === "instaarmybienestar.jpg";

btnPersonalizarBienestar.style.display =
    esBienestar ? "inline-block" : "none";

if (esBienestar) {
    btnDescargar.style.display = "none";
    btnAvisarEdicion.style.display = "none";
}
        
        btnPersonalizarBank.style.display =
    archivo === "instaarmybank.jpg"
        ? "inline-block"
        : "none";

btnPersonalizarBankPlatinum.style.display =
    archivo === "instaarmybankplatinum.jpg"
        ? "inline-block"
        : "none";
       // ==========================================
// BOTONES SEGÚN LA EDICIÓN SELECCIONADA
// ==========================================

const esBank = archivo === "instaarmybank.jpg";

// Mostrar PERSONALIZAR solamente en Insta Army Bank
btnPersonalizarBank.style.display = esBank
    ? "inline-block"
    : "none";

        // ==========================================
// MOSTRAR BOTÓN DEL CERTIFICADO DE BAUTISMO
// ==========================================

const esCertificadoBautismo =
    archivo === "CertificadodebautismoInstaarmy.jpg";

btnPersonalizarCertificadoBautismo.style.display =
    esCertificadoBautismo
        ? "inline-block"
        : "none";
        

// ==========================================
// MOSTRAR AVÍSAME SOLO EN EDICIONES PENDIENTES
// ==========================================

if (btnAvisarEdicion) {

    btnAvisarEdicion.style.display =
        (
            !esCalendario &&
            !esBank &&
            !esCertificadoBautismo &&
            archivo !== "instaarmybankplatinum.jpg" &&
            !esBienestar &&
            archivo !== "diplomainstaarmy.jpg" &&
            archivo !== "Etiquetacola.jpg" &&
            archivo !== "BeinTiSiete.jpg" &&
            archivo !== "instaarmy2026.jpg" &&
            archivo !== "actadenacimiento.jpg"
        )
        ? "inline-block"
        : "none";
}


        
// ==========================================
// MOSTRAR BOTÓN PERSONALIZAR ETIQUETA COLA
// ==========================================

const esEtiquetaCola =
    archivo === "Etiquetacola.jpg";

// Mostrar el botón solo para Etiqueta Cola
btnPersonalizarEtiquetaCola.style.display =
    esEtiquetaCola ? "inline-block" : "none";

// Ocultar AVÍSAME cuando sea Etiqueta Cola
if (esEtiquetaCola && btnAvisarEdicion) {
    btnAvisarEdicion.style.display = "none";
}

        
// ==========================================
// MOSTRAR ANUNCIO SOLO EN EDICIONES ESPECIALES
// ==========================================

const mostrarAnuncioEdicion = true;

anuncioVistaPrevia.hidden = !mostrarAnuncioEdicion;

const contenidoPrevia = vistaPrevia.querySelector(
    ".contenido-vista-previa"
);

if (contenidoPrevia) {
    contenidoPrevia.classList.toggle(
        "con-anuncio",
        mostrarAnuncioEdicion
    );
}

// Cargar el anuncio cuando se abra una edición especial
if (
    mostrarAnuncioEdicion &&
    !marcoAnuncioPrevia.getAttribute("src")
) {
    marcoAnuncioPrevia.src = "./anuncio-previa.html";
}

        
// ==========================================
// SEGUNDA OPORTUNIDAD - DESBLOQUEAR BOTONES
// SOLO DESPUÉS DE VER TODO EL CATÁLOGO
// ==========================================

btnPersonalizarBeinTiSiete.style.display =
    archivo === "BeinTiSiete.jpg"
        ? "inline-block"
        : "none";

const catalogoArmyCompleto = todasLasEdicionesVisitadas();

if (!catalogoArmyCompleto || oportunidadesArmy === 0) {

    
    // ==========================================
    // OCULTAR DESCARGAR HASTA VER TODO EL CATÁLOGO
    // ==========================================

    if (btnDescargar) {
        btnDescargar.style.display = "none";
    }
 
    // Ocultar botones de personalización
 const botonesPersonalizarArmy = [
  btnPersonalizarBeinTiSiete,
    btnPersonalizarBank,
    btnPersonalizarBankPlatinum,
    btnPersonalizarBienestar,
    btnPersonalizarCertificadoBautismo,
    btnPersonalizarDiploma,
    btnPersonalizarEtiquetaCola,
    btnPersonalizar2026,
    btnPersonalizarActaNacimiento
];

    botonesPersonalizarArmy.forEach((boton) => {

        if (boton) {
            boton.style.display = "none";
        }

    });

    // Ocultar botón AVÍSAME
    if (btnAvisarEdicion) {
        btnAvisarEdicion.style.display = "none";
    }

    console.log(
        "🔒 Botones bloqueados. Faltan",
        todosLosDisenos.length - edicionesVisitadasArmy.size,
        "ediciones por visitar."
    );

} else {

    console.log(
        "🔓 Catálogo completo. Botones desbloqueados."
    );

}

        vistaPrevia.classList.remove("oculta");

    });

    listaDisenos.appendChild(imagen);

});


  
// ==========================================
// ABRIR EDITOR INSTA ARMY BANK
// ==========================================

btnPersonalizarBank.addEventListener("click", () => {

    vistaPrevia.classList.add("oculta");

    document.getElementById("menu-disenos")
        .classList.add("oculta");

    abrirEditorInstaArmyBank();

});


// ==========================================
// ABRIR EDITOR INSTA ARMY BANK PLATINUM
// ==========================================

btnPersonalizarBankPlatinum.addEventListener("click", () => {

    vistaPrevia.classList.add("oculta");

    document.getElementById("menu-disenos")
        .classList.add("oculta");

    abrirEditorInstaArmyBankPlatinum();

});

 // ==========================================
// EDITOR EXCLUSIVO INSTA ARMY BANK PLATINUM
// ==========================================

const editorBankPlatinum = document.getElementById(
    "editor-instaarmybankplatinum"
);

const nombreBankPlatinum = document.getElementById(
    "nombreInstaArmyBankPlatinum"
);

const btnGenerarBankPlatinum = document.getElementById(
    "btnGenerarInstaArmyBankPlatinum"
);

const btnDescargarBankPlatinum = document.getElementById(
    "btnDescargarInstaArmyBankPlatinum"
);

const btnCerrarBankPlatinum = document.getElementById(
    "btnCerrarInstaArmyBankPlatinum"
);

const canvasBankPlatinum = document.getElementById(
    "canvasInstaArmyBankPlatinum"
);

let tarjetaBankPlatinumGenerada = false;


// ==========================================
// ABRIR EDITOR INSTA ARMY BANK PLATINUM
// ==========================================

function abrirEditorInstaArmyBankPlatinum() {

    if (!editorBankPlatinum) return;

    editorBankPlatinum.classList.remove("oculta");

    nombreBankPlatinum.value = "";

    btnDescargarBankPlatinum.style.display = "none";

    tarjetaBankPlatinumGenerada = false;

    const ctx = canvasBankPlatinum.getContext("2d");
    ctx.clearRect(
        0,
        0,
        canvasBankPlatinum.width,
        canvasBankPlatinum.height
    );

    editorBankPlatinum.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
    
// ==========================================
// EDITOR EXCLUSIVO INSTA ARMY BIENESTAR
// ==========================================

const editorBienestar = document.getElementById(
    "editor-instaarmybienestar"
);

const nombreBienestar = document.getElementById(
    "nombreInstaArmyBienestar"
);

const btnGenerarBienestar = document.getElementById(
    "btnGenerarInstaArmyBienestar"
);

const btnDescargarBienestar = document.getElementById(
    "btnDescargarInstaArmyBienestar"
);

const btnCerrarBienestar = document.getElementById(
    "btnCerrarInstaArmyBienestar"
);

const canvasBienestar = document.getElementById(
    "canvasInstaArmyBienestar"
);

let tarjetaBienestarGenerada = false;


// ==========================================
// ABRIR EDITOR INSTA ARMY BIENESTAR
// ==========================================

function abrirEditorInstaArmyBienestar() {
    // ==========================================
// GENERAR TARJETA INSTA ARMY BIENESTAR
// ==========================================

async function generarInstaArmyBienestar() {

    const nombre = nombreBienestar.value.trim();

    if (!nombre) {
        alert("💜 Escribe el nombre para tu tarjeta.");
        return;
    }

    try {

        await document.fonts.load(
            '80px "ArchivoBlackRegular"'
        );

        const plantilla = new Image();

        plantilla.src = "./instaarmybienestarplantilla.jpg";

        await plantilla.decode();

        canvasBienestar.width = plantilla.naturalWidth;
        canvasBienestar.height = plantilla.naturalHeight;

        const ctx = canvasBienestar.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasBienestar.width,
            canvasBienestar.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasBienestar.width,
            canvasBienestar.height
        );

        const ancho = canvasBienestar.width;
        const alto = canvasBienestar.height;

        // ==========================================
        // POSICIÓN DEL NOMBRE
        // ==========================================

        const x = ancho * 0.06;
        const y = alto * 0.92;
        const anchoMaximo = ancho * 0.52;

        let tamano = Math.round(ancho * 0.12);

        ctx.save();

        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.lineJoin = "round";

        ctx.font = `${tamano}px "ArchivoBlackRegular"`;

        while (
            ctx.measureText(nombre).width > anchoMaximo &&
            tamano > 28
        ) {
            tamano -= 2;
            ctx.font = `${tamano}px "ArchivoBlackRegular"`;
        }

        // Color guinda / borgoña
        ctx.fillStyle = "#7b1238";

        ctx.fillText(
            nombre,
            x,
            y,
            anchoMaximo
        );

        ctx.restore();

        tarjetaBienestarGenerada = true;

        btnDescargarBienestar.style.display = "inline-block";

    } catch (error) {

        console.error(
            "Error al generar Insta Army Bienestar:",
            error
        );

        alert(
            "No se pudo generar la tarjeta Bienestar. " +
            "Revisa la plantilla o la fuente."
        );
    }
}


 // ==========================================
 // DESCARGAR INSTA ARMY BIENESTAR
 // SISTEMA SEGUNDA OPORTUNIDAD
 // ==========================================

function descargarInstaArmyBienestar() {

    if (!tarjetaBienestarGenerada) {
        alert("Primero genera tu tarjeta Bienestar 💜");
        return;
    }

    // Comprobar que tenga una oportunidad
    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS " +
            "para crear una nueva edición especial."
        );

        return;
    }

    // Descargar la imagen personalizada
    const enlace = document.createElement("a");

    enlace.href = canvasBienestar.toDataURL(
        "image/jpeg",
        0.98
    );

    enlace.download = "InstaArmyBienestar.jpg";

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    // Registrar la oportunidad utilizada
    registrarEdicionTerminadaArmy();

}


// ==========================================
// BOTONES DEL EDITOR BIENESTAR
// ==========================================

if (btnGenerarBienestar) {
    btnGenerarBienestar.addEventListener(
        "click",
        generarInstaArmyBienestar
    );
}

if (btnDescargarBienestar) {
    btnDescargarBienestar.addEventListener(
        "click",
        descargarInstaArmyBienestar
    );
}

if (btnCerrarBienestar) {
    btnCerrarBienestar.addEventListener("click", () => {

        editorBienestar.classList.add("oculta");

        document.getElementById("menu-disenos")
            .classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

    if (
        !editorBienestar ||
        !nombreBienestar ||
        !btnDescargarBienestar ||
        !canvasBienestar
    ) {
        alert("No se encontró el editor Bienestar.");
        return;
    }

    // Mostrar editor
    editorBienestar.classList.remove("oculta");

    // Limpiar nombre anterior
    nombreBienestar.value = "";

    // Ocultar descarga hasta generar la tarjeta
    btnDescargarBienestar.style.display = "none";

    tarjetaBienestarGenerada = false;

    // Limpiar vista previa anterior
    const ctx = canvasBienestar.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvasBienestar.width,
        canvasBienestar.height
    );

    // Llevar la pantalla al editor
    editorBienestar.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

btnPersonalizarBienestar.addEventListener("click", () => {

    // Cerrar vista previa
    vistaPrevia.classList.add("oculta");

    // Ocultar menú
    document.getElementById("menu-disenos")
        .classList.add("oculta");

    // Abrir editor de bienestar
    abrirEditorInstaArmyBienestar();

});

// ==========================================
// GENERAR TARJETA PLATINUM CON NOMBRE
// ==========================================

async function generarInstaArmyBankPlatinum() {

    const nombre = nombreBankPlatinum.value.trim();

    if (!nombre) {
        alert("💜 Escribe el nombre para tu tarjeta Platinum.");
        return;
    }

    try {

        await document.fonts.load('80px "GravuraLET"');

        const plantilla = new Image();
        plantilla.src = "./instaarmybankplatinumplantilla.jpg";

        await plantilla.decode();

        canvasBankPlatinum.width = plantilla.naturalWidth;
        canvasBankPlatinum.height = plantilla.naturalHeight;

        const ctx = canvasBankPlatinum.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasBankPlatinum.width,
            canvasBankPlatinum.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasBankPlatinum.width,
            canvasBankPlatinum.height
        );

        // ==================================
        // COORDENADAS DEL NOMBRE
        // ==================================

        const ancho = canvasBankPlatinum.width;
        const alto = canvasBankPlatinum.height;

        const centroX = ancho * 0.77;
        const centroY = alto * 0.94;
        const anchoMaximo = ancho * 0.33;

        let tamano = ancho * 0.085;

        ctx.save();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";

        ctx.font = `${tamano}px "GravuraLET"`;

        while (
            ctx.measureText(nombre).width > anchoMaximo &&
            tamano > 20
        ) {
            tamano -= 2;
            ctx.font = `${tamano}px "GravuraLET"`;
        }

        // Estilo parecido al ejemplo
        ctx.fillStyle = "#f7f7f7";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = Math.max(3, tamano * 0.08);

        ctx.strokeText(
            nombre,
            centroX,
            centroY,
            anchoMaximo
        );

        ctx.fillText(
            nombre,
            centroX,
            centroY,
            anchoMaximo
        );

        ctx.restore();

        tarjetaBankPlatinumGenerada = true;
        btnDescargarBankPlatinum.style.display = "block";

    } catch (error) {

        console.error(
            "Error al generar Insta Army Bank Platinum:",
            error
        );

        alert(
            "No se pudo generar la tarjeta Platinum. " +
            "Revisa la plantilla y la fuente."
        );
    }
}


// ==========================================
// DESCARGAR INSTRUCCIONES PLATINUM
// ==========================================

function descargarInstruccionesBankPlatinum() {

    const enlace = document.createElement("a");

    enlace.href = "./instaarmybankplatinumintrucciones.jpg";
    enlace.download = "instaarmybankplatinumintrucciones.jpg";

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

}



 // ==========================================
 // DESCARGAR TARJETA PLATINUM
 // + INSTRUCCIONES
 // + SISTEMA SEGUNDA OPORTUNIDAD
 // ==========================================

function descargarInstaArmyBankPlatinum() {

    if (!tarjetaBankPlatinumGenerada) {
        alert("Primero genera tu tarjeta Platinum 💜");
        return;
    }

    // ==========================================
    // COMPROBAR OPORTUNIDADES DISPONIBLES
    // ==========================================

    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS " +
            "para crear una nueva edición especial."
        );

        return;
    }

    // ==========================================
    // DESCARGAR TARJETA PERSONALIZADA
    // ==========================================

    const enlace = document.createElement("a");

    enlace.href = canvasBankPlatinum.toDataURL(
        "image/jpeg",
        0.98
    );

    enlace.download = "InstaArmyBankPlatinum.jpg";

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    // ==========================================
    // DESCARGAR INSTRUCCIONES
    // ==========================================

    setTimeout(() => {
        descargarInstruccionesBankPlatinum();
    }, 500);

    // ==========================================
    // REGISTRAR OPORTUNIDAD UTILIZADA
    // ==========================================

    registrarEdicionTerminadaArmy();

}


// ==========================================
// BOTONES DEL EDITOR PLATINUM
// ==========================================

if (btnGenerarBankPlatinum) {
    btnGenerarBankPlatinum.addEventListener(
        "click",
        generarInstaArmyBankPlatinum
    );
}

if (btnDescargarBankPlatinum) {
    btnDescargarBankPlatinum.addEventListener(
        "click",
        descargarInstaArmyBankPlatinum
    );
}

if (btnCerrarBankPlatinum) {
    btnCerrarBankPlatinum.addEventListener("click", () => {

        editorBankPlatinum.classList.add("oculta");

        document.getElementById("menu-disenos")
            .classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

    // Botón exclusivo para personalizar Insta Army 2026
const btnPersonalizar2026 = document.createElement("button");

btnPersonalizar2026.type = "button";
btnPersonalizar2026.id = "btnPersonalizar2026";
btnPersonalizar2026.textContent = "💜 PERSONALIZAR INSTA ARMY 2026";
btnPersonalizar2026.style.display = "none";

btnPersonalizar2026.style.background = "linear-gradient(135deg, #6a0dad, #b06cff)";
btnPersonalizar2026.style.color = "#ffffff";
btnPersonalizar2026.style.border = "2px solid #e0b3ff";
btnPersonalizar2026.style.borderRadius = "14px";
btnPersonalizar2026.style.padding = "14px 18px";
btnPersonalizar2026.style.fontWeight = "bold";
btnPersonalizar2026.style.cursor = "pointer";
btnPersonalizar2026.style.boxShadow = "0 0 18px rgba(181, 102, 255, 0.35)";

btnAvisarEdicion.parentElement.insertBefore(
    btnPersonalizar2026,
    btnAvisarEdicion
);

    // ==========================================
// EDITOR EXCLUSIVO INSTA ARMY 2026
// ==========================================

const editorInstaArmy2026 = document.getElementById(
    "editor-instaarmy2026"
);

const nombreInstaArmy2026 = document.getElementById(
    "nombreInstaArmy2026"
);

const biasInstaArmy2026 = document.getElementById(
    "biasInstaArmy2026"
);

const paisInstaArmy2026 = document.getElementById(
    "paisInstaArmy2026"
);

const btnGenerarInstaArmy2026 = document.getElementById(
    "btnGenerarInstaArmy2026"
);

const btnDescargarInstaArmy2026 = document.getElementById(
    "btnDescargarInstaArmy2026"
);

const btnCerrarInstaArmy2026 = document.getElementById(
    "btnCerrarInstaArmy2026"
);

const canvasInstaArmy2026 = document.getElementById(
    "canvasInstaArmy2026"
);

let instaArmy2026Generada = false;
    // ==========================================
// ABRIR EDITOR INSTA ARMY 2026
// ==========================================

function abrirEditorInstaArmy2026() {

    if (!editorInstaArmy2026) return;

    editorInstaArmy2026.classList.remove("oculta");

    nombreInstaArmy2026.value = "";
    biasInstaArmy2026.value = "";
    paisInstaArmy2026.value = "";

    btnDescargarInstaArmy2026.style.display = "none";

    instaArmy2026Generada = false;

    editorInstaArmy2026.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
    
 // ==========================================
 // ACTIVAR BOTÓN PERSONALIZAR INSTA ARMY 2026
 // ==========================================

btnPersonalizar2026.addEventListener("click", () => {

    if (!editorInstaArmy2026) {
        alert("No se encontró el editor Insta Army 2026.");
        return;
    }

    // Cerrar vista previa
    vistaPrevia.classList.add("oculta");

    // Ocultar galería
    document.getElementById("menu-disenos")
        .classList.add("oculta");

    // Abrir editor
    abrirEditorInstaArmy2026();

});

    // ==========================================
// GENERAR INSTA ARMY 2026
// ==========================================

async function generarInstaArmy2026() {

    const nombre = nombreInstaArmy2026.value.trim();
    const bias = biasInstaArmy2026.value.trim();
    const pais = paisInstaArmy2026.value.trim();

    if (!nombre || !bias || !pais) {
        alert("💜 Escribe el nombre, bias y país.");
        return;
    }

    try {

        // Usa el MISMO nombre de familia que ya estás usando
        // en Platinum para Gravura LET Regular.ttf
        await document.fonts.load('80px "GravuraLET"');

        const plantilla = new Image();
        plantilla.src = "./instaarmy2026plantilla.jpg";

        await plantilla.decode();

        canvasInstaArmy2026.width = plantilla.naturalWidth;
        canvasInstaArmy2026.height = plantilla.naturalHeight;

        const ctx = canvasInstaArmy2026.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasInstaArmy2026.width,
            canvasInstaArmy2026.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasInstaArmy2026.width,
            canvasInstaArmy2026.height
        );

        const ancho = canvasInstaArmy2026.width;
        const alto = canvasInstaArmy2026.height;

        function dibujarTexto(texto, centerX, centerY, maxWidth, fontSize) {

            let tamano = fontSize;

            ctx.save();
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.lineJoin = "round";

            ctx.font = `${tamano}px "GravuraLET"`;

            while (
                ctx.measureText(texto).width > maxWidth &&
                tamano > 20
            ) {
                tamano -= 2;
                ctx.font = `${tamano}px "GravuraLET"`;
            }

            ctx.fillStyle = "#ffffff";
            ctx.strokeStyle = "#000000";
            ctx.lineWidth = Math.max(2, tamano * 0.045);

            ctx.shadowColor = "rgba(0,0,0,0.35)";
            ctx.shadowBlur = 8;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;

            ctx.strokeText(texto, centerX, centerY);
            ctx.fillText(texto, centerX, centerY);

            ctx.restore();
        }

       
        // ==================================
        // NOMBRE - SEGUNDA FRANJA NEGRA
        // ==================================

        dibujarTexto(
            nombre,
            ancho * 0.52,
            alto * 0.40,
            ancho * 0.42,
            ancho * 0.060
        );


        // ==========================================
        // BIAS - TERCERA FRANJA NEGRA
        // ==========================================

        ctx.save();

       ctx.translate(
    ancho * 0.55,
    alto * 0.54
);

        ctx.rotate(-11 * Math.PI / 180);

        let tamanoBias = ancho * 0.068;

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.font = `${tamanoBias}px "GravuraLET"`;

        while (
            ctx.measureText(bias).width > ancho * 0.38 &&
            tamanoBias > 18
        ) {
            tamanoBias -= 2;
            ctx.font = `${tamanoBias}px "GravuraLET"`;
        }

        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = Math.max(2, tamanoBias * 0.06);

        ctx.strokeText(bias, 0, 0);
        ctx.fillText(bias, 0, 0);

        ctx.restore();


        // ==========================================
        // PAÍS - CUARTA FRANJA NEGRA
        // ==========================================

        ctx.save();

        ctx.translate(
            ancho * 0.52,
            alto * 0.76
        );

        ctx.rotate(11 * Math.PI / 180);

        let tamanoPais = ancho * 0.068;

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.font = `${tamanoPais}px "GravuraLET"`;

        while (
            ctx.measureText(pais).width > ancho * 0.38 &&
            tamanoPais > 18
        ) {
            tamanoPais -= 2;
            ctx.font = `${tamanoPais}px "GravuraLET"`;
        }

        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = Math.max(2, tamanoPais * 0.06);

        ctx.strokeText(pais, 0, 0);
        ctx.fillText(pais, 0, 0);

        ctx.restore();

        // ==========================================
        // EDICIÓN GENERADA CORRECTAMENTE
        // ==========================================

        instaArmy2026Generada = true;
        btnDescargarInstaArmy2026.style.display = "block";

    } catch (error) {

        console.error(
            "Error al generar Insta Army 2026:",
            error
        );

        alert(
            "No se pudo generar la edición 2026. " +
            "Revisa la plantilla y la fuente."
        );
    }
}

    // ==========================================
// PREPARAR INSTA ARMY 2026 PARA TIKTOK
// ==========================================

async function prepararInstaArmy2026TikTok() {

    if (!instaArmy2026Generada) {
        alert("Primero genera tu edición 💜");
        return false;
    }

    try {

        const imagenOriginal = canvasInstaArmy2026.toDataURL(
            "image/jpeg",
            0.98
        );

        const respuestaOriginal = await fetch(imagenOriginal);
        const blobOriginal = await respuestaOriginal.blob();

        calendarioArchivo = new File(
            [blobOriginal],
            "InstaArmy2026.jpg",
            { type: "image/jpeg" }
        );

        if (calendarioURL) {
            URL.revokeObjectURL(calendarioURL);
        }

        calendarioURL = URL.createObjectURL(
            calendarioArchivo
        );

        const imagenTikTok = await crearImagenTikTokEdicion(
            imagenOriginal
        );

        const respuestaTikTok = await fetch(imagenTikTok);
        const blobTikTok = await respuestaTikTok.blob();

        archivoTikTokPreparado = new File(
            [blobTikTok],
            "InstaArmy2026-TikTok.jpg",
            { type: "image/jpeg" }
        );

        return true;

    } catch (error) {

        console.error(
            "Error preparando Insta Army 2026 para TikTok:",
            error
        );

        alert("No se pudo preparar la edición para TikTok.");
        return false;
    }
}
    
   
    
 // ==========================================
 // DESCARGAR INSTA ARMY 2026
 // ==========================================

async function descargarInstaArmy2026() {

    if (!instaArmy2026Generada) {
        alert("Primero genera tu edición 💜");
        return;
    }
 
    // ==========================================
    // SEGUNDA OPORTUNIDAD - INSTA ARMY 2026
    // ==========================================

    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS."
        );

        return;
    }

    btnDescargarInstaArmy2026.disabled = true;

    try {

        const preparado =
            await prepararInstaArmy2026TikTok();

        if (!preparado) return;

        // Activar el botón de compartir
        btnCompartirTikTok.disabled = false;

        // Abrir ventana de TikTok
        modalTikTok.classList.remove("oculta");

        mensajeTikTok.textContent =
            "💜 ¡Tu edición especial está lista! " +
            "Apóyanos compartiéndola en TikTok.";

        btnDescargaAlternativa.classList.add("oculta");

    } catch (error) {

        console.error(
            "Error descargando Insta Army 2026:",
            error
        );

        alert("No se pudo preparar la descarga.");

    } finally {

        btnDescargarInstaArmy2026.disabled = false;

    }
}

    // ==========================================
// BOTONES DEL EDITOR INSTA ARMY 2026
// ==========================================

if (btnGenerarInstaArmy2026) {
    btnGenerarInstaArmy2026.addEventListener(
        "click",
        generarInstaArmy2026
    );
}

if (btnDescargarInstaArmy2026) {
    btnDescargarInstaArmy2026.addEventListener(
        "click",
        descargarInstaArmy2026
    );
}

if (btnCerrarInstaArmy2026) {
    btnCerrarInstaArmy2026.addEventListener("click", () => {

        editorInstaArmy2026.classList.add("oculta");

        document.getElementById("menu-disenos")
            .classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// ==========================================
// ABRIR EDITOR CERTIFICADO DE BAUTISMO
// ==========================================

btnPersonalizarCertificadoBautismo.addEventListener("click", () => {

    // Cerrar la vista previa
    vistaPrevia.classList.add("oculta");

    // Ocultar menú de diseños
    document.getElementById("menu-disenos")
        .classList.add("oculta");

    // Abrir editor exclusivo del certificado
    abrirEditorCertificadoBautismo();

});

    // ==========================================
// ABRIR EDITOR CERTIFICADO DE BAUTISMO
// ==========================================

btnPersonalizarCertificadoBautismo.addEventListener("click", () => {

    // Cerrar vista previa
    vistaPrevia.classList.add("oculta");

    // Ocultar menú de diseños
    document.getElementById("menu-disenos")
        .classList.add("oculta");

    // Abrir editor del certificado
    abrirEditorCertificadoBautismo();

});
// ==========================================
// BOTÓN AVÍSAME - EDICIONES ESPECIALES
// ==========================================

if (btnAvisarEdicion) {

    btnAvisarEdicion.addEventListener("click", () => {

        if (!disenoSeleccionado) {
            alert("Primero selecciona una edición.");
            return;
        }

        // Enviar la edición seleccionada
        // al sistema de notificaciones
        window.dispatchEvent(
            new CustomEvent("solicitarAvisoEdicion", {
                detail: {
                    edicion: disenoSeleccionado
                }
            })
        );

    });


}



    // ==========================================
    // CERRAR VISTA PREVIA
    // ==========================================

    btnCerrar.addEventListener("click", () => {

        vistaPrevia.classList.add("oculta");
        imagenVistaPrevia.src = "";
        disenoSeleccionado = null;

    });



// ==========================================
// COMPARTIR Y DESCARGAR CALENDARIOS E1 - E8
// ==========================================

const modalTikTok = document.getElementById("modalCompartirTikTok");

const btnCompartirTikTok = document.getElementById("btnCompartirTikTok");

const btnDescargaAlternativa = document.getElementById("btnDescargaAlternativa");

const btnCerrarCompartir = document.getElementById("btnCerrarCompartir");

const mensajeTikTok = document.getElementById("mensajeCompartirTikTok");

let calendarioArchivo = null;
let calendarioURL = null;
    let archivoTikTokPreparado = null;


// ==========================================
// ABRIR VENTANA AL PRESIONAR DESCARGAR
// ==========================================

btnDescargar.addEventListener("click", async () => {

    if (!disenoSeleccionado) return;

    const nombreCalendario = disenoSeleccionado;

    modalTikTok.classList.remove("oculta");

    btnCompartirTikTok.disabled = true;
    btnDescargaAlternativa.classList.add("oculta");

    mensajeTikTok.textContent = "Preparando calendario...";

    calendarioArchivo = null;
    archivoTikTokPreparado = null;

    if (calendarioURL) {
        URL.revokeObjectURL(calendarioURL);
        calendarioURL = null;
    }

    try {

        const respuesta = await fetch(`./${nombreCalendario}`);

        if (!respuesta.ok) {
            throw new Error("No se encontró el calendario.");
        }

        const imagen = await respuesta.blob();

        if (disenoSeleccionado !== nombreCalendario) return;

        calendarioArchivo = new File(
            [imagen],
            nombreCalendario,
            { type: "image/jpeg" }
        );

        calendarioURL = URL.createObjectURL(imagen);
        
        // ==========================================
        // PREPARAR IMAGEN CON TEXTO PARA TIKTOK
        // ANTES DE QUE LA ARMY TOQUE COMPARTIR
        // ==========================================

        try {

            const imagenConTexto =
                await crearImagenTikTokEdicion(calendarioURL);

            const respuestaTikTok = await fetch(imagenConTexto);

            const blobTikTok = await respuestaTikTok.blob();

            archivoTikTokPreparado = new File(
                [blobTikTok],
                "EdicionesEspeciales-TikTok.jpg",
                { type: "image/jpeg" }
            );

        } catch (error) {

            console.error(
                "Error preparando imagen para TikTok:",
                error
            );

            archivoTikTokPreparado = null;

        }


        btnCompartirTikTok.disabled = false;

        mensajeTikTok.textContent =
            "Presiona COMPARTIR EN TIKTOK para " +
            "descargar tu calendario y compartirlo.";

    } catch (error) {

        console.error("Error al preparar calendario:", error);

        mensajeTikTok.textContent =
            "No se pudo preparar el calendario.";

    }

});




// ==========================================
// DESCARGAR UNA IMAGEN DESDE RUTA
// ==========================================

function descargarImagenDesdeRuta(ruta, nombreArchivo) {
    return new Promise((resolve) => {

        const enlace = document.createElement("a");

        enlace.href = ruta;
        enlace.download = nombreArchivo;

        document.body.appendChild(enlace);

        enlace.click();
        enlace.remove();

        setTimeout(resolve, 500);
    });
}


// ==========================================
// DESCARGAR CALENDARIOS E1-E8 EN 3 IMÁGENES
// 1) INSTRUCCIONES
// 2) FRENTE
// 3) REVERSO
// ==========================================

async function descargarCalendarioEnImagenes(archivoFrente) {

    const archivoReverso = reversosCalendarios[archivoFrente];

    if (!archivoReverso) {
        throw new Error(
            "No se encontró el reverso de " + archivoFrente
        );
    }

    const nombreBase = archivoFrente.replace(".jpg", "");

    // 1) Instrucciones
    await descargarImagenDesdeRuta(
        "./" + instruccionesCalendarios,
        nombreBase + "-INSTRUCCIONES.jpg"
    );

    // 2) Frente
    await descargarImagenDesdeRuta(
        "./" + archivoFrente,
        nombreBase + "-FRENTE.jpg"
    );

    // 3) Reverso
    await descargarImagenDesdeRuta(
        "./" + archivoReverso,
        nombreBase + "-REVERSO.jpg"
    );
}



// ==========================================
// EVITAR DESCARGAS SIMULTÁNEAS DE CALENDARIOS
// ==========================================

let descargaCalendarioEnCurso = false;

// ==========================================
// DESCARGAR DISEÑO SELECCIONADO
// CALENDARIOS: 3 IMÁGENES
// INSTA ARMY BANK: 2 IMÁGENES
// CERTIFICADO: 1 IMAGEN
// ==========================================

async function descargarCalendarioSeleccionado() {

    // ==========================================
    // CALENDARIOS E1-E8: 3 IMÁGENES
    // ==========================================

    if (calendarios.includes(disenoSeleccionado) &&
        calendarioArchivo &&
        calendarioArchivo.name === disenoSeleccionado) {

                // ==========================================
        // SEGUNDA OPORTUNIDAD - CALENDARIOS E1-E8
        // ==========================================

        if (!puedeCrearEdicionArmy()) {

            alert(
                "💜 Ya utilizaste tu oportunidad.\n\n" +
                "Consigue otra oportunidad con los botones BTS " +
                "para descargar otro calendario."
            );

            return;
        }
        
        // Evitar que comience otra descarga
        if (descargaCalendarioEnCurso) {
            return;
        }

        descargaCalendarioEnCurso = true;

        try {

            await descargarCalendarioEnImagenes(
                disenoSeleccionado
            );
            
            // ==========================================
            // SEGUNDA OPORTUNIDAD
            // DESCONTAR UNA POR LOS 3 ARCHIVOS
            // ==========================================

            registrarEdicionTerminadaArmy();


        } catch (error) {

            console.error(
                "Error al descargar calendario:",
                error
            );

            alert(
                "No se pudieron descargar las imágenes del calendario."
            );

        }
       
        // Permitir otra descarga cuando termine
        descargaCalendarioEnCurso = false;

        return;
    }

    // ==========================================
    // DESCARGAR IMAGEN ORIGINAL PERSONALIZADA
    // ==========================================

    if (!calendarioArchivo || !calendarioURL) return;

    
// ==========================================
// SEGUNDA OPORTUNIDAD
// EVITAR DESCARGAS REPETIDAS DE BANK
// ==========================================

if (
    calendarioArchivo.name === "InstaArmyBank.jpg" &&
    !puedeCrearEdicionArmy()
) {

    alert(
        "💜 Ya utilizaste tu oportunidad.\n\n" +
        "Consigue otra oportunidad con los botones BTS " +
        "para crear una nueva edición especial."
    );

    return;
}

    
    // ==========================================
    // PROTEGER DESCARGA DEL CERTIFICADO
    // ==========================================

    if (
        calendarioArchivo.name ===
        "CertificadodebautismoInstaarmy.jpg" &&
        !puedeCrearEdicionArmy()
    ) {
        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS."
        );
        return;
    }
   
    // ==========================================
    // SEGUNDA OPORTUNIDAD
    // PROTEGER DESCARGA INSTA ARMY 2026
    // ==========================================

    if (
        (
    calendarioArchivo.name === "InstaArmy2026.jpg" ||
    calendarioArchivo.name === "BeinTiSiete.jpg"
   ) &&
        !puedeCrearEdicionArmy()
    ) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS."
        );

        return;
    }


    const enlace = document.createElement("a");

    enlace.href = calendarioURL;
    enlace.download = calendarioArchivo.name;

    document.body.appendChild(enlace);

    enlace.click();
    enlace.remove();

     
    // ==========================================
    // SEGUNDA OPORTUNIDAD
    // CERTIFICADO DE BAUTISMO DESCARGADO
    // ==========================================

    if (
        calendarioArchivo.name ===
        "CertificadodebautismoInstaarmy.jpg"
    ) {
        registrarEdicionTerminadaArmy();
    }

   
    // ==========================================
    // SEGUNDA OPORTUNIDAD
    // REGISTRAR DESCARGA INSTA ARMY 2026
    // ==========================================

 if (
    calendarioArchivo.name === "InstaArmy2026.jpg" ||
    calendarioArchivo.name === "BeinTiSiete.jpg"
) {

    registrarEdicionTerminadaArmy();

}

    // ==========================================
    // INSTA ARMY BANK
    // INSTRUCCIONES Y REGISTRO DE OPORTUNIDAD
    // ==========================================

    if (calendarioArchivo.name === "InstaArmyBank.jpg") {

        await descargarImagenDesdeRuta(
            "./instaarmybankinstrucciones.jpg",
            "instaarmybankinstrucciones.jpg"
        );

        // Registrar que utilizó su oportunidad
        const registrada = registrarEdicionTerminadaArmy();

        if (registrada) {

            console.log(
                "💜 Primera edición terminada. " +
                "Activando Segunda Oportunidad."
            );

        }

    }


}

// ==========================================
// CREAR IMAGEN ESPECIAL PARA COMPARTIR EN TIKTOK
// ==========================================

async function crearArchivoParaTikTok() {

    if (!calendarioArchivo) return null;

    return new Promise((resolve, reject) => {

        const lector = new FileReader();

        lector.onload = () => {

            const imagen = new Image();

            imagen.onload = () => {

                const canvas = document.createElement("canvas");
                const contexto = canvas.getContext("2d");

                canvas.width = imagen.width;
                canvas.height = imagen.height;

                // Dibujar la credencial original
                contexto.drawImage(
                    imagen,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                // Caja semitransparente para el texto
                const cajaAlto = canvas.height * 0.22;
                const cajaY = (canvas.height - cajaAlto) / 2;

                contexto.fillStyle = "rgba(0, 0, 0, 0.45)";
                contexto.fillRect(
                    0,
                    cajaY,
                    canvas.width,
                    cajaAlto
                );

                // Texto grande sobre la credencial
                let tamanoFuente = Math.floor(canvas.width * 0.07);

                contexto.textAlign = "center";
                contexto.textBaseline = "middle";
                contexto.lineJoin = "round";

                function ajustarTexto(texto, anchoMaximo) {
                    contexto.font = `bold ${tamanoFuente}px Arial`;

                    while (
                        contexto.measureText(texto).width > anchoMaximo &&
                        tamanoFuente > 20
                    ) {
                        tamanoFuente--;
                        contexto.font = `bold ${tamanoFuente}px Arial`;
                    }
                }

                const texto = "QUÉ FÁCIL TENER LAS EDICIONES ESPECIALES 💜";

                ajustarTexto(texto, canvas.width * 0.88);

                contexto.strokeStyle = "#000000";
                contexto.lineWidth = Math.max(4, Math.floor(tamanoFuente * 0.12));
                contexto.fillStyle = "#ffffff";

                contexto.strokeText(
                    texto,
                    canvas.width / 2,
                    canvas.height / 2
                );

                contexto.fillText(
                    texto,
                    canvas.width / 2,
                    canvas.height / 2
                );

                canvas.toBlob((blob) => {

                    if (!blob) {
                        reject(new Error("No se pudo crear la imagen para TikTok."));
                        return;
                    }

                    const archivoTikTok = new File(
                        [blob],
                        "edicion-especial-tiktok.jpg",
                        { type: "image/jpeg" }
                    );

                    resolve(archivoTikTok);

                }, "image/jpeg", 0.95);

            };

            imagen.onerror = () => {
                reject(new Error("No se pudo leer la imagen para TikTok."));
            };

            imagen.src = lector.result;
        };

        lector.onerror = () => {
            reject(new Error("No se pudo procesar el archivo."));
        };

        lector.readAsDataURL(calendarioArchivo);

    });
}



// ==========================================
// COMPARTIR EN TIKTOK Y DESCARGAR ORIGINAL
// ==========================================

btnCompartirTikTok.addEventListener("click", () => {

    if (!calendarioArchivo) return;

    
   
    // ==========================================
    // EXCEPCIÓN CUMPLEAÑOS DE JIN 2026
    // SIN ALTERAR LAS DEMÁS EDICIONES
    // ==========================================

    const esEdicionCumpleJin =
        calendarioArchivo.name ===
        "HPDJIN2026-PERSONALIZADA.jpg";

    if (
        !esEdicionCumpleJin &&
        !puedeCrearEdicionArmy()
    ) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS."
        );

        return;
    }


    if (!archivoTikTokPreparado) {

        mensajeTikTok.textContent =
            "La imagen para TikTok todavía no está lista. " +
            "Inténtalo nuevamente.";

        return;
    }

    const puedeCompartir =
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({
            files: [archivoTikTokPreparado]
        });

    // ==========================================
    // DESCARGAR JIN SIN SEGUNDA OPORTUNIDAD
    // CONSERVAR LAS DEMÁS EDICIONES
    // ==========================================

if (esEdicionCumpleJin) {

    // Descargar felicitación personalizada de Jin
    const enlaceJin = document.createElement("a");

    enlaceJin.href = calendarioURL;
    enlaceJin.download =
        "HPDJIN2026-PERSONALIZADA.jpg";

    document.body.appendChild(enlaceJin);
    enlaceJin.click();
    enlaceJin.remove();

    // ==========================================
    // RECORDAR QUE YA SOLICITÓ LA DESCARGA
    // DE SU FELICITACIÓN DE JIN
    // ==========================================

    try {

        localStorage.setItem(
            "felicitacionJin2026Completada",
            "si"
        );

        console.log(
            "💜 Felicitación de Jin registrada."
        );

    } catch (error) {

        console.warn(
            "No se pudo guardar el progreso de Jin:",
            error
        );

    }

} else {

    // Las demás ediciones permanecen iguales
    descargarCalendarioSeleccionado();

}



    if (!puedeCompartir) {

        mensajeTikTok.textContent =
            "Tu calendario se intentó descargar, pero " +
            "este navegador no permite compartir imágenes " +
            "directamente. Puedes subirlo manualmente a TikTok.";

        btnDescargaAlternativa.classList.remove("oculta");

        return;
    }

    // IMPORTANTE:
    // Abrir compartir directamente, sin await previo
    navigator.share({
        files: [archivoTikTokPreparado],
        title: "Ediciones Especiales",
        text: "QUÉ FÁCIL TENER LAS EDICIONES ESPECIALES 💜"
    }).catch((error) => {

        if (error.name === "AbortError") return;

        console.error("Error al compartir:", error);

        mensajeTikTok.textContent =
            "No se pudo abrir el menú para compartir. " +
            "Intenta nuevamente.";

    });

});

// ==========================================
// DESCARGA ALTERNATIVA
// ==========================================

btnDescargaAlternativa.addEventListener("click", () => {

    descargarCalendarioSeleccionado();

});


// ==========================================
// CERRAR VENTANA EMERGENTE
// ==========================================

btnCerrarCompartir.addEventListener("click", () => {

    modalTikTok.classList.add("oculta");

});


// ==========================================
// EDITOR EXCLUSIVO INSTA ARMY BANK
// ==========================================

const editorBank = document.getElementById(
    "editor-instaarmybank"
);

const nombreBank = document.getElementById(
    "nombreInstaArmyBank"
);

const btnGenerarBank = document.getElementById(
    "btnGenerarInstaArmyBank"
);

const btnDescargarBank = document.getElementById(
    "btnDescargarInstaArmyBank"
);

const btnCerrarBank = document.getElementById(
    "btnCerrarInstaArmyBank"
);

const canvasBank = document.getElementById(
    "canvasInstaArmyBank"
);

let tarjetaBankGenerada = false;


// ==========================================
// ABRIR EDITOR INSTA ARMY BANK
// ==========================================

function abrirEditorInstaArmyBank() {

    if (!editorBank) return;

    editorBank.classList.remove("oculta");

    nombreBank.value = "";

    btnDescargarBank.style.display = "none";

    tarjetaBankGenerada = false;

    editorBank.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// GENERAR TARJETA CON NOMBRE
// ==========================================

async function generarInstaArmyBank() {

    const nombre = nombreBank.value.trim();

    if (!nombre) {
        alert("💜 Escribe el nombre para tu tarjeta.");
        return;
    }

    try {

        // Cargar fuente personalizada
        await document.fonts.load(
            '80px "PraysireDemo"'
        );

        // Cargar plantilla limpia
        const plantilla = new Image();

        plantilla.src = "./instaarmybankplantilla.jpg";

        await plantilla.decode();

        // Mantener las dimensiones originales
        canvasBank.width = plantilla.naturalWidth;
        canvasBank.height = plantilla.naturalHeight;

        const ctx = canvasBank.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasBank.width,
            canvasBank.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasBank.width,
            canvasBank.height
        );

        // ==================================
        // COORDENADAS DEL NOMBRE
        // ==================================

        const ancho = canvasBank.width;
        const alto = canvasBank.height;

        const centroX = ancho * 0.50;
        const centroY = alto * 0.71;

        const anchoMaximo = ancho * 0.86;

        let tamano = ancho * 0.08;

        ctx.save();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";

        // Ajustar texto al espacio disponible
        ctx.font = `${tamano}px "PraysireDemo"`;

        while (
            ctx.measureText(nombre).width > anchoMaximo &&
            tamano > 20
        ) {

            tamano -= 2;

            ctx.font = `${tamano}px "PraysireDemo"`;

        }

        // Color dorado con contorno morado
        ctx.fillStyle = "#d8b45b";
        ctx.strokeStyle = "#6f4a8b";

        ctx.lineWidth = Math.max(3, tamano * 0.075);

        ctx.strokeText(
            nombre,
            centroX,
            centroY,
            anchoMaximo
        );

        ctx.fillText(
            nombre,
            centroX,
            centroY,
            anchoMaximo
        );

        ctx.restore();

        tarjetaBankGenerada = true;

        btnDescargarBank.style.display = "block";

    } catch (error) {

        console.error(
            "Error al generar Insta Army Bank:",
            error
        );

        alert(
            "No se pudo generar la tarjeta. " +
            "Revisa la plantilla y la fuente."
        );

    }

}


// ==========================================
// IMAGEN PARA TIKTOK - EDICIONES ESPECIALES
// FUNCIONA CON TODAS LAS EDICIONES
// ==========================================

async function crearImagenTikTokEdicion(imagenOriginal, esJin = false) {

    const imagen = new Image();

    const ruta = typeof imagenOriginal === "string"
        ? imagenOriginal
        : imagenOriginal.toDataURL("image/png");

    imagen.src = ruta;

    await imagen.decode();

    const canvasTikTok = document.createElement("canvas");

    canvasTikTok.width = imagen.naturalWidth;
    canvasTikTok.height = imagen.naturalHeight;

    const ctx = canvasTikTok.getContext("2d");

    const ancho = canvasTikTok.width;
    const alto = canvasTikTok.height;

    // Dibujar la edición original
    ctx.drawImage(imagen, 0, 0, ancho, alto);

   // ==========================================
// FRANJA TIKTOK - CUMPLEAÑOS DE JIN
// ==========================================

// Jin lleva una franja más pequeña y abajo.
// Las demás ediciones permanecen iguales.

const altoFranja = esJin
    ? alto * 0.20
    : alto * 0.34;

const inicioFranja = esJin
    ? alto * 0.78
    : (alto - altoFranja) / 2;

    ctx.fillStyle = "rgba(55, 10, 80, 0.78)";
    ctx.fillRect(0, inicioFranja, ancho, altoFranja);

   const lineas = esJin
    ? [
        "Pide grat!s tu",
        "felicitación para Jin"
    ]
    : [
        "QUÉ FÁCIL TENER",
        "LAS EDICIONES",
        "ESPECIALES 💜"
    ];

    let tamano = Math.round(
        Math.min(ancho * 0.085, alto * 0.10)
    );

    const minimo = Math.max(12, Math.round(ancho * 0.025));

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";

    // Ajustar el tamaño según la imagen
    while (tamano > minimo) {

        ctx.font = `bold ${tamano}px Arial`;

        if (lineas.every(linea =>
            ctx.measureText(linea).width <= ancho * 0.90
        )) {
            break;
        }

        tamano -= 2;
    }

    ctx.font = `bold ${tamano}px Arial`;

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#350052";
    ctx.lineWidth = Math.max(3, tamano * 0.10);

    const separacion = tamano * 1.4;
    const centroY = esJin
    ? alto * 0.88
    : alto / 2;

    lineas.forEach((linea, indice) => {

        const y = centroY +
    (indice - (lineas.length - 1) / 2) * separacion;

        ctx.strokeText(linea, ancho / 2, y);
        ctx.fillText(linea, ancho / 2, y);

    });

    // Devolver una copia, sin alterar la original
    return canvasTikTok.toDataURL("image/jpeg", 0.95);

}

    

// ==========================================
// PREPARAR INSTA ARMY BANK PARA TIKTOK
// ==========================================

async function prepararTikTokInstaArmyBank() {

    if (!tarjetaBankGenerada) {
        alert("Primero genera tu tarjeta 💜");
        return false;
    }

    try {

        // Imagen original con el nombre personalizado
        const imagenOriginal = canvasBank.toDataURL(
            "image/jpeg",
            0.98
        );

        // Convertir la imagen original en archivo
        const respuestaOriginal = await fetch(imagenOriginal);
        const blobOriginal = await respuestaOriginal.blob();

        // CREAR PRIMERO EL ARCHIVO
        const nuevoArchivo = new File(
            [blobOriginal],
            "InstaArmyBank.jpg",
            { type: "image/jpeg" }
        );

        // Preparar copia con texto para TikTok
        const imagenTikTok = await crearImagenTikTokEdicion(
            imagenOriginal
        );

        const respuestaTikTok = await fetch(imagenTikTok);
        const blobTikTok = await respuestaTikTok.blob();

        const nuevoArchivoTikTok = new File(
            [blobTikTok],
            "InstaArmyBank-TikTok.jpg",
            { type: "image/jpeg" }
        );

        // Crear dirección de descarga del archivo original
        const nuevaURL = URL.createObjectURL(nuevoArchivo);

        // Limpiar la dirección anterior
        if (calendarioURL) {
            URL.revokeObjectURL(calendarioURL);
        }

        // Guardar los archivos preparados
        calendarioArchivo = nuevoArchivo;
        calendarioURL = nuevaURL;
        archivoTikTokPreparado = nuevoArchivoTikTok;

        return true;

    } catch (error) {

        console.error(
            "Error preparando Insta Army Bank para TikTok:",
            error
        );

        alert("No se pudo preparar la tarjeta para TikTok.");

        return false;

    }

}

 // ==========================================
 // DESCARGAR INSTA ARMY BANK CON TIKTOK
 // ==========================================

async function descargarInstaArmyBank() {

    if (!tarjetaBankGenerada) {
        alert("Primero genera tu tarjeta 💜");
        return;
    }
   
    // ==========================================
    // SEGUNDA OPORTUNIDAD
    // BLOQUEAR BANK SIN OPORTUNIDADES
    // ==========================================

    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS " +
            "para crear una nueva edición especial."
        );

        return;
    }

    // Evitar que se abra varias veces
    btnDescargarBank.disabled = true;

    try {

        // Preparar la tarjeta original y la de TikTok
        const preparado = await prepararTikTokInstaArmyBank();

        if (!preparado) return;

        // Mostrar ventana de TikTok existente
        modalTikTok.classList.remove("oculta");

        // Restaurar mensaje de invitación
        mensajeTikTok.textContent =
            "💜 ¡Tu edición especial está lista! " +
            "Apóyanos compartiéndola en TikTok.";

        // Ocultar descarga alternativa al abrir
        btnDescargaAlternativa.classList.add("oculta");

    } catch (error) {

        console.error(
            "Error abriendo TikTok para Insta Army Bank:",
            error
        );

        alert("No se pudo preparar tu tarjeta.");

    } finally {

        btnDescargarBank.disabled = false;

    }

}
// ==========================================
// ACTIVAR BOTÓN DESCARGAR INSTA ARMY BANK
// ==========================================

if (btnDescargarBank) {

    btnDescargarBank.addEventListener(
        "click",
        descargarInstaArmyBank
    );

}

    // ==========================================
// ACTIVAR BOTÓN GENERAR INSTA ARMY BANK
// ==========================================

if (btnGenerarBank) {

    btnGenerarBank.addEventListener(
        "click",
        generarInstaArmyBank
    );

}

    // ==========================================
// EDITOR EXCLUSIVO CERTIFICADO DE BAUTISMO
// ==========================================

const editorCertificadoBautismo = document.getElementById(
    "editor-certificado-bautismo"
);

const nombreCertificadoBautismo = document.getElementById(
    "nombreCertificadoBautismo"
);

const biasCertificadoBautismo = document.getElementById(
    "biasCertificadoBautismo"
);

const btnGenerarCertificadoBautismo = document.getElementById(
    "btnGenerarCertificadoBautismo"
);

const btnDescargarCertificadoBautismo = document.getElementById(
    "btnDescargarCertificadoBautismo"
);

const btnCerrarCertificadoBautismo = document.getElementById(
    "btnCerrarCertificadoBautismo"
);

const canvasCertificadoBautismo = document.getElementById(
    "canvasCertificadoBautismo"
);

let certificadoBautismoGenerado = false;


// ==========================================
// ABRIR EDITOR CERTIFICADO DE BAUTISMO
// ==========================================

function abrirEditorCertificadoBautismo() {

    if (!editorCertificadoBautismo) return;

    const menuDisenos = document.getElementById("menu-disenos");

    if (menuDisenos) {
        menuDisenos.classList.add("oculta");
    }

    editorCertificadoBautismo.classList.remove("oculta");

    nombreCertificadoBautismo.value = "";
    biasCertificadoBautismo.value = "";

    btnDescargarCertificadoBautismo.style.display = "none";

    certificadoBautismoGenerado = false;

    const ctx = canvasCertificadoBautismo.getContext("2d");
    ctx.clearRect(
        0,
        0,
        canvasCertificadoBautismo.width,
        canvasCertificadoBautismo.height
    );

    editorCertificadoBautismo.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ==========================================
// FIRMAS DEL CERTIFICADO DE BAUTISMO
// ==========================================

function normalizarBiasFirmaCertificado(texto) {

    const valor = String(texto || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[.\-_]/g, "")
        .replace(/\s+/g, "");

    const equivalencias = {
        // RM
        rm: "rm",
        namjoon: "rm",
        nam: "rm",
        namjonie: "rm",
        kimnamjoon: "rm",
        rapmonster: "rm",

        // JIN
        jin: "jin",
        seokjin: "jin",
        kimseokjin: "jin",
        worldwidehandsome: "jin",

        // SUGA
        suga: "suga",
        yoongi: "suga",
        minyoongi: "suga",
        agustd: "suga",

        // J-HOPE
        jhope: "jhope",
        hoseok: "jhope",
        junghoseok: "jhope",
        hobi: "jhope",

        // JIMIN
        jimin: "jimin",
        parkjimin: "jimin",
        chimchim: "jimin",
        mochi: "jimin",

        // V
        v: "v",
        taehyung: "v",
        kimtaehyung: "v",
        tae: "v",
        taetae: "v",

        // JUNGKOOK
        jungkook: "jungkook",
        jk: "jungkook",
        jeonjungkook: "jungkook",
        kookie: "jungkook",
        kook: "jungkook"
    };

    return equivalencias[valor] || valor;
}

function obtenerFirmaBiasCertificado(bias) {

    const biasNormalizado = normalizarBiasFirmaCertificado(bias);

    const firmas = {
        v: "firmav.png",
        jin: "firmajin.png",
        suga: "firmasuga.png",
        jhope: "firmajhope.png",
        jimin: "firmajimin.png",
        rm: "firmarm.png",
        jungkook: "firmajungkook.png"
    };

    return firmas[biasNormalizado] || null;
}

function cargarImagenLocal(ruta) {
    return new Promise((resolve, reject) => {
        const imagen = new Image();

        imagen.onload = () => resolve(imagen);

        imagen.onerror = () => reject(
            new Error("No se pudo cargar la imagen: " + ruta)
        );

        imagen.src = ruta;
    });
}
// ==========================================
// GENERAR CERTIFICADO DE BAUTISMO
// ==========================================

async function generarCertificadoBautismo() {

    const nombre = nombreCertificadoBautismo.value.trim();
    const bias = biasCertificadoBautismo.value.trim();

    if (!nombre) {
        alert("💜 Escribe el nombre de la persona.");
        return;
    }

    if (!bias) {
        alert("💜 Escribe el bias o padrino.");
        return;
    }

    try {

        await document.fonts.load('100px "TangoRegular"');

        const plantilla = new Image();
        plantilla.src = "./CertificadodebautismoInstaarmyplantilla.jpg";

        await plantilla.decode();

        canvasCertificadoBautismo.width = plantilla.naturalWidth;
        canvasCertificadoBautismo.height = plantilla.naturalHeight;

        const ctx = canvasCertificadoBautismo.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasCertificadoBautismo.width,
            canvasCertificadoBautismo.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasCertificadoBautismo.width,
            canvasCertificadoBautismo.height
        );

        const ancho = canvasCertificadoBautismo.width;
        const alto = canvasCertificadoBautismo.height;

        // ==========================================
        // NOMBRE GRANDE (FERNANDA)
        // ==========================================

        let tamanoNombre = Math.round(ancho * 0.12);
        const centroXNombre = ancho * 0.50;
        const centroYNombre = alto * 0.42;
        const anchoMaximoNombre = ancho * 0.74;

        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#000000";
        ctx.font = `${tamanoNombre}px "TangoRegular"`;

        while (
            ctx.measureText(nombre).width > anchoMaximoNombre &&
            tamanoNombre > 20
        ) {
            tamanoNombre -= 2;
            ctx.font = `${tamanoNombre}px "TangoRegular"`;
        }

        ctx.fillText(
            nombre,
            centroXNombre,
            centroYNombre,
            anchoMaximoNombre
        );
        ctx.restore();


        // ==========================================
        // BIAS / PADRINO (TARHYUNG)
        // ==========================================

        let tamanoBias = Math.round(ancho * 0.09);
        const centroXBias = ancho * 0.50;
        const centroYBias = alto * 0.74;
        const anchoMaximoBias = ancho * 0.48;

        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#000000";
        ctx.font = `${tamanoBias}px "TangoRegular"`;

        while (
            ctx.measureText(bias).width > anchoMaximoBias &&
            tamanoBias > 20
        ) {
            tamanoBias -= 2;
            ctx.font = `${tamanoBias}px "TangoRegular"`;
        }

        ctx.fillText(
            bias,
            centroXBias,
            centroYBias,
            anchoMaximoBias
        );
        ctx.restore();

        
        // ==========================================
        // FIRMA DEL BIAS EN EL CERTIFICADO
        // ==========================================

        const archivoFirma = obtenerFirmaBiasCertificado(bias);

        if (archivoFirma) {

            const imagenFirma = await cargarImagenLocal(
                "./" + archivoFirma
            );

            const firmaAncho = ancho * 0.23;

            const proporcionFirma =
                imagenFirma.naturalHeight / imagenFirma.naturalWidth;

            const firmaAlto = firmaAncho * proporcionFirma;

            const firmaX = ancho * 0.11;
            const firmaY = alto * 0.69 - (firmaAlto / 2);

            ctx.drawImage(
                imagenFirma,
                firmaX,
                firmaY,
                firmaAncho,
                firmaAlto
            );
        }

        certificadoBautismoGenerado = true;

        btnDescargarCertificadoBautismo.style.display = "block";

    } catch (error) {

        console.error(
            "Error al generar Certificado de Bautismo:",
            error
        );

        alert(
            "No se pudo generar el certificado. " +
            "Revisa la plantilla y la fuente."
        );

    }

}


// ==========================================
// PREPARAR CERTIFICADO PARA TIKTOK
// ==========================================

async function prepararTikTokCertificadoBautismo() {

    if (!certificadoBautismoGenerado) {
        alert("Primero genera tu certificado 💜");
        return false;
    }

    try {

        const imagenOriginal = canvasCertificadoBautismo.toDataURL(
            "image/jpeg",
            0.98
        );

        const respuestaOriginal = await fetch(imagenOriginal);
        const blobOriginal = await respuestaOriginal.blob();

        calendarioArchivo = new File(
            [blobOriginal],
            "CertificadodebautismoInstaarmy.jpg",
            { type: "image/jpeg" }
        );

        if (calendarioURL) {
            URL.revokeObjectURL(calendarioURL);
        }

        calendarioURL = URL.createObjectURL(calendarioArchivo);

        const imagenTikTok = await crearImagenTikTokEdicion(
            imagenOriginal
        );

        const respuestaTikTok = await fetch(imagenTikTok);
        const blobTikTok = await respuestaTikTok.blob();

        archivoTikTokPreparado = new File(
            [blobTikTok],
            "CertificadodebautismoInstaarmy-TikTok.jpg",
            { type: "image/jpeg" }
        );

        return true;

    } catch (error) {

        console.error(
            "Error preparando Certificado de Bautismo para TikTok:",
            error
        );

        alert("No se pudo preparar el certificado para TikTok.");

        return false;
    }

}


// ==========================================
// DESCARGAR CERTIFICADO CON TIKTOK
// ==========================================

async function descargarCertificadoBautismo() {

    if (!certificadoBautismoGenerado) {
        alert("Primero genera tu certificado 💜");
        return;
    }

    
    // ==========================================
    // SEGUNDA OPORTUNIDAD
    // PROTEGER CERTIFICADO DE BAUTISMO
    // ==========================================

    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS " +
            "para crear una nueva edición especial."
        );

        return;
    }

    btnDescargarCertificadoBautismo.disabled = true;

    try {

        const preparado = await prepararTikTokCertificadoBautismo();

        if (!preparado) return;

        modalTikTok.classList.remove("oculta");

        mensajeTikTok.textContent =
            "💜 ¡Tu edición especial está lista! " +
            "Apóyanos compartiéndola en TikTok.";

        btnDescargaAlternativa.classList.add("oculta");

    } catch (error) {

        console.error(
            "Error abriendo TikTok para Certificado de Bautismo:",
            error
        );

        alert("No se pudo preparar tu certificado.");

    } finally {

        btnDescargarCertificadoBautismo.disabled = false;

    }

}


// ==========================================
// BOTONES DEL EDITOR CERTIFICADO
// ==========================================

if (btnGenerarCertificadoBautismo) {
    btnGenerarCertificadoBautismo.addEventListener(
        "click",
        generarCertificadoBautismo
    );
}

if (btnDescargarCertificadoBautismo) {
    btnDescargarCertificadoBautismo.addEventListener(
        "click",
        descargarCertificadoBautismo
    );
}

if (btnCerrarCertificadoBautismo) {
    btnCerrarCertificadoBautismo.addEventListener("click", () => {

        editorCertificadoBautismo.classList.add("oculta");

        document.getElementById("menu-disenos")
            .classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}
    
// ==========================================
// EDITOR EXCLUSIVO DIPLOMA INSTA ARMY
// ==========================================

const editorDiplomaInstaArmy = document.getElementById(
    "editor-diploma-instaarmy"
);

const nombreDiplomaInstaArmy = document.getElementById(
    "nombreDiplomaInstaArmy"
);

const btnGenerarDiplomaInstaArmy = document.getElementById(
    "btnGenerarDiplomaInstaArmy"
);

const btnDescargarDiplomaInstaArmy = document.getElementById(
    "btnDescargarDiplomaInstaArmy"
);

const btnCerrarDiplomaInstaArmy = document.getElementById(
    "btnCerrarDiplomaInstaArmy"
);

const canvasDiplomaInstaArmy = document.getElementById(
    "canvasDiplomaInstaArmy"
);

let diplomaInstaArmyGenerado = false;


// ==========================================
// ABRIR EDITOR DEL DIPLOMA
// ==========================================

function abrirEditorDiplomaInstaArmy() {

    if (!editorDiplomaInstaArmy || !canvasDiplomaInstaArmy) {
        alert("No se encontró el editor del diploma.");
        return;
    }

    // Cerrar vista previa
    vistaPrevia.classList.add("oculta");

    // Ocultar galería
    document.getElementById("menu-disenos")
        .classList.add("oculta");

    // Mostrar editor
    editorDiplomaInstaArmy.classList.remove("oculta");

    // Limpiar datos anteriores
    nombreDiplomaInstaArmy.value = "";

    btnDescargarDiplomaInstaArmy.style.display = "none";

    diplomaInstaArmyGenerado = false;

    // Limpiar canvas anterior
    const ctx = canvasDiplomaInstaArmy.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvasDiplomaInstaArmy.width,
        canvasDiplomaInstaArmy.height
    );

    // Mostrar editor desde arriba
    editorDiplomaInstaArmy.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// ACTIVAR BOTÓN PERSONALIZAR DIPLOMA
// ==========================================

btnPersonalizarDiploma.addEventListener("click", () => {

    abrirEditorDiplomaInstaArmy();

});


// ==========================================
// CERRAR EDITOR DEL DIPLOMA
// ==========================================

if (btnCerrarDiplomaInstaArmy) {

    btnCerrarDiplomaInstaArmy.addEventListener("click", () => {

        editorDiplomaInstaArmy.classList.add("oculta");

        document.getElementById("menu-disenos")
            .classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
    
// ==========================================
// GENERAR DIPLOMA INSTA ARMY CON NOMBRE
// ==========================================

async function generarDiplomaInstaArmy() {

    const nombre = nombreDiplomaInstaArmy.value.trim();

    if (!nombre) {
        alert("💜 Escribe el nombre para tu diploma.");
        return;
    }

    try {

        // Cargar fuente personalizada
        await document.fonts.load(
            '100px "BlackerValentine"'
        );

        // Cargar plantilla limpia
        const plantilla = new Image();

        plantilla.src = "./diplomainstaarmyplantilla.jpg";

        await plantilla.decode();

        // Mantener resolución original
        canvasDiplomaInstaArmy.width = plantilla.naturalWidth;
        canvasDiplomaInstaArmy.height = plantilla.naturalHeight;

        const ctx = canvasDiplomaInstaArmy.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasDiplomaInstaArmy.width,
            canvasDiplomaInstaArmy.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasDiplomaInstaArmy.width,
            canvasDiplomaInstaArmy.height
        );

        const ancho = canvasDiplomaInstaArmy.width;
        const alto = canvasDiplomaInstaArmy.height;

        // ==========================================
        // NOMBRE DONDE APARECE JESSICA
        // ==========================================

        const centroX = ancho * 0.50;
        const posicionY = alto * 0.66;
        const anchoMaximo = ancho * 0.50;

        let tamano = Math.round(ancho * 0.095);

        ctx.save();

        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";

        ctx.fillStyle = "#ffffff";

        ctx.font = `${tamano}px "BlackerValentine"`;

        // Reducir tamaño si el nombre es largo
        while (
            ctx.measureText(nombre).width > anchoMaximo &&
            tamano > 26
        ) {

            tamano -= 2;

            ctx.font = `${tamano}px "BlackerValentine"`;

        }

        ctx.fillText(
            nombre,
            centroX,
            posicionY,
            anchoMaximo
        );

        ctx.restore();

        diplomaInstaArmyGenerado = true;

        // Mostrar diploma completo
        canvasDiplomaInstaArmy.style.display = "block";

        // Mostrar botón de descarga
        btnDescargarDiplomaInstaArmy.style.display = "block";

    } catch (error) {

        console.error(
            "Error al generar diploma:",
            error
        );

        alert(
            "No se pudo generar el diploma. " +
            "Revisa la plantilla y la fuente."
        );

    }

}


// ==========================================
// ACTIVAR BOTÓN GENERAR DIPLOMA
// ==========================================

if (btnGenerarDiplomaInstaArmy) {

    btnGenerarDiplomaInstaArmy.addEventListener(
        "click",
        generarDiplomaInstaArmy
    );

}

    
 // ==========================================
 // DESCARGAR DIPLOMA INSTA ARMY
 // SISTEMA SEGUNDA OPORTUNIDAD
 // ==========================================

function descargarDiplomaInstaArmy() {

    // Comprobar que el diploma esté generado
    if (!diplomaInstaArmyGenerado) {
        alert("Primero genera tu diploma 💜");
        return;
    }

    // Comprobar oportunidades disponibles
    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS."
        );

        return;
    }

    try {

        // Preparar imagen personalizada
        const imagenDiploma =
            canvasDiplomaInstaArmy.toDataURL(
                "image/jpeg",
                0.98
            );

        // Descargar diploma
        const enlace = document.createElement("a");

        enlace.href = imagenDiploma;
        enlace.download = "DiplomaInstaArmy.jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

        // Registrar oportunidad utilizada
        registrarEdicionTerminadaArmy();

    } catch (error) {

        console.error(
            "Error al descargar el diploma:",
            error
        );

        alert("No se pudo preparar el diploma.");

    }

}


// ==========================================
// ACTIVAR BOTÓN DESCARGAR DIPLOMA
// ==========================================

if (btnDescargarDiplomaInstaArmy) {

    btnDescargarDiplomaInstaArmy.addEventListener(
        "click",
        descargarDiplomaInstaArmy
    );

}

// ==========================================
// ABRIR EDITOR DE ETIQUETA COLA
// ==========================================

const editorEtiquetaCola = document.getElementById(
    "editor-etiqueta-cola"
);

const nombreEtiquetaCola = document.getElementById(
    "nombreEtiquetaCola"
);

const btnGenerarEtiquetaCola = document.getElementById(
    "btnGenerarEtiquetaCola"
);

const btnDescargarEtiquetaCola = document.getElementById(
    "btnDescargarEtiquetaCola"
);

const btnCerrarEtiquetaCola = document.getElementById(
    "btnCerrarEtiquetaCola"
);

const canvasEtiquetaCola = document.getElementById(
    "canvasEtiquetaCola"
);

let etiquetaColaGenerada = false;


// ==========================================
// BOTÓN PERSONALIZAR MI ETIQUETA
// ==========================================

btnPersonalizarEtiquetaCola.addEventListener("click", () => {

    if (!editorEtiquetaCola) {
        alert("No se encontró el editor de Etiqueta Cola.");
        return;
    }

    // Cerrar vista previa
    vistaPrevia.classList.add("oculta");

    // Ocultar galería
    document.getElementById("menu-disenos")
        .classList.add("oculta");

    // Mostrar editor
    editorEtiquetaCola.classList.remove("oculta");

    // Limpiar nombre anterior
    nombreEtiquetaCola.value = "";

    // Ocultar descarga
    btnDescargarEtiquetaCola.style.display = "none";

    etiquetaColaGenerada = false;

    // Limpiar imagen anterior
    const ctx = canvasEtiquetaCola.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvasEtiquetaCola.width,
        canvasEtiquetaCola.height
    );

    // Ir al editor
    editorEtiquetaCola.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ==========================================
// CERRAR EDITOR DE ETIQUETA COLA
// ==========================================

if (btnCerrarEtiquetaCola) {

    btnCerrarEtiquetaCola.addEventListener("click", () => {

        editorEtiquetaCola.classList.add("oculta");

        // Regresar a la galería
        document.getElementById("menu-disenos")
            .classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}



 // ==========================================
 // CARGAR FUENTE ORIGINAL COCA COLA
 // ==========================================

async function cargarFuenteEtiquetaCola() {

    const fuente = new FontFace(
        "CocaColaII",
        'url("./Coca%20Cola%20ii.ttf")'
    );

    await fuente.load();

    document.fonts.add(fuente);

}


 

// ==========================================
// GENERAR ETIQUETA COLA
// ==========================================

async function generarEtiquetaCola() {

    const nombre = nombreEtiquetaCola.value.trim();

    if (!nombre) {
        alert("💜 Escribe el nombre para tu etiqueta.");
        return;
    }

    try {

        await cargarFuenteEtiquetaCola();

        const plantilla = new Image();

        plantilla.src = "./Etiquetacolaplantilla.jpg";

        await plantilla.decode();

        canvasEtiquetaCola.width = plantilla.naturalWidth;
        canvasEtiquetaCola.height = plantilla.naturalHeight;

        const ctx = canvasEtiquetaCola.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasEtiquetaCola.width,
            canvasEtiquetaCola.height
        );

        ctx.drawImage(
            plantilla,
            0,
            0,
            canvasEtiquetaCola.width,
            canvasEtiquetaCola.height
        );

        const ancho = canvasEtiquetaCola.width;
        const alto = canvasEtiquetaCola.height;

        // ==========================================
        // POSICIÓN DEL NOMBRE
        // donde dice: Cecilia Curs
        // ==========================================

        const centroX = ancho * 0.78;
       const centroY = alto * 0.33;
        const anchoMaximo = ancho * 0.26;

        let tamano = ancho * 0.085;

        ctx.save();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";

        ctx.font = `${tamano}px "CocaColaII"`;

        while (
            ctx.measureText(nombre).width > anchoMaximo &&
            tamano > 18
        ) {
            tamano -= 2;
            ctx.font = `${tamano}px "CocaColaII"`;
        }

        // Estilo del nombre
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        ctx.fillText(
            nombre,
            centroX,
            centroY,
            anchoMaximo
        );

        ctx.restore();

        etiquetaColaGenerada = true;

        btnDescargarEtiquetaCola.style.display = "inline-block";

    } catch (error) {

        console.error(
            "Error al generar Etiqueta Cola:",
            error
        );

        alert(
            "No se pudo generar la etiqueta. " +
            "Revisa que existan la plantilla y la fuente."
        );
    }
}



 // ==========================================
 // DESCARGAR ETIQUETA COLA
 // SISTEMA SEGUNDA OPORTUNIDAD
 // ==========================================

function descargarEtiquetaCola() {

    if (!etiquetaColaGenerada) {
        alert("Primero genera tu etiqueta 💜");
        return;
    }

    // Comprobar oportunidades disponibles
    if (!puedeCrearEdicionArmy()) {

        alert(
            "💜 Ya utilizaste tu oportunidad.\n\n" +
            "Consigue otra oportunidad con los botones BTS."
        );

        return;
    }

    // Descargar etiqueta personalizada
    const enlace = document.createElement("a");

    enlace.href = canvasEtiquetaCola.toDataURL(
        "image/jpeg",
        0.98
    );

    enlace.download = "Etiquetacola.jpg";

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    // Registrar oportunidad utilizada
    registrarEdicionTerminadaArmy();

}


// ==========================================
// BOTONES DE ETIQUETA COLA
// ==========================================

if (btnGenerarEtiquetaCola) {
    btnGenerarEtiquetaCola.addEventListener(
        "click",
        generarEtiquetaCola
    );
}

if (btnDescargarEtiquetaCola) {
    btnDescargarEtiquetaCola.addEventListener(
        "click",
        descargarEtiquetaCola
    );
}

    
// ==========================================
// SEGUNDA OPORTUNIDAD - ACTIVAR VENTANA
// ==========================================

const modalSegundaOportunidadArmy =
    document.getElementById("modalSegundaOportunidadArmy");

const btnAceptarSegundaOportunidadArmy =
    document.getElementById("btnAceptarSegundaOportunidadArmy");

const btnCerrarSegundaOportunidadArmy =
    document.getElementById("btnCerrarSegundaOportunidadArmy");


 // ==========================================
 // SEGUNDA OPORTUNIDAD
 // MOSTRAR IMAGEN Y CAMBIAR RONDA BTS
 // ==========================================

window.addEventListener("edicionArmyTerminada", (evento) => {

    if (evento.detail.oportunidadesRestantes !== 0) {
        return;
    }

    // Si la ARMY ya participa en el juego,
    // cambiar las siete funciones de lugar
    if (juegoBTSArmyActivado) {

        avanzarRondaBTSArmy();

        console.log(
            "💜 Funciones BTS cambiadas para la nueva ronda."
        );

    }

    // Ocultar temporalmente los siete botones
    if (contenedorBotonesBTSArmy) {
        contenedorBotonesBTSArmy.classList.add("oculta");
    }

    // Mostrar nuevamente Segunda Oportunidad
    if (modalSegundaOportunidadArmy) {

        modalSegundaOportunidadArmy.classList.remove("oculta");

    }

});


// Cerrar la ventana
if (btnCerrarSegundaOportunidadArmy) {

    btnCerrarSegundaOportunidadArmy.addEventListener("click", () => {

        modalSegundaOportunidadArmy.classList.add("oculta");

    });

}


 // ==========================================
 // SEGUNDA OPORTUNIDAD
 // ACTIVAR SIETE BOTONES BTS
 // ==========================================

const contenedorBotonesBTSArmy =
    document.getElementById("contenedorBotonesBTSArmy");

// Guardar si la ARMY aceptó participar
const CLAVE_JUEGO_BTS_ARMY = "juegoSegundaOportunidadArmy";

let juegoBTSArmyActivado = false;

try {
    juegoBTSArmyActivado =
        localStorage.getItem(CLAVE_JUEGO_BTS_ARMY) === "si";
} catch (error) {
    console.warn("No se pudo recuperar el estado del juego:", error);
}

// Mostrar los siete botones únicamente si aceptó
function mostrarBotonesBTSArmy() {

    if (!contenedorBotonesBTSArmy) return;

    contenedorBotonesBTSArmy.classList.remove("oculta");
}

// Botón ACEPTAR de Segunda Oportunidad
if (btnAceptarSegundaOportunidadArmy) {

    btnAceptarSegundaOportunidadArmy.addEventListener(
        "click",
        () => {

            juegoBTSArmyActivado = true;

            try {
                localStorage.setItem(
                    CLAVE_JUEGO_BTS_ARMY,
                    "si"
                );
            } catch (error) {
                console.warn("No se pudo guardar el juego:", error);
            }

            // Cerrar la imagen Segunda Oportunidad
            modalSegundaOportunidadArmy.classList.add("oculta");

            // Mostrar los siete botones arriba
            mostrarBotonesBTSArmy();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    );
}

// Recuperar botones si la ARMY ya aceptó
if (juegoBTSArmyActivado && oportunidadesArmy === 0) {
    mostrarBotonesBTSArmy();
}

// ==========================================
// SEGUNDA OPORTUNIDAD
// DISTRIBUCIÓN ALEATORIA DE FUNCIONES BTS
// ==========================================

const CLAVE_RONDA_BTS_ARMY = "rondaBTSArmy2026";
const CLAVE_FUNCIONES_BTS_ARMY = "funcionesBTSArmy2026";

// Cada número representa una función diferente
const FUNCIONES_BTS_ARMY = [
    "smartlink1",
    "playlistSpotify",
    "crearEdicion1",
    "smartlink2",
    "crearEdicion2",
    "perfilSpotify",
    "crearEdicion3"
];

// Los siete botones en orden
const IDS_BOTONES_BTS_ARMY = [
    "btnJungkookArmy",
    "btnVArmy",
    "btnRMArmy",
    "btnSugaArmy",
    "btnJhopeArmy",
    "btnJinArmy",
    "btnJiminArmy"
];

let numeroRondaBTSArmy = 1;
let funcionesAsignadasBTSArmy = [];

// Mezclar las funciones
function mezclarFuncionesBTSArmy(funciones) {

    const mezcla = [...funciones];

    for (let i = mezcla.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

       [mezcla[i], mezcla[j]] = [mezcla[j], mezcla[i]];

    }

    return mezcla;
}

// Crear nueva distribución sin repetir
// la misma función en el mismo botón
function nuevaDistribucionBTSArmy(anterior = []) {

    let nueva;

    do {

        nueva = mezclarFuncionesBTSArmy(
            FUNCIONES_BTS_ARMY
        );

    } while (

        anterior.length === 7 &&

        nueva.some((funcion, indice) =>
            funcion === anterior[indice]
        )

    );

    return nueva;
}

// Guardar ronda y distribución
function guardarRondaBTSArmy() {

    try {

        localStorage.setItem(
            CLAVE_RONDA_BTS_ARMY,
            String(numeroRondaBTSArmy)
        );

        localStorage.setItem(
            CLAVE_FUNCIONES_BTS_ARMY,
            JSON.stringify(funcionesAsignadasBTSArmy)
        );

    } catch (error) {

        console.warn(
            "No se pudo guardar la ronda BTS:",
            error
        );

    }
}

// Recuperar ronda anterior
try {

    const rondaGuardada = Number(
        localStorage.getItem(CLAVE_RONDA_BTS_ARMY)
    );

    const funcionesGuardadas = JSON.parse(
        localStorage.getItem(CLAVE_FUNCIONES_BTS_ARMY) || "null"
    );

    if (
        Number.isInteger(rondaGuardada) &&
        rondaGuardada >= 1
    ) {
        numeroRondaBTSArmy = rondaGuardada;
    }

    if (
        Array.isArray(funcionesGuardadas) &&
        funcionesGuardadas.length === 7 &&
        new Set(funcionesGuardadas).size === 7 &&
        FUNCIONES_BTS_ARMY.every(funcion =>
            funcionesGuardadas.includes(funcion)
        )
    ) {

        funcionesAsignadasBTSArmy = funcionesGuardadas;

    }

} catch (error) {

    console.warn(
        "No se pudo recuperar la ronda BTS:",
        error
    );

}

// Primera distribución
if (funcionesAsignadasBTSArmy.length !== 7) {

    funcionesAsignadasBTSArmy =
        nuevaDistribucionBTSArmy();

    guardarRondaBTSArmy();

}

// Avanzar a la siguiente ronda
function avanzarRondaBTSArmy() {

    const distribucionAnterior = [
        ...funcionesAsignadasBTSArmy
    ];

    funcionesAsignadasBTSArmy =
        nuevaDistribucionBTSArmy(distribucionAnterior);

    numeroRondaBTSArmy++;

    guardarRondaBTSArmy();

    console.log(
        "💜 Nueva ronda BTS:",
        numeroRondaBTSArmy
    );

}

// ==========================================
// SEGUNDA OPORTUNIDAD
// BOTONES BTS QUE DESBLOQUEAN UNA EDICIÓN
// ==========================================

IDS_BOTONES_BTS_ARMY.forEach((idBoton, indice) => {

    const boton = document.getElementById(idBoton);

    if (!boton) return;

    boton.addEventListener("click", () => {

        const funcion = funcionesAsignadasBTSArmy[indice];

        const permiteCrear =
            funcion === "crearEdicion1" ||
            funcion === "crearEdicion2" ||
            funcion === "crearEdicion3";

        // Las funciones de Smartlink y Spotify
        // se conectarán en el siguiente paso.
        if (!permiteCrear) return;

        
        // ==========================================
        // SEGUNDA OPORTUNIDAD BTS
        // EVITAR PREMIOS INDEBIDOS
        // ==========================================

        if (
            !juegoBTSArmyActivado ||
            !todasLasEdicionesVisitadas()
        ) {
            return;
        }

        if (oportunidadesArmy > 0) {

            alert(
                "💜 Ya tienes una oportunidad disponible."
            );

            return;
        }


        // Entregar una sola oportunidad
        otorgarOportunidadArmy();

        // Ocultar los siete botones
        contenedorBotonesBTSArmy.classList.add("oculta");

        alert(
            "💜 ¡FELICIDADES ARMY!\n\n" +
            "Has ganado otra oportunidad para crear " +
            "una edición especial.\n\n" +
            "Elige tu edición favorita."
        );

        // Regresar al catálogo
        vistaPrevia.classList.add("oculta");

        document.getElementById("menu-disenos")
            .classList.remove("oculta");

         window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

// ==========================================
// SEGUNDA OPORTUNIDAD BTS
// ENLACES ADSTERRA Y SPOTIFY
// ==========================================

const ENLACES_BTS_ARMY = {

    smartlink1:
        "https://arwf.org/4/48f699d1ce8fdb028c5da863cb56ff61",

    smartlink2:
        "https://arwf.org/4/48f699d1ce8fdb028c5da863cb56ff61",

    playlistSpotify:
        "https://open.spotify.com/playlist/1KNdecXoqalSDlybpfWrAT?si=7T9NH7NbQ-2bkt7Rb7Cr5A&utm_source=copy-link",

    perfilSpotify:
        "https://open.spotify.com/artist/0Q5bxZh3iX6G5paIZ8h6ZC?si=Yxo_tjG5RtmbIhBQNHan6Q&utm_source=copy-link"

};

// ==========================================
// CONECTAR LOS ENLACES A LOS SIETE BOTONES
// ==========================================

IDS_BOTONES_BTS_ARMY.forEach((idBoton, indice) => {

    const boton = document.getElementById(idBoton);

    if (!boton) return;

    boton.addEventListener("click", () => {
        
        // ==========================================
        // PROTEGER ENLACES DEL JUEGO BTS
        // ==========================================

        if (
            !juegoBTSArmyActivado ||
            !todasLasEdicionesVisitadas() ||
            oportunidadesArmy !== 0
        ) {
            return;
        }


        // Identificar la función que tiene este botón
        // en la ronda actual
        const funcion = funcionesAsignadasBTSArmy[indice];

        // Buscar enlace correspondiente
        const enlace = ENLACES_BTS_ARMY[funcion];

        // Si es un botón para crear una edición,
        // no hacemos nada aquí: ya tiene su función.
        if (!enlace) return;

        // Abrir Adsterra o Spotify
        window.open(
            enlace,
            "_blank",
            "noopener,noreferrer"
        );

    });

});



 // ==========================================
 // ABRIR EDITOR CUMPLEAÑOS DE JIN 2026
 // ==========================================

document.addEventListener(
    "abrirEdicionJinEspecial",
    () => {

        const editorJin = document.getElementById(
            "editor-hpdjin2026"
        );

        const menuDisenos = document.getElementById(
            "menu-disenos"
        );

        const vistaPreviaJin = document.getElementById(
            "vista-previa"
        );

        if (!editorJin) {
            console.error("No se encontró el editor de Jin.");
            return;
        }

        // Ocultar galería y vistas previas
        if (menuDisenos) {
            menuDisenos.classList.add("oculta");
        }

        if (vistaPreviaJin) {
            vistaPreviaJin.classList.add("oculta");
        }

        // Limpiar datos anteriores
        document.getElementById("nombreHPDJin").value = "";
        document.getElementById("paisHPDJin").value = "";

        document.getElementById(
            "btnDescargarHPDJin"
        ).style.display = "none";

        const canvasJin = document.getElementById(
            "canvasHPDJin"
        );

        const ctx = canvasJin.getContext("2d");

        ctx.clearRect(
            0, 0,
            canvasJin.width,
            canvasJin.height
        );

        // Abrir editor
        editorJin.classList.remove("oculta");

        editorJin.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
);


// ==========================================
// CERRAR EDITOR CUMPLEAÑOS DE JIN
// ==========================================

const btnCerrarHPDJin = document.getElementById(
    "btnCerrarHPDJin"
);


 // ==========================================
 // CUMPLEAÑOS DE JIN 2026
 // CERRAR EDITOR SOLO SI YA COMPLETÓ
 // ==========================================

if (btnCerrarHPDJin) {

    btnCerrarHPDJin.addEventListener("click", () => {

        let jinCompletado = false;

        try {

            jinCompletado =
                localStorage.getItem(
                    "felicitacionJin2026Completada"
                ) === "si";

        } catch (error) {

            console.warn(
                "No se pudo verificar el progreso de Jin:",
                error
            );

        }

        // Impedir cerrar sin solicitar la descarga
        if (!jinCompletado) {

            alert(
                "💜 Primero personaliza y descarga " +
                "tu felicitación de cumpleaños para Jin."
            );

            return;

        }

        // Cerrar editor
        document.getElementById(
            "editor-hpdjin2026"
        ).classList.add("oculta");

        // Regresar al catálogo
        document.getElementById(
            "menu-disenos"
        ).classList.remove("oculta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


    
 // ==========================================
 // GENERAR EDICIÓN CUMPLEAÑOS DE JIN 2026
 // ==========================================

const btnGenerarHPDJin =
    document.getElementById("btnGenerarHPDJin");

const btnDescargarHPDJin =
    document.getElementById("btnDescargarHPDJin");

const canvasHPDJin =
    document.getElementById("canvasHPDJin");

let edicionJinGenerada = false;

async function generarEdicionHPDJin() {

    const nombre = document.getElementById(
        "nombreHPDJin"
    ).value.trim();

    const pais = document.getElementById(
        "paisHPDJin"
    ).value.trim();

    if (!nombre || !pais) {
        alert("💜 Escribe tu nombre y país.");
        return;
    }

    try {

        // Cargar fuente Coca Cola existente
        await cargarFuenteEtiquetaCola();

        const plantilla = new Image();
        plantilla.src = "./HPDJIN2026PLANTILLA.jpg";

        await plantilla.decode();

        canvasHPDJin.width = plantilla.naturalWidth;
        canvasHPDJin.height = plantilla.naturalHeight;

        const ctx = canvasHPDJin.getContext("2d");

        ctx.clearRect(
            0, 0,
            canvasHPDJin.width,
            canvasHPDJin.height
        );

        ctx.drawImage(
            plantilla,
            0, 0,
            canvasHPDJin.width,
            canvasHPDJin.height
        );

        const ancho = canvasHPDJin.width;
        const alto = canvasHPDJin.height;

        // ==================================
        // TEXTO PERSONALIZADO
        // ==================================
function dibujarTextoJin(texto, x, y, maximo) {

    let tamano = ancho * 0.105;

    ctx.save();

    // Ahora inicia desde la izquierda
    ctx.textAlign = "left";

    // Para que parezca apoyado sobre la línea rosa
    ctx.textBaseline = "bottom";

    ctx.lineJoin = "round";
    ctx.font = `${tamano}px "CocaColaII"`;

    while (
        ctx.measureText(texto).width > maximo &&
        tamano > 18
    ) {
        tamano -= 2;
        ctx.font = `${tamano}px "CocaColaII"`;
    }

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#ee45b3";
    ctx.lineWidth = Math.max(3, tamano * 0.07);

    ctx.strokeText(texto, x, y, maximo);
    ctx.fillText(texto, x, y, maximo);

    ctx.restore();
}
       
      
             // ==========================================
        // CUMPLEAÑOS DE JIN 2026
        // TEXTO ALINEADO DESDE LA IZQUIERDA
        // ==========================================

        // Inicio desde la orilla izquierda de la línea rosa
        const inicioTextoJin = ancho * 0.12;

        // Ancho útil de la línea para nombres largos
        const anchoTextoJin = ancho * 0.58;

      dibujarTextoJin(
    nombre,
    inicioTextoJin,
    alto * 0.695,
    anchoTextoJin
);

dibujarTextoJin(
    pais,
    inicioTextoJin,
    alto * 0.84,
    anchoTextoJin
);

        edicionJinGenerada = true;

        btnDescargarHPDJin.style.display = "inline-block";

    } catch (error) {

        console.error(
            "Error generando cumpleaños de Jin:",
            error
        );

        alert(
            "No se pudo generar la edición de Jin. " +
            "Revisa la plantilla y la fuente."
        );
    }
}

if (btnGenerarHPDJin) {
    btnGenerarHPDJin.addEventListener(
        "click",
        generarEdicionHPDJin
    );
}

 
 // ==========================================
 // DESCARGAR EDICIÓN CUMPLEAÑOS DE JIN 2026
 // PREPARAR IMAGEN PARA TIKTOK
 // ==========================================

async function descargarEdicionHPDJin() {

    if (!edicionJinGenerada) {
        alert("💜 Primero genera tu edición de Jin.");
        return;
    }

    btnDescargarHPDJin.disabled = true;

    try {

        // Obtener imagen personalizada original
        const imagenOriginal = canvasHPDJin.toDataURL(
            "image/jpeg",
            0.98
        );

        const respuestaOriginal = await fetch(imagenOriginal);
        const blobOriginal = await respuestaOriginal.blob();

        // Preparar archivo original para descargar
        const nuevoArchivo = new File(
            [blobOriginal],
            "HPDJIN2026-PERSONALIZADA.jpg",
            { type: "image/jpeg" }
        );
const imagenTikTok = await crearImagenTikTokEdicion(
    imagenOriginal,
    true
);

        const respuestaTikTok = await fetch(imagenTikTok);
        const blobTikTok = await respuestaTikTok.blob();

        const nuevoArchivoTikTok = new File(
            [blobTikTok],
            "HPDJIN2026-TIKTOK.jpg",
            { type: "image/jpeg" }
        );

        // Limpiar dirección anterior
        if (calendarioURL) {
            URL.revokeObjectURL(calendarioURL);
        }

        // Guardar archivos preparados
        calendarioArchivo = nuevoArchivo;

        calendarioURL = URL.createObjectURL(
            calendarioArchivo
        );

        archivoTikTokPreparado = nuevoArchivoTikTok;

        // Habilitar compartir
        btnCompartirTikTok.disabled = false;

        // Mostrar ventana existente de TikTok
        modalTikTok.classList.remove("oculta");

        mensajeTikTok.textContent =
            "💜 ¡Feliz cumpleaños, Jin! " +
            "Tu edición especial está lista. " +
            "¡Compártela en TikTok!";

        btnDescargaAlternativa.classList.add("oculta");

    } catch (error) {

        console.error(
            "Error al preparar la edición de Jin:",
            error
        );

        alert(
            "No se pudo preparar la edición de Jin para TikTok."
        );

    } finally {

        btnDescargarHPDJin.disabled = false;

    }

}


// ==========================================
// ACTIVAR BOTÓN DESCARGAR EDICIÓN DE JIN
// ==========================================

if (btnDescargarHPDJin) {

    btnDescargarHPDJin.addEventListener(
        "click",
        descargarEdicionHPDJin
    );

}


 // ==========================================
 // ABRIR EDITOR ACTA DE NACIMIENTO
 // ==========================================

const editorActaNacimiento =
    document.getElementById("editor-acta-nacimiento");

const nombreActaNacimiento =
    document.getElementById("nombreActaNacimiento");

const biasActaNacimiento =
    document.getElementById("biasActaNacimiento");

const fechaActaNacimiento =
    document.getElementById("fechaActaNacimiento");

const btnDescargarActaNacimiento =
    document.getElementById("btnDescargarActaNacimiento");

const canvasActaNacimiento =
    document.getElementById("canvasActaNacimiento");

let actaNacimientoGenerada = false;

// Abrir editor cuando presione PERSONALIZAR
btnPersonalizarActaNacimiento.addEventListener(
    "click",
    () => {

        if (!editorActaNacimiento) {
            alert("No se encontró el editor del Acta.");
            return;
        }

        // Cerrar vista previa
        vistaPrevia.classList.add("oculta");

        // Ocultar galería
        document.getElementById("menu-disenos")
            .classList.add("oculta");

        // Limpiar datos anteriores
        nombreActaNacimiento.value = "";
        biasActaNacimiento.value = "";
        fechaActaNacimiento.value = "";

        // Ocultar descarga hasta generar
        btnDescargarActaNacimiento.style.display = "none";

        actaNacimientoGenerada = false;

        // Limpiar canvas
        const ctx = canvasActaNacimiento.getContext("2d");

        ctx.clearRect(
            0,
            0,
            canvasActaNacimiento.width,
            canvasActaNacimiento.height
        );

        // Mostrar editor
        editorActaNacimiento.classList.remove("oculta");

        editorActaNacimiento.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
);


// ==========================================
// CERRAR EDITOR ACTA DE NACIMIENTO
// ==========================================

const btnCerrarActaNacimiento =
    document.getElementById("btnCerrarActaNacimiento");

if (btnCerrarActaNacimiento) {

    btnCerrarActaNacimiento.addEventListener(
        "click",
        () => {

            editorActaNacimiento.classList.add("oculta");

            document.getElementById("menu-disenos")
                .classList.remove("oculta");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}

 


 // ==========================================
 // GENERAR ACTA DE NACIMIENTO INSTA ARMY
 // ==========================================

const btnGenerarActaNacimiento =
    document.getElementById("btnGenerarActaNacimiento");

async function generarActaNacimiento() {

    const nombre = nombreActaNacimiento.value.trim();
    const bias = biasActaNacimiento.value.trim();
    const fecha = fechaActaNacimiento.value.trim();

    if (!nombre || !bias || !fecha) {
        alert("💜 Completa nombre, bias y fecha ARMY.");
        return;
    }

    // Aceptar únicamente un integrante de BTS
    const archivoFirma = obtenerFirmaBiasCertificado(bias);

    if (!archivoFirma) {
        alert(
            "💜 Elige solamente un bias de BTS:\n" +
            "RM, Jin, Suga, J-Hope, Jimin, V o Jungkook."
        );
        return;
    }

    actaNacimientoGenerada = false;
    btnDescargarActaNacimiento.style.display = "none";

    try {

        await document.fonts.load('80px "TangoRegular"');

        const plantilla = await cargarImagenLocal(
            "./actadenacimientoPlantilla.jpg"
        );

        canvasActaNacimiento.width = plantilla.naturalWidth;
        canvasActaNacimiento.height = plantilla.naturalHeight;

        const ctx = canvasActaNacimiento.getContext("2d");

        const ancho = canvasActaNacimiento.width;
        const alto = canvasActaNacimiento.height;

        ctx.drawImage(plantilla, 0, 0, ancho, alto);

        // Escribir con Tango Regular
        function escribirActa(texto, x, y, maximo, tamanoInicial) {

            let tamano = ancho * tamanoInicial;

            ctx.save();
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#000000";

            ctx.font = `${tamano}px "TangoRegular"`;

            while (
                ctx.measureText(texto).width > ancho * maximo &&
                tamano > ancho * 0.025
            ) {
                tamano -= 1;
                ctx.font = `${tamano}px "TangoRegular"`;
            }

            ctx.fillText(
                texto,
                ancho * x,
                alto * y,
                ancho * maximo
            );

            ctx.restore();
        }

        // NOMBRE - Laura Zerony
        escribirActa(nombre, 0.40, 0.408, 0.48, 0.060);

        // FECHA - 13 octubre 2022
        escribirActa(fecha, 0.51, 0.563, 0.39, 0.055);

        // BIAS - Jimin
        escribirActa(bias, 0.295, 0.766, 0.29, 0.090);

        // FIRMA SEGÚN EL BIAS
        const imagenFirma = await cargarImagenLocal(
            "./" + archivoFirma
        );

       // ==========================================
// FIRMA ACTA DE NACIMIENTO
// MÁS GRANDE Y MÁS ABAJO
// ==========================================

const zonaFirma = {
    x: ancho * 0.53,
    y: alto * 0.67,
    ancho: ancho * 0.36,
    alto: alto * 0.19
};

        const proporcion = Math.min(
            zonaFirma.ancho / imagenFirma.naturalWidth,
            zonaFirma.alto / imagenFirma.naturalHeight
        );

        const firmaAncho = imagenFirma.naturalWidth * proporcion;
        const firmaAlto = imagenFirma.naturalHeight * proporcion;

        ctx.drawImage(
            imagenFirma,
            zonaFirma.x + (zonaFirma.ancho - firmaAncho) / 2,
            zonaFirma.y + (zonaFirma.alto - firmaAlto) / 2,
            firmaAncho,
            firmaAlto
        );

        actaNacimientoGenerada = true;
        btnDescargarActaNacimiento.style.display = "inline-block";

    } catch (error) {

        console.error("Error generando Acta de Nacimiento:", error);

        alert(
            "No se pudo generar el Acta. " +
            "Revisa plantilla, fuente y firmas."
        );

    }
}
// ==========================================
// DESCARGAR ACTA DE NACIMIENTO
// SISTEMA SEGUNDA OPORTUNIDAD
// ==========================================

function descargarActaNacimiento() {

    if (!actaNacimientoGenerada) {
        alert("💜 Primero genera tu Acta de Nacimiento.");
        return;
    }

// ==========================================
// ACTA DE NACIMIENTO
// VERIFICAR OPORTUNIDAD DISPONIBLE
// ==========================================

if (!puedeCrearEdicionArmy()) {

    alert(
        "💜 Ya utilizaste tu oportunidad.\n\n" +
        "Consigue otra oportunidad con los botones BTS."
    );

    return;
}

    try {

        const enlace = document.createElement("a");

        enlace.href = canvasActaNacimiento.toDataURL(
            "image/jpeg",
            0.98
        );

        enlace.download = "ActaDeNacimientoInstaArmy.jpg";

        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();

 // Registrar oportunidad utilizada
registrarEdicionTerminadaArmy();

    } catch (error) {

        console.error(
            "Error al descargar el Acta de Nacimiento:",
            error
        );

        alert("No se pudo descargar el Acta.");

    }

}
// ==========================================
// COMPROBAR BOTÓN GENERAR ACTA
// ==========================================

if (btnGenerarActaNacimiento) {
    btnGenerarActaNacimiento.addEventListener(
        "click",
        generarActaNacimiento
    );
}
if (btnDescargarActaNacimiento) {
    btnDescargarActaNacimiento.addEventListener(
        "click",
        descargarActaNacimiento
    );
}
    // ==========================================
    // REGISTRAR SERVICE WORKER
    // ==========================================

    if ("serviceWorker" in navigator) {

        window.addEventListener("load", () => {

            navigator.serviceWorker.register("./sw.js")
                .catch(error => {
                    console.error("Error al registrar SW:", error);
                });

        });

    }

});






