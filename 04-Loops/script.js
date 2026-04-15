// For loop
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// While loop
let j = 1;
while (j <= 10) {
    console.log(j);
    j++;
}

// Do-while loop
let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 10);

// For...of loop
const arr = [1, 2, 3, 4, 5];
for (const num of arr) {
    console.log(num);
}

// For...in loop
const obj = { a: 1, b: 2, c: 3 };
for (const key in obj) {
    console.log(`${key}: ${obj[key]}`);
}