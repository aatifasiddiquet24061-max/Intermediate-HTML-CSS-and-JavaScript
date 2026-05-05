// FORM VALIDATION
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields");
        return;
    }

    // Email format check
    if (!email.includes("@") || !email.includes(".")) {
        alert("Enter a valid email");
        return;
    }

    document.getElementById("successMsg").innerText = "Form submitted successfully!";
});


// TO-DO LIST
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") return;

    let li = document.createElement("li");
    li.innerText = task;

    // Click to remove
    li.onclick = function() {
        this.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}