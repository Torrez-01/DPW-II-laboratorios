// TIPO LITERAL: Solo permite estos 3 valores exactos
type EstadoAcademico = "Aprobado" | "Recuperacion" | "Reprobado";

// Datos del estudiante
const alumnoNombre: string = "Carlos Mamani";
let estadoActual: EstadoAcademico;
estadoActual = "Recuperacion";

// Variables para los estilos del badge
let colorFondo: string;
let colorTexto: string;

// Función para obtener estilos según el estado utilizando switch/case
function getEstiloPorEstado(estado: EstadoAcademico): { fondo: string; texto: string } {
    switch (estado) {
        case "Aprobado":
            return { fondo: "#10b981", texto: "white" };
        case "Recuperacion":
            return { fondo: "#eab308", texto: "white" };
        case "Reprobado":
            return { fondo: "#ef4444", texto: "white" };
        default:
            return { fondo: "#64748b", texto: "white" };
    }
}

const estilos = getEstiloPorEstado(estadoActual);
colorFondo = estilos.fondo;
colorTexto = estilos.texto;

const cajaContenedor = document.getElementById("app");

if (cajaContenedor) {
    cajaContenedor.textContent = "";

    const nombreElemento = document.createElement("p");
    nombreElemento.innerHTML = `<strong>Estudiante:</strong> ${alumnoNombre}`;

    const estadoBadge = document.createElement("div");
    estadoBadge.className = "estado-badge";
    estadoBadge.textContent = estadoActual;
    estadoBadge.style.backgroundColor = colorFondo;
    estadoBadge.style.color = colorTexto;

    cajaContenedor.appendChild(nombreElemento);
    cajaContenedor.appendChild(estadoBadge);
}