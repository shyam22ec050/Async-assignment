// Function to simulate user authentication
function authenticateUser(callback){

document.getElementById("loginStatus").innerText = "Authenticating...";

setTimeout(function(){

let success = true;

if(success){
callback();
}

},2000);

}


// Function to open dashboard
function openDashboard(){
document.getElementById("loginStatus").innerText =
"Login successful. Welcome to Dashboard.";
}


// Function triggered when login button is clicked
function loginUser(){
authenticateUser(openDashboard);
}


// Function to fetch API data using async/await
async function getPosts(){

let list = document.getElementById("postList");

list.innerHTML = "Loading posts...";

try{

let response = await fetch("https://jsonplaceholder.typicode.com/posts");

let data = await response.json();

list.innerHTML = "";

data.slice(0,5).forEach(post => {

let li = document.createElement("li");
li.innerText = post.title;

list.appendChild(li);

});

}
catch(error){
list.innerHTML = "Error fetching data";
}

}