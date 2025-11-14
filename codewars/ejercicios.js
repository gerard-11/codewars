/* un heroe va al tescatebny se encuentra a 1 dragon el cual mata con 2 balas crea una funcion que retorne true o false si un numero aleatorio de dragones SE APARECE EN BAS EA LA CANTIDAD DEBALAS QUE LLEVE */

const bulletsForDragon=(bullets,dragons)=> bullets >= dragons * 2

/*console.log(bulletsForDragon(5,1))
console.log(bulletsForDragon(10,10))*/

/* Nuestro equipo de fútbol ha finalizado el campeonato.
Los resultados de los partidos de nuestro equipo se registran en una serie de cadenas de texto. Cada partido se representa mediante una cadena de texto con el formato "x:y", donde xes la puntuación de nuestro equipo y yes la puntuación de nuestro oponente.
 Por ejemplo: ["3:1", "2:2", "0:1", ...Los puntos se otorgan por cada partido de la siguiente manera
 Si x > y: 3 puntos (gan
 Six < y: 0 puntos (pérdid
 Si x = y: 1 punto (empat
 Necesitamos escribir una función que tome esta colección y devuelva el número de puntos que nuestro equipo ( x) obtuvo en el campeonato según las reglas dadas anteriormente.
Notas:
Nuestro equipo siempre juega 10 partidos en el campeonato.
0 <= x <= 4
0 <= y <= 4*/


const puntosTotales=array=>array.map(item=>Number(item.split(':')[0])).reduce((acc,b)=> acc+b)

const listaDePartidos=['3:1', '2:0','2:1', '5:4','3:2','3:1', '2:0','2:1', '5:4','3:2']

console.log('puntos totales de temporada:',puntosTotales(listaDePartidos))

function noSpace(x){
    return x.replaceAll(' ', '') //cambia todas las coincidencias por la 2da que le pases
}

/*console.log(noSpace("8aaaaa dddd r     ") )*/
/**/
const toJadenCased=(str)=>{
    return str.split(' ').map(item=>item.charAt(0).toUpperCase()+item.slice(1)).join(' ')
}
/*console.log(toJadenCased('lista de partidos'))*/

const suma=(a,b)=>{
    const min=Math.min(a,b) //saca el numero menos
    const max=Math.max(a,b)//saca el numero mayor
    let sum=0
    for(let i= min; i<=max;i++){
        sum+=i
    }
    return sum
}
console.log(suma(0,-1))
console.log(suma(50,50))

