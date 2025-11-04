document.addEventListener("DOMContentLoaded", () => {
  
  const editor = document.getElementById("editor");
  const btnEjecutar = document.getElementById("btn-ejecutar");
  const btnReset = document.getElementById("btn-reset");
  
  const displayPila = document.getElementById("display-pila");
  const displayRegistros = document.getElementById("display-registros");
  const displaySalida = document.getElementById("display-salida");

  const maquina = new MaquinaVirtual(displayPila, displayRegistros, displaySalida);

  function parsearCodigo(codigo) {
    const instrucciones = [];
    const lineas = codigo.split('\n'); // Divide por saltos de línea

    for (const linea of lineas) {
      const lineaLimpia = linea.trim();
      if (lineaLimpia === "" || lineaLimpia.startsWith("//")) {
        continue;
      }

      const partes = lineaLimpia.split(' ');
      const operacion = partes[0].toUpperCase();
      let argumento = partes[1];

      // Si el argumento existe, intentamos convertirlo a número
      if (argumento !== undefined) {
        const num = parseFloat(argumento);
        if (!isNaN(num)) {
          argumento = num;
        }
      }

      instrucciones.push([operacion, argumento]);
    }
    return instrucciones;
  }

  
  btnEjecutar.addEventListener("click", () => {
    const codigo = editor.value;
    
    try {
      const programa = parsearCodigo(codigo);
      
      maquina.cargarPrograma(programa);
      
      maquina.ejecutar();

    } catch (error) {
      displaySalida.innerHTML = `<strong style="color: red;">ERROR: ${error.message}</strong>`;
      console.error(error);
    }
  });

  btnReset.addEventListener("click", () => {
    maquina.pila = [];
    maquina.registros = {};
    maquina.contador = 0;
    
    maquina.resetearUI();
    displaySalida.innerHTML = "VM Reseteada.";
  });

  editor.value = `// Programa de ejemplo de tu P1
APILAR 10
APILAR 20
SUMAR
GUARDAR R1
CARGAR R1
APILAR 5
MULTIPLICAR
GUARDAR R2
CARGAR R1
APILAR 2
DIVIDIR
IMPRIMIR
CARGAR R2
IMPRIMIR
`;

  // Iniciamos la UI en estado "Vacío"
  maquina.resetearUI();
});