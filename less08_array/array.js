let x = 5
console.log(x * 4);

// Массив - структура, в которой можно хранить несколько значений
let student = ["Петя", "Вася", "Артём", "Илья", "Аня", "Денис", "Оля"]
let rost = [155, 166, 170, 175, 176, 192, 175]
console.log(student);
console.log(student[1]);
console.log("Рост = " + rost[1]);
// Сумма элементов массива

let sum_rost = 0
for (i = 0; i < student.length; i++) {
    console.log("Рост " + (i + 1) + " ученика = " + rost[i] + " (" + student[i] + ")");
    sum_rost = sum_rost + rost[1]
}

console.log("---------------------------------------");
console.log("Средний рост группы: " + sum_rost / rost.length);
console.log("---------------------------------------");
student.forEach(item => console.log(item))
let ready = []
while (true) {
    if(rost[i] > 170) {
        alert("Больше 170")
    }
}






