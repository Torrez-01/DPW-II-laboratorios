// Funcion para validar correo institucional con dos condiciones obligatorias
function esCorreoInstitucional(correo: string): boolean {
    // Normalizar
    const c = correo.trim().toLowerCase();

    // Condicion 1: Es correo de estudiante con subdominio exacto
    const esEstudiante: boolean = c.endsWith("@est.itpm.edu.bo");

    // Condicion 2: Es correo de docente (dominio principal) — asegurar que no sea el subdominio de estudiante
    const esDocente: boolean = c.endsWith("@itpm.edu.bo") && !esEstudiante;

    // Debe cumplir UNA de las dos condiciones (OR logico)
    return esDocente || esEstudiante;
}

// Conexion con el HTML
const cajaContenedor = document.getElementById("app");
const inputEmail = document.getElementById("emailInput") as HTMLInputElement | null;
const botonValidar = document.getElementById("validateBtn");

function mostrarResultado(correo: string) {
    if (!cajaContenedor) return;
    const esValido = esCorreoInstitucional(correo);

    if (esValido) {
        cajaContenedor.innerHTML = `
            <p><strong>Correo Evaluado:</strong> ${correo}</p>
            <p class="permitido">
                <strong>Resultado de Auditoria:</strong> ✅ Acceso Permitido
            </p>
            <p>Tipo de cuenta: ${correo.trim().toLowerCase().endsWith("@est.itpm.edu.bo") ? "Estudiante" : "Docente"}</p>
        `;
    } else {
        cajaContenedor.innerHTML = `
            <p><strong>Correo Evaluado:</strong> ${correo}</p>
            <p class="rechazado">
                <strong>⚠️ ALERTA DE RECHAZO:</strong> ❌ Dominio No Válido
            </p>
            <p class="rechazado">
                El correo ingresado no pertenece al dominio institucional del ITPM.
            </p>
            <p class="rechazado">
                Dominios válidos: @itpm.edu.bo o @est.itpm.edu.bo
            </p>
        `;
    }
}

if (botonValidar && inputEmail) {
    botonValidar.addEventListener("click", () => mostrarResultado(inputEmail.value || ""));
    inputEmail.addEventListener("keydown", (e) => {
        if ((e as KeyboardEvent).key === "Enter") mostrarResultado(inputEmail.value || "");
    });
} else {
    if (cajaContenedor) {
        cajaContenedor.innerHTML = `<p class="info">Ingrese un correo y pulse "Validar".</p>`;
    }
}