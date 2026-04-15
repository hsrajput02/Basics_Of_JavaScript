function saveData() {
    let name = document.getElementById("nameInput").value;
    localStorage.setItem("username", name);
    alert("Data Saved!");
}

function loadData() {
    let name = localStorage.getItem("username");
    document.getElementById("output").innerHTML = "Stored Name: " + name;
}