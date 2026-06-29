const connectBtn = document.getElementById("connectBtn");
const status = document.getElementById("status");
const balance = document.getElementById("balance");

connectBtn.addEventListener("click", () => {
    const token = document.getElementById("token").value.trim();

    if (!token) {
        status.textContent = "❌ Please enter your Demo API token.";
        return;
    }

    status.textContent = "🟡 Connecting...";
    balance.textContent = "Loading...";

    // Next step: connect to Deriv API
    setTimeout(() => {
        status.textContent = "✅ Token detected";
        balance.textContent = "Waiting for Deriv...";
    }, 1000);
});
