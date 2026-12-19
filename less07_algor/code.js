// console.log("Осваиваем JavaScript");
// // Переменные
// // Типы: Числа (целые и дробные), Текст (строки и символы), Логические величины

// let value = 5.6
// console.log(typeof(value));

// let word = "пять"
// console.log(typeof(word));

// console.log(value+word);
// console.log(word*3);

// // Условия (ветвления) - учим комп выцбирать, что делать, а что нет

// console.log(5<10);

// // Логические связки И(&& (ампенсорты)), ИЛИ(||), НЕ(!)

// console.log(5 < 10 && 10 < 20);    
// console.log(!(5 < 10 ));
// let age = 30 // возраст
// let have_drive_license = true // наличие водительских прав
// // Вывести, может ли водитель управлять авто
// if (age >= 18 && have_drive_license){
//     console.log("Водитель может управлять автомобилем")
// }
// else {console.log("Водителю НЕЛЬЗЯ управлять автомобилем")}

// let povtor = 5
// // Цикл со счётчиком
// for (let i = 0; i < povtor; i++){
//     console.log("Кол-во " + i)    
// }

// // Цикл с предусловием
// while (povtor > 0){
//     console.log("Кол-во " + povtor)
//     povtor = povtor-1
// }

// Игра "Угадай число"

/*
План игры:
комп загадывает случайное число от 0 до 100
пока не угадал
юзер называет свой вариант а комп подсказывает юзеру, < или > и т.д. ,
пока не угадал (Остановка цикла)

*/

let secret_number = 88

while (true) {
    let user_number = Number(prompt("Введите свой вариант числа(от 0 до 100): "));
    if (user_number == secret_number) {
        alert("Вы угадали");
        break;
    }
    else if (user_number < seсret_number) {
        alert("Моё число больше");
    }
    else {
        alert("Моё число меньше");
    }
}

































