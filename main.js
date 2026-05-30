console.log("File main.js")


// DICHIARAZIONE
const accessoConPin = prompt("Accedere con il pin");
const pinCorretto = "1234";
let isCorrect = false;


//LOGICA
if (accessoConPin === pinCorretto) {
    isCorrect = true;
}


// OUTPUT

if (isCorrect) {
    alert("Login effettuato");
} else {
    alert("PIN non valido")
}