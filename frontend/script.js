// Conversation history (full context)
const messages = [];

const chatDisplay = document.getElementById("chatDisplay");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

/**
 * Render a message bubble in the chat display
 */
function renderMessage(role, content) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", role);
    messageDiv.textContent = content;

    chatDisplay.appendChild(messageDiv);

    // Always keep the latest message visible
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

/**
 * Send the user's message to the backend
 */
async function sendMessage() {
    const text = messageInput.value.trim();

    if (!text) return;

    // Store user message
    messages.push({
        role: "user",
        content: text,
    });

    // Display user message
    renderMessage("user", text);

    // Clear input
    messageInput.value = "";

    // Disable button while waiting
    sendBtn.disabled = true;

    try {
        const response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                messages,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // Save assistant response for future context
        messages.push({
            role: "assistant",
            content: data.reply.content,
        });

        // Display assistant response
        renderMessage("assistant", data.reply.content);

    } catch (error) {
        console.error(error);

        renderMessage(
            "assistant",
            "⚠️ Unable to contact the AI server. Please try again."
        );
    } finally {
        sendBtn.disabled = false;
        messageInput.focus();
    }
}

// Send button
sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
messageInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});