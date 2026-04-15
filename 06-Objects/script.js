let student = {
    name: "Harpal",
    age: 20,
    course: "B.Tech",
    isEnrolled: true
};

// Accessing values
console.log(student.name);
console.log(student["age"]);

// Updating value
student.age = 21;

// Adding new property
student.city = "Delhi";

console.log(student);