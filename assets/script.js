function validaCorreo() {
    let cor = document.getElementById("correo").value;

    let valores = cor.split("@")

    // solo de la UTP
    let dominio = valores[1]
   // let elem = dominio.split(".")

    if (dominio != "utp.edu.pe") {
        alert("Correo invalido");
    }else{
        alert("Pertenece a la UTP")
    }
    /*if (elem.length != 3) {
        alert("Correo invalido");
    }

    if (elem[0] != "utp")
        alert("No pertenece a la UTP");

    if (elem[1] != "edu")
        alert("No pertenece a educación")

    if (elem[2] != "pe")
        alert("No es de perú");*/

    return false;
}

function saludo(){
    alert('¡Gracias por visitarnos...!')
}