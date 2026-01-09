// Open chat box
function openChat() {
    document.getElementById("chatBox").style.display = "block";
}

// Close chat box
function closeChat() {
    document.getElementById("chatBox").style.display = "none";
}

// Send message
function sendMessage() {
    let input = document.getElementById("chatInput");
    let message = input.value;

    if (message.trim() === "") {
        alert("Please type a message");
        return;
    }

    let chatArea = document.getElementById("chatMessages");

    let userMsg = document.createElement("div");
    userMsg.className = "user-message";
    userMsg.innerText = "You: " + message;

    chatArea.appendChild(userMsg);

    // Auto doctor reply (demo)
    let doctorMsg = document.createElement("div");
    doctorMsg.className = "doctor-message";
    doctorMsg.innerText = "Doctor: I will respond shortly.";

    setTimeout(() => {
        chatArea.appendChild(doctorMsg);
        chatArea.scrollTop = chatArea.scrollHeight;
    }, 1000);

    input.value = "";
}
