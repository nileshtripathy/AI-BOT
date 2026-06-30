AI Chatbot

A minimal AI chatbot built with a Node.js + Express backend and a Vanilla JavaScript frontend. The chatbot maintains conversation history, allowing follow-up questions to be answered with context. The backend securely communicates with the AI provider while keeping API keys hidden from the browser.

⸻

Features

* AI-powered chatbot
* Conversation context support
* Node.js + Express backend
* Vanilla JavaScript frontend
* Secure API key management using .env
* Deployed backend and frontend

⸻

Tech Stack

Frontend

* HTML
* CSS
* JavaScript (Vanilla)

Backend

* Node.js
* Express.js
* CORS
* dotenv

AI Provider

* OpenRouter API

AI Model

* openai/gpt-4o-mini

⸻

Project Structure

AI-Chatbot/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
└── README.md

⸻

Installation

Clone the repository

git clone https://github.com/your-username/your-repository.git
cd your-repository

⸻

Backend Setup

cd backend
npm install
npm start

⸻

Frontend

Open frontend/index.html in your browser or use the Live Server extension in VS Code.

⸻

Environment Variables

Create a file named .env inside the backend folder.

OPENROUTER_API_KEY=your-openrouter-api-key
PORT=3000

Create .env.example

OPENROUTER_API_KEY=your-openrouter-api-key
GEMINI_API_KEY=your-gemini-api-key
PORT=3000

⸻

API and Model

API Used

OpenRouter API

Model Used

openai/gpt-4o-mini

⸻

Why the AI API is Called from the Backend

The AI API request is made from the backend because API keys must remain private. If the key is placed in frontend JavaScript, anyone can inspect the browser source code or Network tab in Developer Tools and copy the key, allowing unauthorized use of the API. By routing requests through the backend, the key stays on the server and is never exposed to users.

⸻

Conversation Context

The chatbot stores the conversation history in a messages array on the frontend.

Each request sends the complete conversation history to the backend, which forwards it to the AI model. This allows the chatbot to understand follow-up questions and maintain context throughout the conversation.

⸻

Fallback Provider

If OpenRouter credits are unavailable, the chatbot can be switched to the Google Gemini API.

Only two changes are required:

1. Update the API endpoint to the Gemini API endpoint.
2. Change the model name (for example, gemini-1.5-flash).

The remaining application logic stays the same.

⸻

API Endpoint

POST /chat

Request

{
  "messages": [
    {
      "role": "user",
      "content": "Hello"
    }
  ]
}

Response

{
  "reply": {
    "role": "assistant",
    "content": "Hello! How can I help you today?"
  }
}

⸻

Live Deployment

Frontend

https://aichatg.netlify.app/

Backend

https://ai-bot-xugi.onrender.com/

⸻

Local Testing

Start the backend:

cd backend
npm install
npm start

Open the frontend and ask:

What is JavaScript?

Then ask:

Can you give me an example?

If the chatbot answers with a JavaScript example without asking “example of what?”, conversation history is working correctly.

⸻

Future Improvements

* Markdown support
* Streaming AI responses
* Multiple chat sessions
* User authentication
* Chat history persistence using a database
* Dark mode

⸻

Author

Nilesh Tripathy

GitHub: https://github.com/nileshtripathy

LinkedIn: https://www.linkedin.com/in/nilesh-tripathy07/