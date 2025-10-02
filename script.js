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