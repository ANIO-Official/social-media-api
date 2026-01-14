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

### Reflection

**Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)?**

It is important to ensure that you whitelist IP addresses in real-world production environment to eliminate the risk of malicious tampering to the MongoDB server. Without whitelisting or by allowing connections from anywhere, you welcome the threat of anyone having access to the cluster from anywhere. If someone were to obtain your connection string and password, they could easily access the account and make any changes to information or even worse, delete important database.

**What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment (e.g., in a cloud hosting service)?**

The dotenv package allows us to use the `.env` file to hide our most secret information that the public does not need access to. 

**If your application failed to connect, what are the first few steps you would take to debug the issue?**

If the application fails to connect, my first step is to check my `uri` (connection string). I want to ensure that I have provided it correctly. If it is correct, then next I would look at `my server.js` to ensure I have imported mongoDB correctly and that I am in fact using the variable I've assigned my new instance of MongoClient to. Lastly, I'd check my `try..catch` to check the syntax and ensure I have added await to the asynchronous areas of the code block.

### Useful resources

**PerScholas** | MongoDB Fundamentals | Lessons 1-2


## Author

- LinkedIn - [Amanda Ogletree](https://www.linkedin.com/in/amanda-ogletree-a61b60168)