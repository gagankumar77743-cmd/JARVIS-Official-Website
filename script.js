
const loginModal = document.getElementById("loginModal");

function showLogin() {
  loginModal.style.display = "flex";
}

function closeLogin() {
  loginModal.style.display = "none";
  document.getElementById("loginMessage").textContent = "";
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  if (!username || !password) {
    message.style.color = "#ff7272";
    message.textContent = "Please enter username and password.";
    return;
  }

  // Demo login only. This does not verify a real account.
  message.style.color = "#54ffad";
  message.textContent = "Welcome, " + username + "! Demo access granted.";

  setTimeout(() => {
    closeLogin();
  }, 1500);
}

function downloadNotice(event, platform) {
  event.preventDefault();
  alert(
    "JARVIS for " + platform +
    " is not available yet. The download will be enabled after we build the app."
  );
}

window.addEventListener("click", function(event) {
  if (event.target === loginModal) {
    closeLogin();
  }
});
