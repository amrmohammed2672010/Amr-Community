// Script of Popup
function openPopup() {
  document.getElementById("popup").style.display = "block";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function openPopup2() {
  document.getElementById("popup2").style.display = "block";
}

function closePopup2() {
  document.getElementById("popup2").style.display = "none";
}

function openPopup3() {
  document.getElementById("popup3").style.display = "block";
}

function closePopup3() {
  document.getElementById("popup3").style.display = "none";
}


let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];
// Script of Account
function submitAccount() {
  let username = document.getElementById('user-name').value;
  let password = document.getElementById('password').value;
  
  if (username === "" || password === "") {
    alert("Please, fill all fields");
    return;
  }
  
  let user = {
    name: username,
    pass: password
  };

  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));
  
  closePopup2();
  alert("Account created successfully");
}

// Script of login
function login() {
  let username_login = document.getElementById('user-name-login').value;
  let password_login = document.getElementById('password-login').value;
  
  if (username_login === "" || password_login === "") {
    alert("Please, fill all fields");
    return;
  }
  
  let foundUser = users.find(u =>
    u.name === username_login && u.pass === password_login
  );
  
  if (foundUser) {
    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    alert("Login successful");
    closePopup3();
  } else {
    alert("Wrong username or password");
  }
}

// Script of Post
function submitPost() {
  let description = document.getElementById('description-js').value;
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  
  if (!currentUser) {
    alert("Please login first");
    return;
  }
  
  if (description === '') {
    alert('Please, write something');
    return;
  }
  
  let post = {
    user: currentUser.name,
    content: description,
    likes: []
  };
  
  posts.push(post);
  localStorage.setItem("posts", JSON.stringify(posts));
  
  closePopup();
  showPosts();
}

// Script of Show posts
function showPosts() {
  let postsDiv = document.getElementById("posts");
  postsDiv.innerHTML = "";
  
  posts.forEach((p, index) => {
    let div = document.createElement("div");
    div.className = "post";
    
    div.innerHTML = `
      <strong class='user-name'>${p.user}</strong>
      <p class='description'>${p.content}</p>
      <button onclick="likePost(${index})">
        Like (${p.likes.length})
      </button>
    `;
    
    postsDiv.appendChild(div);
  });
}

function likePost(index) {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    alert("Please login to like");
    return;
  }
  
  let likes = posts[index].likes;
  let userIndex = likes.indexOf(currentUser.name);
  
  if (userIndex === -1) {
    likes.push(currentUser.name);
  } else {
    likes.splice(userIndex, 1);
  }
  
  localStorage.setItem("posts", JSON.stringify(posts));
  showPosts();
}

showPosts();