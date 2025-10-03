const num = 266219;

const str = String(num);

let multiplication = 1

// for (let i = 0; i < str.length; i++) {
//     multiplication *= +str[i];
// }

for (const char of str) {
    multiplication *= +char;
}

const multiplicationPow = multiplication ** 3
const result = String(multiplicationPow).slice(0, 2);
console.log(result);

// Lesson 3
// task 1

// let lang = 'ru';
let lang = 'en';
const weekDays = {
    'en': ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    'ru': ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье']
}

// option 1
// if (lang === 'ru') {
//     for (let i = 0; i < 7; i++) {
//         console.log(weekDays.ru[i]);
//     }
// } else if (lang === 'en') {
//     for (let i = 0; i < 7; i++) {
//         console.log(weekDays.en[i]);
//     }
// }

// option 2
// switch (lang) {
//     case 'ru':
//         for (let i = 0; i < 7; i++) {
//             console.log(weekDays.ru[i]);
//         }
//         break;
//     case 'en':
//         for (let i = 0; i < 7; i++) {
//             console.log(weekDays.en[i]);
//         }
//         break;
// }

// option 3
for (let i = 0; i < 7; i++) {
    console.log(weekDays[lang][i]);
}

// task 2
// const namePerson = 'Артем';
const namePerson = 'Александр';
// const namePerson = 'Петр';

const currentPerson = namePerson === 'Артем' ?
    'директор' :
    namePerson === 'Александр' ?
    'преподаватель' :
    'студент';
console.log(currentPerson)