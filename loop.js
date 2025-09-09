import handler from './handler.js';
import readlineSync from 'readline-sync';

let doLoop = true;
function mainLoop(){
    do{
        handler();
        console.log("Desea realizar otra operacion? s/n");
        let respuesta = readlineSync.question();
        if(respuesta.toLowerCase() !== 's'){
            doLoop = false;
        }
    }while(doLoop)
}

export default mainLoop