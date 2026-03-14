// --- Toast Helper ---
function showToast(message) {
  alert(message); // simple fallback if Bootstrap toast not used
}

// --- Task 4 Validation ---
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (name.length < 3) {
    showToast("❌ Name must be at least 3 characters long.");
    return false;
  }
  if (!email.includes("@")) {
    showToast("❌ Please enter a valid email address.");
    return false;
  }
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    showToast("❌ Phone number must be exactly 10 digits.");
    return false;
  }
  const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!strongPassword.test(password)) {
    showToast("❌ Password must be at least 8 characters, include an uppercase letter, a number, and a special character.");
    return false;
  }
  if (password !== confirmPassword) {
    showToast("❌ Passwords do not match.");
    return false;
  }
  return true; // allow form submission
}

// Password strength meter
const passwordInput = document.getElementById("password");
if (passwordInput) {
  passwordInput.addEventListener("input", function() {
    const strengthText = document.getElementById("strengthText");
    const strengthBar = document.getElementById("strengthBar");
    const value = this.value;

    if (value.length < 6) {
      strengthText.textContent = "Weak";
      strengthText.style.color = "red";
      strengthBar.style.width = "33%";
      strengthBar.style.backgroundColor = "red";
    } else if (value.length < 10) {
      strengthText.textContent = "Medium";
      strengthText.style.color = "orange";
      strengthBar.style.width = "66%";
      strengthBar.style.backgroundColor = "orange";
    } else {
      strengthText.textContent = "Strong";
      strengthText.style.color = "green";
      strengthBar.style.width = "100%";
      strengthBar.style.backgroundColor = "green";
    }
  });
}

// --- Task 5 CRUD ---
// Load items
function loadItems() {
  fetch('/api/items')
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("itemsList");
      if (!list) return;
      list.innerHTML = "";
      data.forEach(item => {
        list.innerHTML += `
          <li class="list-group-item d-flex justify-content-between align-items-center animate-card">
            📦 <strong>${item.name}</strong>
            <div>
              <button class="btn btn-sm btn-outline-warning me-2" onclick="updateItem(${item.id})">✏️</button>
              <button class="btn btn-sm btn-outline-danger" onclick="deleteItem(${item.id})">🗑️</button>
            </div>
          </li>`;
      });
    });
}

// Add item
const addItemForm = document.getElementById("addItemForm");
if (addItemForm) {
  addItemForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("itemName").value;
    fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    })
    .then(() => {
      document.getElementById("itemName").value = "";
      loadItems();
      showToast("✅ Item added successfully");
    });
  });
}

// Update item
function updateItem(id) {
  const newName = prompt("Enter new name:");
  if (!newName) return;
  fetch(`/api/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: newName })
  }).then(() => {
    loadItems();
    showToast("✏️ Item updated");
  });
}

// Delete item
function deleteItem(id) {
  fetch(`/api/items/${id}`, { method: 'DELETE' })
    .then(() => {
      loadItems();
      showToast("🗑️ Item deleted");
    });
}

// Initial load for items page
loadItems();
