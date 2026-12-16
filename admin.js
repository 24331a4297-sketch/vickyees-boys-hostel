
const ADMIN_UID = "75ec3543-9c8d-4298-8ccf-914128410d54";

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Logging in...";

    const { data, error } = await window.supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        loginMessage.textContent = error.message;
        return;
    }

    if (data.user.id !== ADMIN_UID) {
        await window.supabaseClient.auth.signOut();
        loginMessage.textContent = "Access denied. You are not the hostel admin.";
        return;
    }

    loginMessage.style.color = "green";
    loginMessage.textContent = "Login successful!";

    console.log("Admin authenticated successfully!");
    window.location.href = "dashboard.html";
});
