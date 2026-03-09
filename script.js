// section to know if may slots pa
let eventSlots = {
    "JavaScript Basics": 10,
    "CSS Styling": 10,
    "Web Development Bootcamp": 10
};


let registrations = [];

// boolean para malaman if form is valid
let isFormValid = false;


// kapag nag-load page, malalaman kung ilan pang slots
window.onload = function() {
    console.log("Page loaded! Showing slots...");
    updateSlotsDisplay();
};


// checks all data if may laman para hindi ma-null
function validateForm(name, email, event) {
    isFormValid = true;

    // dapat at least 3 characters name
    if (name.length < 3) {
        document.getElementById("nameError").innerText = "Name must be at least 3 characters.";
        document.getElementById("name").classList.add("error");
        isFormValid = false;
    } else {
        document.getElementById("nameError").innerText = "";
        document.getElementById("name").classList.remove("error");
    }

    // dapat valid ang gmail (@gmail.com)
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Please enter a valid email address.";
        document.getElementById("email").classList.add("error");
        isFormValid = false;
    } else {
        document.getElementById("emailError").innerText = "";
        document.getElementById("email").classList.remove("error");
    }

    // dapat may mapiling event sa baba kung wala, error siya
    if (event === "") {
        document.getElementById("eventError").innerText = "Please select an event.";
        isFormValid = false;
    } else {
        document.getElementById("eventError").innerText = "";
    }

    return isFormValid;
}


// email address and event here dapat walang magkaparehas
function checkDuplicate(email, event) {
    for (const reg of registrations) {
        //same email and same event is dupe but kapag hindi naman same event okay lang i guess
        if (reg.email === email && reg.event === event) {
            return true; 
        }
    }
    return false; 
}


// update slots
function updateSlotsDisplay() {

    let jsSlots = eventSlots["JavaScript Basics"];
    let jsSpan = document.getElementById("slots-js");
    jsSpan.innerText = jsSlots;
    updateSlotColor(jsSpan, jsSlots);

    // Update CSS styling slots para hindi gumalaw
    let cssSlots = eventSlots["CSS Styling"];
    let cssSpan = document.getElementById("slots-css");
    cssSpan.innerText = cssSlots;
    updateSlotColor(cssSpan, cssSlots);

    // Update Web Development Bootcamp slots para hindi gumalaw
    let bootcampSlots = eventSlots["Web Development Bootcamp"];
    let bootcampSpan = document.getElementById("slots-bootcamp");
    bootcampSpan.innerText = bootcampSlots;
    updateSlotColor(bootcampSpan, bootcampSlots);

    console.log("Slots updated:", eventSlots);
}


// palitan kulay para malaman if okay pa ba mag-register
// Green = many slots, Orange = low, Red = full
function updateSlotColor(spanElement, slots) {
   
    spanElement.classList.remove("low", "full");

    if (slots === 0) {
        spanElement.classList.add("full");
    } else if (slots <= 3) {
        spanElement.classList.add("low");
    }
    
}


// babawasan slots kapag may napiling event
function updateSlots(event) {
    if (eventSlots[event] > 0) {
        eventSlots[event]--; // subtract one slot
        console.log("Slot taken for:", event, "| Remaining:", eventSlots[event]);
    } else {
        showAlert("Sorry, this event is already full!", "error");
    }
}


// render dashboard
function renderDashboard() {
    let tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = "";

    document.getElementById("totalCount").innerText = registrations.length;

    if (registrations.length === 0) {
        document.getElementById("emptyMsg").style.display = "block";
    } else {
        document.getElementById("emptyMsg").style.display = "none";
    }

    // Loop at gawa ng table
    for (let i = 0; i < registrations.length; i++) {
        let reg = registrations[i];

        // gawa ng table row element
        let newRow = document.createElement("tr");

        // cells sa bawat column
        let numCell = document.createElement("td");
        numCell.innerText = i + 1; // Row number

        let nameCell = document.createElement("td");
        nameCell.innerText = reg.name;

        let emailCell = document.createElement("td");
        emailCell.innerText = reg.email;

        let eventCell = document.createElement("td");
        eventCell.innerText = reg.event;

        newRow.appendChild(numCell);
        newRow.appendChild(nameCell);
        newRow.appendChild(emailCell);
        newRow.appendChild(eventCell);

        tableBody.appendChild(newRow);
    }

    console.log("Dashboard rendered. Total registrations:", registrations.length);
}


// papakita ng alert message 
function showAlert(message, type) {
    let alertBox = document.getElementById("alertBox");

    alertBox.innerText = message;
    alertBox.className = "alert " + type; 
    alertBox.style.display = "block";

    // mawawala alert after 4 seconds
    setTimeout(function() {
        alertBox.style.display = "none";
    }, 4000);
}


// submit button dito
function handleSubmit() {
    console.log("Submit button clicked!");

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let event = document.getElementById("event").value;

    try {
        // validate muna ang form
        let valid = validateForm(name, email, event);

        if (!valid) {
            showAlert("Please fix the errors in the form.", "error");
            return; // stop dito if form is hindi valid
        }

        // check if event has slots left
        if (eventSlots[event] <= 0) {
            showAlert("Sorry! " + event + " is already full. Please choose another event.", "error");
            return;
        }

        // check for duplicate registration
        if (checkDuplicate(email, event)) {
            showAlert("You already registered for " + event + " with this email!", "error");
            return;
        }

        let newReg = {
            name: name,
            email: email,
            event: event
        };

        // add the registration sa array
        registrations.push(newReg);
        console.log("Registration added:", newReg);

        // bawasan ang slot count
        updateSlots(event);

        // palitan 'yong slots display
        updateSlotsDisplay();

        // Update dashboard table
        renderDashboard();

        // show success message
        showAlert("Success! " + name + " is now registered for " + event + "!", "success");

        // clear form
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("event").value = "";

    } catch (error) {
        console.log("Error during registration:", error);
        showAlert("Something went wrong. Please try again.", "error");
    }
}


// Reset button dito
function handleReset() {
    // ask user to confirm first
    let confirmed = confirm("Are you sure you want to reset ALL registrations?");

    if (confirmed) {
        // clear na ang registration array
        registrations = [];

        // reset all slots back to 10
        eventSlots["JavaScript Basics"] = 10;
        eventSlots["CSS Styling"] = 10;
        eventSlots["Web Development Bootcamp"] = 10;

        // update slots display
        updateSlotsDisplay();

        // re-render empty dashboard
        renderDashboard();

        // clear form inputs
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("event").value = "";

        // clear any error messages
        document.getElementById("nameError").innerText = "";
        document.getElementById("emailError").innerText = "";
        document.getElementById("eventError").innerText = "";

        // remove error classes
        document.getElementById("name").classList.remove("error");
        document.getElementById("email").classList.remove("error");

        showAlert("All registrations have been reset!", "success");
        console.log("All registrations cleared and slots reset.");
    }
}


// check name while typing 
function checkName() {
    let name = document.getElementById("name").value.trim();

    if (name.length < 3 && name.length > 0) {
        document.getElementById("nameError").innerText = "Name must be at least 3 characters.";
        document.getElementById("name").classList.add("error");
    } else {
        document.getElementById("nameError").innerText = "";
        document.getElementById("name").classList.remove("error");
    }
}


// check email while typing 
function checkEmail() {
    let email = document.getElementById("email").value.trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.length > 0 && !emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Please enter a valid email address.";
        document.getElementById("email").classList.add("error");
    } else {
        document.getElementById("emailError").innerText = "";
        document.getElementById("email").classList.remove("error");
    }
}
