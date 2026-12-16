// project 2 - Personal Dashboard
// 1. functions and closures
function createProfile() {
    let profile = {
        name: "Jamie Ho",
        email: "jamieho@gmail.com",
        favoriteColor: "light-blue"
    };

    return function(name, email, favoriteColor) {
        profile.name = name;
        profile.email = email;
        profile.favoriteColor = favoriteColor;

        return profile;
    };
}
const updateProfile = createProfile();

// 2. validation and Error Handling

const form = document.getElementById("update-profile-form");
const profileMessage = document.getElementById("profile-message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const favoriteColor = document.getElementById("favorite-color").value.trim(); 

    // Check required fields
    if (!name || !email || !favoriteColor) {
        profileMessage.textContent = "Please fill in all fields.";
        profileMessage.style.color = "red";
        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        profileMessage.textContent = "Please enter a valid email address.";
        profileMessage.style.color = "red";
        return;
    }

    // Update profile using the closure
    const profile = updateProfile(name, email, favoriteColor);

    document.getElementById("display-name").textContent =
        "Name: " + profile.name;

    document.getElementById("display-email").textContent =
        "Email: " + profile.email;

    document.getElementById("display-favorite-color").textContent =
        "Favorite Color: " + profile.favoriteColor;

    // Display success message
    profileMessage.textContent = "Profile updated successfully!";
    profileMessage.style.color = "green";

    form.reset();
});

// 3. Data storage and array methods 
const tasks = [];
const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const taskMessage = document.getElementById("task-message");
const taskFilter = document.getElementById("task-filter"); 
//display tasks 
function displayTasks() {
    taskList.innerHTML = ""; 

    let filteredTasks = tasks.filter(task => {
        if (taskFilter.value === "completed") {
            return task.completed; 
        } else if (taskFilter.value === "pending") { 
            return !task.completed;  
        } 
        return true; 
    }); 

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input"); 

        checkbox.type ="checkbox";
        checkbox.checked = task.completed; 

        //update task status 
        checkbox.addEventListener("change", function() { 
            task.completed = checkbox.checked; 
            displayTasks();
        }); 

        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(" " + task.name));

        if (task.completed) {
            li.style.textDecoration = "line-through"; 
        }
        taskList.appendChild(li);
    });  
} 
    //add a new task 
    taskForm.addEventListener("submit", function(event) { 
        event.preventDefault(); 
        
        const taskName = document.getElementById("task-name").value.trim(); 

        if (!taskName) {
            taskMessage.textContent = "Please enter a task name.";
            taskMessage.style.color = "red";
            return;
        }
        tasks.push({ name: taskName, completed: false }); 

        taskMessage.textContent = "Task added successfully!";
        taskMessage.style.color = "green";

        displayTasks(); 
        taskForm.reset(); 
    }); 
    
    //filter tasks 
    taskFilter.addEventListener("change", function() { 
        displayTasks(); 
    }); 
    // sort tasks alphabetically 
    document.getElementById("sort-tasks").addEventListener("click", function() {
        tasks.sort((a, b) => a.name.localeCompare(b.name)); 
        displayTasks(); 
    });

    // adding JSON 
    const storageMessage = document.getElementById("storage-message");
    document.getElementById("save-data").addEventListener("click", function() {
        const jsonData = JSON.stringify(tasks);
        localStorage.setItem("savedTasks", jsonData); 
        storageMessage.textContent = "Data saved to local storage successfully!";
        storageMessage.style.color = "green"; 
    }); 
    // load data from local storage 
    document.getElementById("load-data").addEventListener("click", function() {
        const savedData = localStorage.getItem("savedTasks");

        if (!savedData) {
            storageMessage.textContent = "No saved data found in local storage.";
            storageMessage.style.color = "red"; 
            return;
        } 
        const loadedTasks = JSON.parse(savedData);
        tasks.length = 0; 
        tasks.push(...loadedTasks);
        displayTasks(); 
        storageMessage.textContent = "Data loaded from local storage successfully!";
        storageMessage.style.color = "green";
    });  
