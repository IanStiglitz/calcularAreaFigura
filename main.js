const inputvalor1 = document.getElementById("v1");
const inputvalor2 = document.getElementById("v2");
const outputarea = document.getElementById("resultadoArea");
const boton = document.getElementById("boton"); 
const combofigura = document.getElementById("figuras");

boton.addEventListener("click", e => {
    e.preventDefault(); 

    let v1 = parseInt(inputvalor1.value); 
    let v2 = parseInt(inputvalor2.value); 
    let figura = combofigura.value; 
    let resultadoArea; 

    switch (figura) {
        case "triangulo": 
        resultadoArea = (v1 * v2) / 2; 
        break; 

        case "rectangulo": 
        resultadoArea = v1 * v2
        break; 

        case "cuadrado": 
        resultadoArea = v1 * v1
        break; 
    }

    outputarea.value = resultadoArea; 


})
