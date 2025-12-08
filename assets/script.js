//funcion para calcular propina
function calcularPropina(montoCuenta, porcentajePropina) {
    let propina = montoCuenta * (porcentajePropina / 100);
    return propina;
}

// solicita datos
let montoIngresado = parseFloat(prompt("Ingresa el monto total de la cuenta:"));
let porcentajeIngresado = parseFloat(prompt("Ingresa el porcentaje de propina que deseas dejar:"));

// se invoca funcion para el monto propina
let montoPropina = calcularPropina(montoIngresado, porcentajeIngresado);

// total a pagar
let totalPagar = montoIngresado + montoPropina;

// salida de datos "boleta"
console.log("--- Resumen de la Cuenta ---");
console.log(`Monto de la cuenta: $${montoIngresado.toLocaleString("es-CL")}`);
console.log(`Propina (${porcentajeIngresado}%): $${montoPropina.toLocaleString("es-CL")}`);
console.log(`Total a pagar: $${totalPagar.toLocaleString("es-CL")}`);

alert(
    "RESUMEN BOLETA: \nCuenta: $"+montoIngresado.toLocaleString("es-CL")+ "; \nPropina: $"+montoPropina.toLocaleString("es-CL") +"; \nTOTAL: $"+totalPagar.toLocaleString("es-CL"))
// monto.toLocalString("es.CL") formatea el monto para que use el punto como separador de miles
//Así en vez de 15000 lo formatea a 15.000

