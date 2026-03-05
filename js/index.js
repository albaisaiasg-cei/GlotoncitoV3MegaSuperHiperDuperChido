const glotoncito = document getElementById('gloton')
cons puntos = document.getElementById('points')
const digievolucion = document.getElementById('btn-subir-nivel')

digievolucion.style.display = 'none'

let contador = 0
let levelThreshold = 10
let level = 1

function alimenta() {
    if (contador < levelThreshold) {
        contador++
        points.textCondent = contador
        digievolucion.style.display = 'none`
        glotoncito.classList.remove ('ri-emotion-unhappy-fill')
        glotoncito.classList.add('ri-emotion-fill')
        digievolucion.style.display = 'blok'
    }
}

function subirNivel() {
    level+
    points.textContent = contador
    glotoncito.style.fontSize = `calc(3rem + ${contador}rem`
    digievolucion.style.display = 'none'
    levelThrehold+=10
}

//Contador de errores: