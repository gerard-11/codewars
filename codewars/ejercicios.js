/* un heroe va al tescatebny se encuentra a 1 dragon el cual mata con 2 balas crea una funcion que retorne true o false si un numero aleatorio de da¡rGONES SE APARECE EN BAS EA LA CANTIDAD DEBALAS QUE LLEVE */

const bulletsForDragon=(bullets,dragons)=>{
      
        if(bullets>=dragons*2) {
  return true
        }else{
                return false
        }
      

}

console.log(bulletsForDragon(5,1))
console.log(bulletsForDragon(10,10))

// Nuestro equipo de fútbol ha finalizado el campeonato.

// Los resultados de los partidos de nuestro equipo se registran en una serie de cadenas de texto. Cada partido se representa mediante una cadena de texto con el formato "x:y", donde xes la puntuación de nuestro equipo y yes la puntuación de nuestro oponente.

// Por ejemplo: ["3:1", "2:2", "0:1", ...]

// Los puntos se otorgan por cada partido de la siguiente manera:

// Si x > y: 3 puntos (gana)
// Si x < y: 0 puntos (pérdida)
// Si x = y: 1 punto (empate)
// Necesitamos escribir una función que tome esta colección y devuelva el número de puntos que nuestro equipo ( x) obtuvo en el campeonato según las reglas dadas anteriormente.

// Notas:

// Nuestro equipo siempre juega 10 partidos en el campeonato.
// 0 <= x <= 4
// 0 <= y <= 4

