const fraseGatti = document.getElementById("fraseGatti");
const immagineGatti = document.getElementById("immagineGatti");
const cambiaGatto = document.getElementById("cambiaGatto");
// const fraseGatti = document.querySelector("#fraseGatti");

const statusGatto = [
    100,
    101,
    102,
    103,
    404,
    500,
    303
]

fetch("https://meowfacts.herokuapp.com/").then((data) => {
    const json = data.json()
    
    json.then((a) => {
        fraseGatti.innerHTML = a.data
    });
})

let i = 0;

cambiaGatto.addEventListener("click", () => {
    immagineGatti.src = "https://http.cat/" + statusGatto[i]
    i++;
    i = i % statusGatto.length;
})