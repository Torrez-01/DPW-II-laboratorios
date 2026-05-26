// TIPO LITERAL: Solo permite estas 3 escalas
type Escala = "C" | "F" | "K";

function convertirTemperatura(valor: number, de: Escala, a: Escala): number {
    // CELSIUS → FAHRENHEIT
    if (de === "C" && a === "F") return (valor * 9/5) + 32;
    
    // CELSIUS → KELVIN
    if (de === "C" && a === "K") return valor + 273.15;
    
    // FAHRENHEIT → CELSIUS
    if (de === "F" && a === "C") return (valor - 32) * 5/9;
    
    // FAHRENHEIT → KELVIN
    if (de === "F" && a === "K") return (valor - 32) * 5/9 + 273.15;
    
    // KELVIN → CELSIUS
    if (de === "K" && a === "C") return valor - 273.15;
    
    // KELVIN → FAHRENHEIT
    if (de === "K" && a === "F") return (valor - 273.15) * 9/5 + 32;
    
    // Misma escala
    return valor;
}

// Prueba: 25°C a multiple escalas
const tempCelsius: number = 25;
const aFahrenheit: number = convertirTemperatura(tempCelsius, "C", "F");
const aKelvin: number = convertirTemperatura(tempCelsius, "C", "K");

// Conexion con el HTML
const cajaContenedor = document.getElementById("app");

if (cajaContenedor) {
    cajaContenedor.innerHTML = `
        <h3>📊 Resultados del Calculo Termico</h3>
        <p>Temperatura base: <strong>${tempCelsius}°C</strong></p>
        <hr style="border-color: #38bdf8; margin: 10px 0;">
        <p>→ Fahrenheit: <span class="resultado">${aFahrenheit.toFixed(2)}°F</span></p>
        <p>→ Kelvin: <span class="resultado">${aKelvin.toFixed(2)}°K</span></p>
        <hr style="border-color: #38bdf8; margin: 10px 0;">
        <p style="font-size: 0.9em; color: #94a3b8;">Formulas aplicadas:</p>
        <p style="font-size: 0.8em; color: #64748b;">°F = (°C × 9/5) + 32</p>
        <p style="font-size: 0.8em; color: #64748b;">°K = °C + 273.15</p>
    `;
}