let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];

function asignarTextoElemento (elemento, texto) {
    let elementoHTML =document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento () {
    let numeroDeUsuario =parseInt (document.getElementById ('valorUsuario').value);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ('p',`¡Felicidades! Has adivinado el número secreto. Lo acertaste en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById ('reiniciar').removeAttribute ('disabled');
    } else {
        //el usuario no acertó el número secreto
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento ('p', 'El número secreto es menor que ' + numeroDeUsuario);
        } else {
            asignarTextoElemento ('p', 'El número secreto es mayor que ' + numeroDeUsuario);
        }
        intentos++;
        limpiarCaja ();
    }
    return;
}

function limpiarCaja () {
    document.querySelector ('#valorUsuario').value = '';
    return;
}

function generarNumeroSecreto () {
    let numeroGenerado= Math.floor(Math.random() * 10) + 1; 
    //Si ya sorteamos todo los números del 1 al 10
    if (listaNumerosSorteados.length === 10) {
        asignarTextoElemento ('p', 'Ya no hay más números secretos por adivinar. Reinicia el juego para comenzar de nuevo.');
     } else {}
    //Si el número generado ya fue sorteado, se genera otro número
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    }  
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
}

function condicionesIniciales () {
    asignarTextoElemento ('h1', '¡Juego del número Secreto');
    asignarTextoElemento ('p', 'Ingresa un número secreto entre 1 y 10');  
    numeroSecreto = generarNumeroSecreto ();
    intentos = 1;
    return
}

function reiniciarJuego () {
    limpiarCaja ();
    condicionesIniciales ();
    document.querySelector ('#reiniciar').setAttribute ('disabled', 'true');
    return;
}

condicionesIniciales ();

