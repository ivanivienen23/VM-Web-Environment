const APILAR = "APILAR";
const SUMAR = "SUMAR";
const RESTAR = "RESTAR";
const MULTIPLICAR = "MULTIPLICAR";
const DIVIDIR = "DIVIDIR";
const GUARDAR = "GUARDAR";
const CARGAR = "CARGAR";
const IMPRIMIR = "IMPRIMIR";

class MaquinaVirtual {
  constructor(pilaDisplay, registrosDisplay, salidaDisplay) {
    this.pila = [];
    this.registros = {};
    this.instrucciones = [];
    this.contador = 0;

    this.pilaDisplay = pilaDisplay;
    this.registrosDisplay = registrosDisplay;
    this.salidaDisplay = salidaDisplay;
  }

  cargarPrograma(instrucciones) {
    this.instrucciones = instrucciones;
  }

  mostrarEstado(instr) {
    // Actualizar Pila
    this.pilaDisplay.innerHTML = ""; // Limpiamos
    if (this.pila.length === 0) {
      this.pilaDisplay.innerText = "[Vacía]";
    } else {
      // Mostramos la pila de arriba a abajo (como un stack real)
      [...this.pila].reverse().forEach(val => {
        const item = document.createElement('div');
        item.className = 'pila-item';
        item.innerText = val;
        this.pilaDisplay.appendChild(item);
      });
    }

    // Actualizar Registros
    this.registrosDisplay.innerHTML = "";
    const keys = Object.keys(this.registros);
    if (keys.length === 0) {
      this.registrosDisplay.innerText = "{Vacíos}";
    } else {
      keys.forEach(key => {
        const item = document.createElement('div');
        item.innerText = `${key}: ${this.registros[key]}`;
        this.registrosDisplay.appendChild(item);
      });
    }
  }

  // Limpia la UI antes de empezar
  resetearUI() {
    this.pilaDisplay.innerHTML = "[Vacía]";
    this.registrosDisplay.innerHTML = "{Vacíos}";
    this.salidaDisplay.innerHTML = "";
  }

  ejecutar() {
    console.log("Iniciando ejecución del programa...");
    this.resetearUI();

    for (let instr of this.instrucciones) {
      const [op, arg] = instr;
      try {
        switch (op) {
          case APILAR:
            this.pila.push(arg);
            break;
          case SUMAR:
            {
              const b = this.pila.pop();
              const a = this.pila.pop();
              if (a === undefined || b === undefined) throw new Error("Pila vacía para SUMAR");
              this.pila.push(a + b);
            }
            break;
          case RESTAR:
            {
              const b = this.pila.pop();
              const a = this.pila.pop();
              if (a === undefined || b === undefined) throw new Error("Pila vacía para RESTAR");
              this.pila.push(a - b);
            }
            break;
          case MULTIPLICAR:
            {
              const b = this.pila.pop();
              const a = this.pila.pop();
              if (a === undefined || b === undefined) throw new Error("Pila vacía para MULTIPLICAR");
              this.pila.push(a * b);
            }
            break;
          case DIVIDIR:
            {
              const b = this.pila.pop();
              const a = this.pila.pop();
              if (a === undefined || b === undefined) throw new Error("Pila vacía para DIVIDIR");
              if (b === 0) throw new Error("División por cero");
              this.pila.push(a / b);
            }
            break;
          case GUARDAR:
            {
              const valor = this.pila.pop();
              if (valor === undefined) throw new Error("Pila vacía para GUARDAR");
              this.registros[arg] = valor;
            }
            break;
          case CARGAR:
            {
              const valor = this.registros[arg];
              if (valor === undefined) throw new Error(`Registro ${arg} vacío`);
              this.pila.push(valor);
            }
            break;
          case IMPRIMIR:
            {
              const valor = this.pila.pop();
              if (valor === undefined) throw new Error("Pila vacía para IMPRIMIR");
              this.salidaDisplay.innerHTML += `> ${valor}\n`;
            }
            break;
          default:
            throw new Error(`Instrucción desconocida: ${op}`);
        }

        // Actualizamos la UI después de CADA instrucción
        this.mostrarEstado(instr);
        this.contador++;

      } catch (error) {
        // Si algo falla, lo mostramos en la salida
        this.salidaDisplay.innerHTML += `\n<strong style="color: red;">ERROR: ${error.message} (en ${instr.join(' ')})</strong>\n`;
        console.error(error);
        return;
      }
    }
    console.log("Programa finalizado.");
    this.salidaDisplay.innerHTML += `\n--- Programa finalizado ---`;
  }
}