// Capturar las notas
let formulario = document.getElementById("formulario");

// Esperar por la interaccion con "submit"
formulario.addEventListener("submit", function(e){

    // Evitar que la pagina se recargue
    e.preventDefault();

    
// Capturar la nota que el usuario usa
let nota = document.getElementById("nota").value;
console.log("el valor del dato es:", nota);
nota =  parseFloat(nota)
console.log(typeof nota)


    // Captrar parrafo
    let resultado = document.getElementById("resultado");

    
// Condicional
    if(nota > 5 || nota < 0){
        resultado.textContent = "Nota invalida"
        resultado.style.color ="red"
    }else if(nota >= 3 ){ 
     resultado.textContent = "Aprobado"
     resultado.style.color = "green"
    }else{
        resultado.textContent = "Reprobado" 
        resultado.style.color = "orange"}
}
)
