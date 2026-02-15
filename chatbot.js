document.addEventListener("DOMContentLoaded", () => {

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.scheme-card, .category-card, .how-it-works, .verification-section');

    // Add initial reveal class
    reveals.forEach(element => element.classList.add('reveal'));

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(element => scrollObserver.observe(element));

    // Inject Chatbot HTML
    const chatbotHTML = `
        <div class="chatbot-toggler">
            <span class="material-symbols-outlined">chat</span>
            <span class="material-symbols-outlined">close</span>
        </div>
        <div class="chatbot">
            <header>
                <h2>MySathi</h2>
                <span class="close-btn material-symbols-outlined">close</span>
            </header>
            <ul class="chatbox">
                <li class="chat incoming">
                    <span class="material-symbols-outlined">smart_toy</span>
                    <p>Namaste! I am MySathi. 🙏<br>How can I help you with Government Schemes today?</p>
                </li>
            </ul>
            <div class="chat-input">
                <textarea placeholder="Enter a message..." spellcheck="false" required></textarea>
                <span id="send-btn" class="material-symbols-outlined">send</span>
            </div>
            <div class="chat-disclaimer">MySathi provides guidance only. Final decisions depend on official government verification.</div>
        </div>
        <!-- Google Fonts for Icons -->
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@48,400,0,0" />
    `;

    document.body.insertAdjacentHTML("beforeend", chatbotHTML);

    const chatbotToggler = document.querySelector(".chatbot-toggler");
    const closeBtn = document.querySelector(".close-btn");
    const chatbox = document.querySelector(".chatbox");
    const chatInput = document.querySelector(".chat-input textarea");
    const sendChatBtn = document.querySelector(".chat-input span");

    let userMessage = null;
    const inputInitHeight = chatInput.scrollHeight;

    // Load Chat History from SessionStorage
    const loadChatHistory = () => {
        const savedHistory = sessionStorage.getItem("chat-history");
        if (savedHistory) {
            chatbox.innerHTML = savedHistory;
        }
    }
    loadChatHistory();

    const createChatLi = (message, className) => {
        const chatLi = document.createElement("li");
        chatLi.classList.add("chat", `${className}`);
        let chatContent = className === "outgoing" ? `<p></p>` : `<span class="material-symbols-outlined">smart_toy</span><p></p>`;
        chatLi.innerHTML = chatContent;
        chatLi.querySelector("p").textContent = message;
        return chatLi;
    }

    const generateResponse = async (chatElement, userMsg) => {
        const API_URL = "https://api.groq.com/openai/v1/chat/completions";
        const API_KEY = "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"; // Check if this key is valid

        const messageElement = chatElement.querySelector("p");

        // Basic client-side validation
        if (!API_KEY || !API_KEY.startsWith("gsk_")) {
            messageElement.textContent = "Configuration Error: Invalid API Key format. Key should start with 'gsk_'.";
            messageElement.style.color = "#ff0000";
            return;
        }

        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: "You are MySathi, an AI assistant dedicated to helping Indian citizens understand government schemes. Provide clear, concise, and accurate information. Be polite and helpful."
                    },
                    { role: "user", content: userMsg }
                ]
            })
        }

        try {
            const response = await fetch(API_URL, requestOptions);

            if (!response.ok) {
                const errorText = await response.text();
                let errorMessage = `API Error: ${response.status} ${response.statusText}`;
                try {
                    const errorJson = JSON.parse(errorText);
                    if (errorJson.error && errorJson.error.message) {
                        errorMessage = `API Error: ${errorJson.error.message}`;
                    }
                } catch (e) {
                    // Response body was not JSON, keep default error message
                }
                throw new Error(errorMessage);
            }

            const data = await response.json();

            if (data.choices && data.choices.length > 0) {
                messageElement.textContent = data.choices[0].message.content.trim();
            } else {
                throw new Error("No response content from AI.");
            }

        } catch (error) {
            console.error("Chatbot Error details:", error);
            messageElement.textContent = `Error: ${error.message}. Please try again later.`;
            messageElement.style.color = "#ff0000";
        } finally {
            chatbox.scrollTo(0, chatbox.scrollHeight);
            saveChatHistory();
        }
    }

    const handleChat = () => {
        userMessage = chatInput.value.trim();
        if (!userMessage) return;

        chatInput.value = "";
        chatInput.style.height = `${inputInitHeight}px`;

        // Append User Message
        chatbox.appendChild(createChatLi(userMessage, "outgoing"));
        chatbox.scrollTo(0, chatbox.scrollHeight);

        // Append "Thinking..." Message
        const incomingChatLi = createChatLi("Thinking...", "incoming");
        chatbox.appendChild(incomingChatLi);
        chatbox.scrollTo(0, chatbox.scrollHeight);

        // Generate Response
        generateResponse(incomingChatLi, userMessage);
    }

    const saveChatHistory = () => {
        sessionStorage.setItem("chat-history", chatbox.innerHTML);
    }

    chatInput.addEventListener("input", () => {
        chatInput.style.height = `${inputInitHeight}px`;
        chatInput.style.height = `${chatInput.scrollHeight}px`;
    });

    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
            e.preventDefault();
            handleChat();
        }
    });

    sendChatBtn.addEventListener("click", handleChat);
    closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
    chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
});
