class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

let s1 = new Student("Harpal", 20);
s1.display();

// Inheritance
class GraduateStudent extends Student {
    constructor(name, age, course) {
        super(name, age);
        this.course = course;
    }

    display() {
        super.display();
        console.log("Course:", this.course);
    }
}

let s2 = new GraduateStudent("Harpal", 20, "B.Tech");
s2.display();  

// Encapsulation
class Bank {
    constructor(balance) {
        this._balance = balance; // private-like
    }

    getBalance() {
        return this._balance;
    }
}

let acc = new Bank(1000);
console.log(acc.getBalance());

// Polymorphism
class Animal {
    speak() {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog barks");
    }
}

let d = new Dog();
d.speak();