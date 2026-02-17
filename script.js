document.getElementById("registerForm").addEventListener("submit", function(e) {

  e.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let password = document.getElementById("password");

  let isValid = true;

  // Clear previous errors
  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("passwordError").innerText = "";

  name.classList.remove("errorInput");
  email.classList.remove("errorInput");
  password.classList.remove("errorInput");

  // Name validation
  if (name.value === "") {
    document.getElementById("nameError").innerText = "Name is required";
    name.classList.add("errorInput");
    isValid = false;
  }

  // Email validation
  if (email.value === "") {
    document.getElementById("emailError").innerText = "Email is required";
    email.classList.add("errorInput");
    isValid = false;
  }

  // Password validation
  if (password.value.length < 6) {
    document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
    password.classList.add("errorInput");
    isValid = false;
  }

    if (isValid) {

    let userData = {
        name: name.value,
        email: email.value,
        password: password.value
    };

    // Get existing users or create empty array
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    // Add new user to array
    users.push(userData);
    
    // Store updated array
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful & Data Stored!");
    
    // Clear form fields
    name.value = "";
    email.value = "";
    password.value = "";
    }
});

// Function to delete a user
function deleteUser(index) {
  if (confirm("Are you sure you want to delete this user?")) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    alert("User deleted successfully!");
    displayUserData();
  }
}

// Function to update a user
function updateUser(index) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users[index];
  
  let newName = prompt("Enter new name:", user.name);
  if (newName === null) return;
  
  let newEmail = prompt("Enter new email:", user.email);
  if (newEmail === null) return;
  
  let newPassword = prompt("Enter new password (min 6 characters):", user.password);
  if (newPassword === null) return;
  
  if (newName === "" || newEmail === "" || newPassword.length < 6) {
    alert("Please fill in all fields correctly!");
    return;
  }
  
  users[index] = {
    name: newName,
    email: newEmail,
    password: newPassword
  };
  
  localStorage.setItem("users", JSON.stringify(users));
  alert("User updated successfully!");
  displayUserData();
}

// Function to display all stored user data
function displayUserData() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let displayDiv = document.getElementById("userDataDisplay");
  
  if (users.length > 0) {
    let html = "<h3>All Registered Users:</h3>";
    users.forEach((user, index) => {
      html += `
        <div style="margin-bottom: 15px; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
          <p><strong>User ${index + 1}</strong></p>
          <p><strong>Name:</strong> ${user.name}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Password:</strong> ${user.password}</p>
          <button class="btn-update" onclick="updateUser(${index})">Update</button>
          <button class="btn-delete" onclick="deleteUser(${index})">Delete</button>
        </div>
      `;
    });
    displayDiv.innerHTML = html;
    displayDiv.style.display = "block";
  } else {
    displayDiv.innerHTML = "<p>No user data found</p>";
    displayDiv.style.display = "block";
  }
}

// Display user data when button is clicked
document.getElementById("displayBtn").addEventListener("click", displayUserData);
