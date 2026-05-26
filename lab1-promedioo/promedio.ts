// 1. DATOS DEL ESTUDIANTE (3 notas con tipos fijos number)
const notaTeoria: number = 75;
const pesoTeoria: number = 0.30;

const notaPractica: number = 88;
const pesoPractica: number = 0.40;

const notaProyectoFinal: number = 65;
const pesoProyectoFinal: number = 0.30;

// 2. PROCESO MATEMATICO (promedio ponderado)
const promedioPonderado: number = 
    (notaTeoria * pesoTeoria) + 
    (notaPractica * pesoPractica) + 
    (notaProyectoFinal * pesoProyectoFinal);

// 3. CONDICION PARA EVALUAR APROBACION
let estado: string;
let colorEstado: string;

if (promedioPonderado >= 61) {
    estado = "APROBADO";
    colorEstado = "#10b981"; // verde
} else {
    estado = "REPROBADO";
    colorEstado = "#ef4444"; // rojo
}

// 4. CONEXION CON EL HTML (inyectar resultado)
const cajaContenedor = document.getElementById("app");

if (cajaContenedor) {
    cajaContenedor.innerHTML = `
        <p>Nota Teoria (30%): <strong>${notaTeoria}</strong></p>
        <p>Nota Practica (40%): <strong>${notaPractica}</strong></p>
        <p>Proyecto Final (30%): <strong>${notaProyectoFinal}</strong></p>
        <hr>
        <div class="resultado">
            <p>Promedio Final: <strong>${promedioPonderado.toFixed(2)}</strong></p>
            <p style="color: ${colorEstado}; font-weight: bold; font-size: 1.2em;">${estado}</p>
        </div>
    `;
}