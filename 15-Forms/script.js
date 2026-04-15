let form = document.getElementById("userForm");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // prevent page reload

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    // Log data in console
    console.log("Name:", name);
    console.log("Email:", email);

    // Show on page
    document.getElementById("output").innerHTML =
        "Name: " + name + "<br>Email: " + email;
});