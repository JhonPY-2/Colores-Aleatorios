const boton = document.getElementById("boton-color");
const colorTexto = document.getElementById("color");

const arriba = document.getElementById("arriba");
const abajo = document.getElementById("abajo");


let colorArriba = "white";
let colorAbajo = "white";

function generarColorHexAleatorio() {
  let digitos = "0123456789ABCDEF";
  let colorHex = "#";
  for (let i = 0; i < 6; i++) {
    let indice = Math.floor(Math.random() * 16);
    colorHex += digitos[indice];
  }
  return colorHex;
}


boton.addEventListener("click", function () {
  colorArriba = colorAbajo;
  colorAbajo = generarColorHexAleatorio();
  colorTexto.textContent = colorAbajo;
  arriba.style.backgroundColor = colorArriba;
  abajo.style.backgroundColor = colorAbajo;
});
