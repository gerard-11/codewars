/*
En un pequeño pueblo la población es p0 = 1000 al inicio del año. La población aumenta regularmente un 2 por ciento por año y, además, 50 nuevos habitantes llegan a vivir al pueblo cada año.
¿Cuántos años necesita el pueblo para tener una población mayor o igual que p = 1200 habitantes?

    Al final del primer año habrá:
    1000 + 1000 * 0.02 + 50 ⇒ 1070 habitantes.

    Al final del segundo año habrá:
    1070 + 1070 * 0.02 + 50 ⇒ 1141 habitantes (el número de habitantes es un entero).

Al final del tercer año habrá:
    1141 + 1141 * 0.02 + 50 ⇒ 1213 habitantes.

    Se necesitarán 3 años completos.

    Más generalmente, dados los parámetros:
    p0: población inicial

percent: porcentaje de crecimiento anual

aug: habitantes que llegan o se van cada año

p: población objetivo (igual o superar)

La función nb_year debe retornar n, el número de años completos necesarios para que la población sea mayor o igual que p.
aug es un entero, percent es un número flotante positivo o nulo, p0 y p son enteros positivos (> 0).

Ejemplos:
    nb_year(1500, 5, 100, 5000) -> 15
nb_year(1500000, 2.5, 10000, 2000000) -> 10
Nota:
    No olvides convertir el porcentaje percent dentro del cuerpo de la función: si el parámetro es 2, debes convertirlo a 0.02.
    No hay fracciones de personas. Al final de cada año, la población es un entero: por ejemplo, 252.8 personas se redondean hacia abajo a 252.*/

function nbYear(p0, percent, aug, p) {
    let n=p0
    let years=0
  while(n<p){
      n=Math.floor( n + n * percent/100) + aug
      years++
  }
 return years
}

console.log(nbYear(1500000, 2.5, 10000, 2000000) )