class UserApp {
  constructor() {
    // Load users from localStorage OR empty array
    this.users = JSON.parse(localStorage.getItem("users")) || [];

    this.editIndex = null;

    this.cardsContainer = document.getElementById("cards");
    this.form = document.getElementById("userForm");
    this.formTitle = document.getElementById("form-title");

    this.form.addEventListener("submit", (e) => this.handleSubmit(e));

    this.renderUI();
  }

  // Save all users to localStorage
  saveToLocalStorage() {
    localStorage.setItem("users", JSON.stringify(this.users));
  }

  // Render all cards
  renderUI() {
    this.cardsContainer.innerHTML = "";

    this.users.forEach((user, index) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <div class="actions">
          <button class="action-btn edit-btn" data-index="${index}">Edit</button>
          <button class="action-btn delete-btn" data-index="${index}">Delete</button>
        </div>

        <img src="${user.photo}" />
        <h3>${user.name}</h3>
        <p>${user.role}</p>
        <p>${user.bio}</p>
      `;

      this.cardsContainer.appendChild(card);
    });

    this.cardsContainer.onclick = (e) => this.handleActions(e);
  }

  // Handle delete/edit button clicks
  handleActions(e) {
    const index = e.target.dataset.index;
    if (index === undefined) return;

    if (e.target.classList.contains("delete-btn")) {
      this.deleteUser(index);
    }
    if (e.target.classList.contains("edit-btn")) {
      this.loadUser(index);
    }
  }

  // Delete user
  deleteUser(index) {
    this.users.splice(index, 1);
    this.saveToLocalStorage();
    this.renderUI();
  }

  // Load values into form (edit mode)
  loadUser(index) {
    const user = this.users[index];
    this.editIndex = index;

    document.getElementById("name").value = user.name;
    document.getElementById("role").value = user.role;
    document.getElementById("bio").value = user.bio;
    document.getElementById("photo").value = user.photo;

    this.formTitle.textContent = "Edit User";
  }

  // Add or update user
  handleSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const role = document.getElementById("role").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const photo = document.getElementById("photo").value.trim();

    if (!name || !role || !bio || !photo) {
      alert("Fill all fields!");
      return;
    }

    if (this.editIndex !== null) {
      this.users[this.editIndex] = { name, role, bio, photo };
      this.editIndex = null;
      this.formTitle.textContent = "Add User";
    } else {
      this.users.push({ name, role, bio, photo });
    }

    // Save data to browser
    this.saveToLocalStorage();

    this.form.reset();
    this.renderUI();
  }
}

new UserApp();
