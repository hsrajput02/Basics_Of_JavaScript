// let and const
let name = "Harpal";
const age = 20;

// Template Literals
let message = `My name is ${name} and I am ${age} years old`;
console.log(message);

// Destructuring (Object)
let student = {
    course: "B.Tech",
    city: "Delhi"
};

let { course, city } = student;
console.log(course);
console.log(city);

// Destructuring (Array)
let numbers = [10, 20, 30];
let [a, b, c] = numbers;

console.log(a, b, c);