function testScope() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;

        console.log("Inside block:");
        console.log(a); // 10
        console.log(b); // 20
        console.log(c); // 30
    }

    console.log("Outside block:");
    console.log(a); //  accessible
    // console.log(b); //  error
    // console.log(c); //  error
}

testScope();