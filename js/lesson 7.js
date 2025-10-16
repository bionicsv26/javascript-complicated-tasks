'use strict'

const week = [
    'Понедельник',
    'Вторник',
    'Среда',
    'Четверг',
    'Пятница',
    'Суббота',
    'Воскресенье'
]

const todayIndex = new Date().getDay()
const currentDayIndexInWeekArray = todayIndex === 0 ? 6 : todayIndex - 1

for (let i = 0; i < week.length; i++) {
    let style = '';

    if (i === 5 || i === 6) {
        style += 'font-style: italic; ';
    }

    if (i === currentDayIndexInWeekArray) {
        style += 'font-weight: bold; ';
    }

    console.log(`%c${week[i]}`, style);
}