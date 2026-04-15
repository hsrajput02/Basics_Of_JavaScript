let names = ["Harpal", "Rahul", "Aman"];

// Accessing elements
console.log(names[0]); // Harpal
console.log(names[1]); // Rahul
console.log(names[2]); // Aman

// Modifying elements
names[1] = "Rohit";
console.log(names); // ["Harpal", "Rohit", "Aman"]

// Adding elements
names.push("Simran");
console.log(names); // ["Harpal", "Rohit", "Aman", "Simran"]

// Removing elements
names.pop();
console.log(names); // ["Harpal", "Rohit", "Aman"]

// Length of the array
console.log(names.length); // 3

// Looping through the array
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}  

//map method
const upperCaseNames = names.map(name => name.toUpperCase());
console.log(upperCaseNames); // ["HARPAL", "ROHIT", "AMAN"]