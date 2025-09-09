import defineOperacion from './input.js';
import { suma, resta, mult, div } from './operacion.js';

function handler() {
    let { operandos, operacion } = defineOperacion();
    let resultado;
    switch (operacion) {
        case 1:
            resultado = suma(...operandos);
            break;
        case 2:
            resultado = resta(...operandos);
            break;
        case 3:
            resultado = mult(...operandos);
            break;
        case 4:
            resultado = div(...operandos);
            break;
        default:
            console.log('Operacion no valida');
            resultado = NaN;
            return;
    }
    console.log(resultado);
}

export default handler;