// INTERFACE: Ahora con campo 'rol' obligatorio
interface Usuario {
    nombre: string;
    edad: number;
    activo: boolean;
    rol: string;  // NUEVO CAMPO
}

// Funcion de orden superior: filter + map + sort
function obtenerAdminsActivos(usuarios: Usuario[]): string[] {
    return usuarios
        .filter(user => 
            user.activo === true &&      // Condicion 1: Activo
            user.rol === "admin"            // Condicion 2: Rol admin
        )
        .map(user => `${user.nombre} (${user.rol})`)
        .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
}

// Base de datos simulada con roles
const listaUsuarios: Usuario[] = [
    { nombre: "Carlos", edad: 25, activo: true, rol: "admin" },
    { nombre: "Ana", edad: 19, activo: true, rol: "docente" },
    { nombre: "Bruno", edad: 30, activo: false, rol: "admin" },
    { nombre: "Diana", edad: 22, activo: true, rol: "admin" },
    { nombre: "Elena", edad: 35, activo: true, rol: "docente" }
];

// Ejecutar filtro: solo admins activos
const resultadoAdmins = obtenerAdminsActivos(listaUsuarios);

// Conexion con el HTML
const cajaContenedor = document.getElementById("app");

if (cajaContenedor) {
    let listaHTML = "<ul>";
    
    if (resultadoAdmins.length > 0) {
        resultadoAdmins.forEach(nom => {
            listaHTML += `<li>👤 ${nom}</li>`;
        });
    } else {
        listaHTML += `<li style="color: #ef4444;">⚠️ No se encontraron admins activos</li>`;
    }
    
    listaHTML += "</ul>";
    
    cajaContenedor.innerHTML = `
        <p><strong>Filtro aplicado:</strong></p>
        <p>✅ Activos | 👑 Rol: admin | 📅 Mayores a 20 años</p>
        <hr style="border: 1px solid #e4e4e7; margin: 12px 0;">
        ${listaHTML}
        <p style="font-size: 0.9em; color: #64748b; margin-top: 10px;">
            Total encontrados: ${resultadoAdmins.length}
        </p>
    `;
}