# Social Media API | Backend

A lab study focused on setting up a production-ready database on MongoDB Atlas and creating a simple Node.js/Express application that can successfully connect to it. 

## Module 13: Lab 1 

## Overview
The core focus of this lab is to:

- Set up a new project on MongoDB Atlas.
- Configure a new database cluster for a production environment.
- Create a database user with appropriate permissions.
- Connect a Node.js/Express application to the Atlas cluster.
- Secure the database connection string using environment variables.

### GitHub Link
https://github.com/ANIO-Official/social-media-api

## How to Use
1.  Clone the repository or Download the ZIP file and extract the files.
2.  Open the file in Visual Studio Code.
3.  Open the Terminal using Ctrl + ~
4.  `cd` into the directory 'social-media-api' in the terminal. Like so: 
    `cd social-media-api`

    **Ensure NPM is is installed for the project to run:** 

      inside the terminal window run `npm i` to install npm
5.  Create a `.env` file in the root directory/folder ( social-media-api ). And add in your personal connection string from [MongoDB]( https://www.mongodb.com) in the following format `MONGO_URI=your_connection_string_goes_here` *(It will work, the ping will occur to your admin database)*
6.  (Once NPM is indeed installed in the project file directory, you'll see a node modules folder) Run the project using `node server.js` in the terminal. *(No nodemon this time)*

7.  You should see a message appear. Follow the link: "http://localhost:3000/"

When successful you will see JSON with a message indicating a successful connection. When unsuccessful you will JSON with a message indicating unsuccessful conenction. If you'd like to test the unsuccessful message, I suggest making the name or password in your connection string, inside `.env` file, incorrect. :)

## My process

 1. Initialized repo and npm. Installed all necessary & personally preferenced dev packages. Added server.js, .gitignore, and .env files.
 2. Added .env and node_modules to .gitignore
 3. Imported MongoDB and Express. Created a basic server setup with an express instance and port number.
 4. Added a root route `'/'` with an asynchronous function to ping the admin database of the mongoDB client.
 5. Ensured use of try...catch..finally to relay JSON message responses on success or failure, and to close the connection regardless.
 6. Final testing with Thunderclient and the browser. Touch ups.

### Built with

- Node.js
- Express
- MongoDB
- Javascript
- dotenv

### Useful resources

**PerScholas** | MongoDB Fundamentals | Lessons 1-2


## Author

- LinkedIn - [Amanda Ogletree](https://www.linkedin.com/in/amanda-ogletree-a61b60168)