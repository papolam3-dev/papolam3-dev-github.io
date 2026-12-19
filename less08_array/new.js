let student = ["Петя", "Вася", "Артём", "Илья", "Аня", "Денис", "Оля"]
let rost = [155, 166, 170, 175, 176, 192, 175]
let sum_rost = 0
for (i = 0; i < student.length; i++) {
    console.log("Рост " + (i + 1) + " ученика = " + rost[i] + " (" + student[i] + ")");
    sum_rost = sum_rost + rost[1]
}

let ready = []
for (let i = 0; i < rost.length; i++) {
  if (rost[i] > 170) {
    ready.push({
      Имя: student[i],
      Рост: rost[i]
    });
  }
}

console.log(ready);






