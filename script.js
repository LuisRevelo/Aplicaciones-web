let operacion = "";
function agregarAPantalla(valor) {
    operacion = operacion + valor; // Va sumando los caracteres (Ej: "5" + "+" + "3")
    document.getElementById("pantalla").value = operacion; // Lo muestra en la pantalla
}
function limpiarPantalla() {
    operacion = ""; // Vacía la variable
    document.getElementById("pantalla").value = ""; // Limpia la pantalla visual
}
function calcularResultado() {
    if (operacion !== "") {
        let resultado = eval(operacion); 
        document.getElementById("pantalla").value = resultado; // Muestra el resultado
        operacion = resultado.toString(); // Guarda el resultado por si quieres seguir operando
    }
}