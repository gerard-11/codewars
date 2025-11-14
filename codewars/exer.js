function isIsogram(str){
    if(str.trim() === '') return true

    let entrada=str.toLowerCase().trim()

    for(let i=0; i<entrada.length; i++){
        for(let j=i+1; j<entrada.length; j++){
            if(entrada[i]=== entrada[j]) return false
        }

    }
    return true
}
/*
console.log(isIsogram('isogram'))
console.log(isIsogram('aba'))
console.log(isIsogram(''))
*/

function isogram1(str){
    return new Set(str.toUpperCase()).size === str.length; //no permite duplicados es una estructura de datos alamcena valores unicos, aqui se compara la canidad de valores despues del new Set .size
}/*
console.log(isogram1('holaa'))*/

const findNeedle = (array) => {
    return console.log(`found the needle at position ${array.indexOf('needle')}`)
}
let newArray=["hay", "junk", undefined, "hay", "hay", "moreJunk","needle", "randomJunk"]

findNeedle(newArray)



