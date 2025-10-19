'use strict'

const books = document.querySelectorAll('.book')
const body = document.querySelector('body')
const titleBook3 = books[4].querySelector('h2 a')
const adv = document.querySelector('.adv')
const liBook2 = books[0].querySelectorAll('li')
const liBook5 = books[5].querySelectorAll('li')
const ulBook6 = books[2].querySelector('ul')

books[0].before(books[1])
books[5].after(books[2])
books[4].after(books[3])

body.style.backgroundImage = "url('you-dont-know-js/image/you-dont-know-js.jpg')"

titleBook3.textContent = 'Книга 3. this и Прототипы Объектов'

adv.remove()

liBook2[9].after(liBook2[2])
liBook2[3].after(liBook2[6])
liBook2[4].before(liBook2[8])

liBook5[4].after(liBook5[2])
liBook5[7].after(liBook5[5])
liBook5[1].after(liBook5[9])

const li = document.createElement('li')
li.textContent = 'Глава 8: За пределами ES6'
ulBook6.append(li)
const liBook6 = books[2].querySelectorAll('li')
liBook6[10].after(liBook6[9])