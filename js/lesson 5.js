// Task 1
const array = [
    '123456789',
    '234567891',
    '345678912',
    '456789123',
    '567891234',
    '678912345',
    '789123456',
]

for (let num of array) {
    if (num.startsWith('2') || num.startsWith('4')) {
        console.log(num)
    }
}

// Task 2
const arraySimpleDigits = [1];

for (let i = 2; i < 101; i++) {
    let isSimple = true
    for (let j = 2; j < i; j++) {
        if (i % j == 0) {
            isSimple = false
            break
        }
    }

    if (isSimple) {
        console.log('Число ' + i + ' простое')
        arraySimpleDigits.push(i)
    }
}
console.log(arraySimpleDigits)