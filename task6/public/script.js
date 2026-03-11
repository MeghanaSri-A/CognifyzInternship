const passwordInput = document.getElementById("password");
const passMsg = document.getElementById("passMsg");

passwordInput.addEventListener("input", () => {
    const value = passwordInput.value;

    if (value.length < 8) {
        passMsg.textContent = "Password must be at least 8 characters";
        passMsg.style.color = "red";
    } else if (!/[A-Z]/.test(value)) {
        passMsg.textContent = "Include at least one uppercase letter";
        passMsg.style.color = "orange";
    } else if (!/[0-9]/.test(value)) {
        passMsg.textContent = "Include at least one number";
        passMsg.style.color = "orange";
    } else {
        passMsg.textContent = "Strong password ✔";
        passMsg.style.color = "green";
    }
});
