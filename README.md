INFO 350 – Project 4: Personal Dashboard

Project Overview

This is a full stack personal dashboard built with HTML, CSS, JS, Node.js and Express. It enables users to update their profile, manage their to-do list, pull in posts from an API and post their own. It's live on Render and the source is on GitHub.

Features

* Personal profile updates with input validation.
* Interactive to-do list with filtering and sorting.
* Saving and loading of tasks using local storage and JSON.
* Retrieval of posts via GET requests.
* Creating posts via POST requests.
* Loading indicators, success messages and error handling.
* Express middleware for JSON processing and request logging.
* Environment variable configuration.
* Cloud deployment using Render.

Technologies Used

* HTML
* CSS
* JavaScript
* Node.js
* Express.js
* JSON
* GitHub
* Render

API Endpoints

Method	Endpoint	Description
		
GET	/api/message	Returns a greeting from an environment variable.
GET	/api/items	Retrieves posts from the server.
POST	/api/items	Creates a new post.


Running the Application Locally

1. Download or clone the GitHub repo.
2. Open the project folder in the terminal.
3. Install the dependencies via npm install.
4. Start the server with npm start.
5. Open http://localhost:3000 in a web browser.

Live Application

https://info350-project4-veyh.onrender.com

GitHub Repository

https://github.com/Visa-In/INFO350-Project4

What I Learned

Through this project I've learned how to connect a front end app to an Express backend, how to do GET and POST requests, how to use middleware, how to set up environment variables and how to deploy a full stack app to the cloud. I've also used GitHub for version control and Render for hosting the app.
