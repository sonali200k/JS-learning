
function showWelcome(name) {
    alert("Welcome, " + name + "!");
}

// Ask the user for their name
let name = prompt("Please enter your name:");

// Check if the user entered a valid name
if (name === null || name.trim() === "") {
    prompt("Please enter a valid name!");
} else {
    name = name.trim();

    // Print name in console
    console.log(name);
}

function showChoice(choice) {
    // Check user click on ok to continue or cancelled
    if (choice === true) {
        alert("You chose to continue.");
    } else {
        alert("You cancelled.");
    }

}

const choice = confirm("Do you want to continue?");

