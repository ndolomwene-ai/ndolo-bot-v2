const connectBtn = document.getElementById("connectBtn");
const status = document.getElementById("status");

connectBtn.addEventListener("click", () => {
    const token = document.getElementById("token").value.trim();

    if (!token) {
        status.textContent = "Please enter your API token.";
        return;
    }

    status.textContent = "Token entered. Ready for API connection.";
});
