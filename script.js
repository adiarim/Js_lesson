var str = 'user name'
console.log(str)

var a = 85
console.log(a)

var b = 64
console.log(b)

var h 
console.log(h)

console.log(a * str)

console.log(a < b)

console.log(b < a)

console.log('string')
console.log('number')

var a = Number(prompt('Введите сумму покупки'))
var b = 0
if (isNaN(a) || a <=0) {
    console.log ('Ошибка! Введена некорректная сумма')
} else {
 if (a < 100) { 
    b = 0
 } else if (a >= 100 && a < 500) { 
    b = 5
 } else if (a >= 500 && a < 1000) {
     b = 10
 } else { 
    b = 15
 }

 var discount = a * (b / 100)
 var final = a - discount
 var finalRounded = final.toFixed(2)
 var Fixed = a.toFixed(2)
 console.log("--- Результаты расчета скидки ---")
 console.log("Исходная сумма: $" + Fixed); 
 console.log("Размер скидки: " + b + "%"); 
 console.log("Итоговая сумма к оплате: $" + finalRounded)
}