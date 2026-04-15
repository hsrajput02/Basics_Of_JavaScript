function convertData() {
    // JavaScript Object
    let student = {
        name: "Harpal",
        age: 20,
        course: "B.Tech"
    };

    // Object → JSON String
    let jsonString = JSON.stringify(student);

    console.log("JSON String:", jsonString);

    // JSON String → Object
    let parsedData = JSON.parse(jsonString);

    console.log("Parsed Object:", parsedData);

    document.getElementById("output").innerHTML =
        "Name: " + parsedData.name + ", Age: " + parsedData.age;
}