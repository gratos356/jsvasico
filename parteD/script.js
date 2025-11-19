//1. Factura de compra simple

// • Solicita el nombre de un producto, su precio y la cantidad comprada.
// • Calcula el total a pagar.
// • Muestra: "El total a pagar por [cantidad] [producto] es: [total]".

// let NombreProducto=prompt("ingrese el nombre del producto que va allevar :");

// let Precio=parseFloat(prompt("ingrese el precio del producto "+NombreProducto+" :"));

// let cantidadComprada=parseInt(prompt("ingrese cuantas unidades de "+NombreProducto+" lleva :"))

// alert("el total a pagar por "+cantidadComprada+" de "+NombreProducto+" es de "+Precio*cantidadComprada+" $")


// 2. Salario semanal

// • Solicita el número de horas trabajadas y el valor por hora.
// • Calcula el salario semanal.

// let horastrabajadas=parseInt(prompt("ingrese la cantidad de horas que trabajo esta semana :"));

// let salarioPorHora=parseInt(prompt("ingrese el salario por hora :"));

// let salarioSemanal=salarioPorHora*horastrabajadas;

// alert("el salario de esta semana por "+horastrabajadas+" horas trabajadas es de "+salarioSemanal);


// 3. Promedio de edad en un grupo

// • Solicita las edades de 4 personas.
// • Calcula el promedio de edad.

// let edad1=parseInt(prompt("ingrese la edad de la persona 1 :"));
// let edad2=parseInt(prompt("ingrese la edad de la persona 2 :"));
// let edad3=parseInt(prompt("ingrese la edad de la persona 3 :"));
// let edad4=parseInt(prompt("ingrese la edad de la persona 4 :"));

// let promedEdades=(edad1+edad2+edad3+edad4)/4;

// alert("el promedio de edades de las cuatro personas es de "+promedEdades+" años");


// 4. Consumo de gasolina

// • Solicita la cantidad de kilómetros recorridos y el consumo por kilómetro 
// (litros/km).
// • Calcula los litros totales consumidos

// let cantKilometros=parseInt(prompt("ingrese la cantidad de kilometros recorridos :"));
// let consumoPorKilometro=parseInt(prompt("ingrese cual es el consumo de combustible por kilometro :"));

// let litros=consumoPorKilometro*cantKilometros

// alert("la cantida de litros de combustible consumidos en "+cantKilometros+" kilometros fue de "+litros);


// 5. Tiempo de viaje

// • Solicita la distancia de un recorrido (km) y la velocidad promedio (km/h).
// • Calcula el tiempo estimado del viaje en horas.

// let distancia=parseInt(prompt("ingrese la cantidad de kilometros recorridos :"));

// let velocidad=parseInt(prompt("ingrese la velocidad promedio :"));

// let tiempo=distancia/velocidad;

// alert("el tiempo que le tomo recorrer "+distancia+" kilometros fue de "+tiempo+" horas");


// 6. Conversión de minutos a horas y minutos

// • Solicita un número de minutos.
// • Convierte a formato: “X horas y Y minutos”.

// let minutos=parseInt(prompt("ingrese el tiempo en minutos (m) :"))

// let horas=Math.floor(minutos/60);
// let minutosRestantes=minutos%60;

// alert(minutos+" minutos equivalen a "+horas+" horas con "+minutosRestantes+" minutos");


// 7. Cálculo de descuento simple

// • Solicita el precio de un producto.
// • Calcula el precio final con un 10% de descuento.

let precio=parseInt(prompt("ingrese el precio del producto :"));

let precioDescuento=precio-(precio*0.10);

alert("el precio final de el producto con el descuento de 10% es de "+precioDescuento);