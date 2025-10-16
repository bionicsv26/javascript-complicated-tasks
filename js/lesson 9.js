'use strict'

function getHourDeclension(hours) {
    if (['1', '21'].includes(hours)) {
        return ''
    } else if (['2', '3', '22', '23'].includes(hours)) {
        return 'а'
    } else {
        return 'ов'
    }
}

function getMinuteDeclension(minutes) {
    if (['1', '21', '31', '41', '51'].includes(minutes)) {
        return 'a'
    } else if (['2', '3', '4', '22', '23', '24', '32', '33', '34', '42', '43', '44', '52', '53', '54'].includes(minutes)) {
        return 'ы'
    } else {
        return ''
    }
}

function dateTimeDetail() {
    setInterval(() => {
        const now = new Date()

        const formattedday = now.toLocaleDateString('ru-RU', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).replace('г.', 'года')

        const hours = String(now.getHours()).padStart(2, '0')
        const minutes = String(now.getMinutes()).padStart(2, '0')
        const seconds = String(now.getSeconds()).padStart(2, '0')

        console.log(`Сегодня ${formattedday}, ${hours} час${getHourDeclension(hours)} ${minutes} минут${getMinuteDeclension(minutes)} ${seconds} секунд${getMinuteDeclension(seconds)}`)
    }, 1000)



}

function dateTimeDigits() {

    setInterval(() => {
        const now = new Date();
        const formatted = now.toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }).replace(',', ' -')
        console.log(formatted)
    }, 1000)

}

dateTimeDetail()
dateTimeDigits()