import readlineSync from 'readline-sync';

function input(valor) {
    console.log(`Ingrese ${valor}`)
    let valorLeido = readlineSync.question();
    return parseInt(valorLeido);
}

function defineOperacion() {
    let cantidad;
    do {
        cantidad = input('la cantidad de operandos (mínimo 2)');
    } while (isNaN(cantidad) || cantidad < 2);
    let operandos = [];
    for (let i = 1; i <= cantidad; i++) {
        operandos.push(input(`el ${i}° operando`));
    }
    let operacion = input('la operacion a realizar (1- suma, 2- resta, 3- mult, 4- div)');
    return { operandos, operacion };
}

export default defineOperacion;