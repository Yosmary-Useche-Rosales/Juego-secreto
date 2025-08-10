let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asisnarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto){
    asisnarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
    document.getElementById("reiniciar").removeAttribute("disabled");
    }else{
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asisnarTextoElemento("p","El número secreto es menor")
        }else {
           asisnarTextoElemento("p","El número secreto es mayor")
        }
          intentos++;
        limpiarCaja()
    }
     return;   
}

function limpiarCaja() {
   document.querySelector("#valorUsuario").value = "";   
}

function generarNuemroSecreto(){
    let numeroGenerado =  Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros 
    if (listaNumerosSorteados.length == numeroMaximo){
        asisnarTextoElemento("p","Ya se sortearon todos los numeros posibles");
    }else{
    //si el numero generado esta incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)) {
          return generarNuemroSecreto();
        }else{
           listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
       
    }

}

function condicionesIniciales(){
asisnarTextoElemento("h1","Juego del número secreto!");
asisnarTextoElemento("p",`Indica un numero del 1 al ${numeroMaximo}`);
numeroSecreto = generarNuemroSecreto();
intentos = 1;   
}

function reiniciarJuego(){
        //limpiar caja
        limpiarCaja();
        //indicar mensaje de intervalo de numero
     //generar el numero aleatorio
     //inicializar el numero de intentos 
     condicionesIniciales();
     //deshabilitar el boton de nuevo juego
     document.querySelector("#reiniciar").setAttribute("disabled","true");

       
}
 
condicionesIniciales();

/*
function hola(){
    console.log("hola mundo");
}
hola()

function holaNombre(nombre){
    console.log(`Hola ${nombre}`);
}

holaNombre("Edward");

function dobleNumero(numero1){
    doble = 2*numero1;
    return doble;
}

resultado = dobleNumero(10);
console.log(resultado);

function promedioNumero(numero1,numero2,numero3){
    promedio = (numero1+numero2+numero3)/3;
    return promedio;
}

resultadoDePromedio = promedioNumero(4,8,2);
console.log(resultadoDePromedio);

function numeroMayor(n1,n2){
    if ( n1 > n2){
        return n1;
    }else{
        if (n1=n2){
            console.log("los numeros son iguales");
            return n1;
        }else{
            return n2;
        } 
         
    }
}
resultado= numeroMayor(10,10);
console.log(resultado);

function residuoNumero(y5){
    multiplicar =y5*y5;
    return multiplicar;
}
resultadoDeMultiplicar = residuoNumero(4);
console.log(resultadoDeMultiplicar)
*/
/*
function IndiceCorporal(peso,altura){
    let  imc = peso/altura**2;
    return imc;
}

let imcYosmary = IndiceCorporal(55,1.64);
console.log(imcYosmary);

function valorFactorial(numero){
    let factorial = 1;
    for(let i = 1 ; i <= numero ; i++) {
        factorial = factorial * i;
    }
    return factorial;
}

let fact = valorFactorial(5);
console.log(fact);

function cambiarDolaresAsoles(numero){
    let v =1*3.60
    
    return v;   
}
let valor = cambiarDolaresAsoles(5);
console.log(valor)

function areaRecticular(base,altura){
    let resultadoOperativo = base*altura;
    return resultadoOperativo;
}
let resultadoFinal = areaRecticular(5,6);
console.log(resultadoFinal);

function calcularAreyPerimetroCirculo(radio){
    let pi = 3.14;
    let area = pi*radio**2;
    let perimetro = 2*pi*radio;
    return [area,perimetro];
}

let area;
let perimetro;

[area, perimetro] = calcularAreyPerimetroCirculo(1);

console.log(area);
console.log(perimetro);

*/
