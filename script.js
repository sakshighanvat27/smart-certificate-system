document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.querySelector("input[placeholder='Full Name']").value;
    let aadhar = document.querySelector("input[placeholder='Aadhar Number']").value;
    let type = document.querySelector("select").value;

    let id = Math.floor(Math.random() * 10000);

    // Get existing data
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user
    users.push({
        name: name,
        aadhar: aadhar,
        type: type,
        id: id,
        status: "Pending"
    });

    // Save back
    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("msg").innerText = "Application Submitted Successfully!";
    document.getElementById("id").innerText = id;
});