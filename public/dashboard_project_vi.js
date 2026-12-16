// project 3 - API Integration 

//select HTML elements 
const viewPostsButton = document.getElementById("view-posts"); 
const clearPostsButton = document.getElementById("clear-posts");
const apiMessage = document.getElementById("api-message");
const postsList = document.getElementById("posts-list");

// Store fetched data in an array
let fetchedPosts = [];

// fetch posts from the public API 
async function fetchPosts() {
    apiMessage.textContent = "Loading data..."; 
    apiMessage.style.color = "blue"; 
    postsList.innerHTML = ""; 
    viewPostsButton.disabled = true; 
try {
    const response = await fetch("/api/items");
    //check if the API request went through 
    if(!response.ok) {
        throw new Error("Unable to retrieve posts."); 
    }
    const data = await response.json();
    fetchedPosts = data.posts; 

    // check if there is any data 
    if(fetchedPosts.length === 0) {
        apiMessage.textContent = "No results found"; 
        return; 
    }
    displayPosts(); 
        apiMessage.textContent = "Posts loaded successfully"; 
        apiMessage.style.color = "green"; 
    } catch (error) {
        apiMessage.textContent = "Cannot load posts. Please try one more time."; 
        apiMessage.style.color = "red"; 
    } finally {
        viewPostsButton.disabled = false; 
    }
}

// show fetched posts as cards 
function displayPosts() {
    postsList.innerHTML = ""; 
    
    fetchedPosts.forEach(post => {
        const card = document.createElement("div"); 
        card.className = "post-card";

        const title = document.createElement("h3");
        title.textContent = post.title;

        const details = document.createElement("p");
        details.textContent = post.body;
        details.hidden = true;

        const detailsButton = document.createElement("button");
        detailsButton.textContent = "See Details";

        detailsButton.addEventListener("click", function() {
            details.hidden = !details.hidden; 

            detailsButton.textContent = details.hidden
                ? "See Details"
                : "Hide Details"; 
        }); 
        card.appendChild(title);
        card.appendChild(detailsButton);
        card.appendChild(details);

        postsList.appendChild(card);
    }); 
}
// Fetch posts when the user clicks View All Posts
viewPostsButton.addEventListener("click", fetchPosts);

// Clear fetched posts
clearPostsButton.addEventListener("click", function() {
    fetchedPosts = [];
    postsList.innerHTML = "";
    apiMessage.textContent = "Posts cleared successfully!";
    apiMessage.style.color = "green";
});
// Project 4 - Save a post using Express API
async function savePost(post) {
    const response = await fetch("/api/items", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(post)
    });

    if (!response.ok) {
        throw new Error("Unable to save post.");
    }

    return await response.json();
}

// Save user-created posts
const postForm = document.getElementById("post-form");
const saveMessage = document.getElementById("save-message");

postForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("post-title").value.trim();
    const body = document.getElementById("post-body").value.trim();

    if (!title || !body) {
        saveMessage.textContent = "Please fill in all fields.";
        return;
    }

    saveMessage.textContent = "Saving post...";

    try {
        const post = await savePost({ title, body });
        const card = document.createElement("div");
        card.className = "post-card";
        card.textContent = post.title + ": " + post.body;
        document.getElementById("saved-posts").appendChild(card);

        saveMessage.textContent = "Post saved successfully!";
        postForm.reset();
    } catch (error) {
        saveMessage.textContent = "Unable to save post.";
    }
});
