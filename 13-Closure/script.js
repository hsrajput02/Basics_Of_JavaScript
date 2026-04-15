function outerFunction() {
    let count = 0;

    function innerFunction() {
        count++;
        console.log("Count:", count);
    }

    return innerFunction;
}

// Creating closure
let counter = outerFunction();

// Calling multiple times
counter(); // 1
counter(); // 2
counter(); // 3