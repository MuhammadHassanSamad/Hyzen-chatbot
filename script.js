
// CHATBOT DATABASE

const database = {
    
    "who is hassan": "hassan is a student also a content creator",

    "who is hassan samad": "hassan is a student also a content creator",

    "hassan age": "hassan is 16 years old",

    "hassans age": "hassan is 16 years old",

    "hassan's age": "hassan is 16 years old",
 
    "hello": "Hello! How are you?",
    
    "hi": "Hey! Welcome to Hyzen Chatbot.",

    "what is your name": "My name is Hyzen.",

    "who created you": "I was created by Hassan using HTML, CSS and JavaScript.",

    "what is javascript": "JavaScript is a programming language used to make websites interactive.",

    "how are you": "I am doing great! Thanks for asking.",

    "bye": "Goodbye! Have a nice day.",

    "thank you": "You're welcome!"

};


// SEND MESSAGE FUNCTION

function sendMessage() {

    const input = document.getElementById("userInput");

    const chatBox = document.getElementById("chatBox");

    const question = input.value.toLowerCase().trim();

    if (question === "") {
        return;
    }

    // Display user message

    const userMessage = document.createElement("div");

    userMessage.className = "user-message";

    userMessage.textContent = input.value;

    chatBox.appendChild(userMessage);


    // FIND ANSWER IN DATABASE

    let answer = database[question];

    if (!answer) {
        answer = "Sorry! I don't know the answer. Please try another question.";
    }


    // Display bot answer

    const botMessage = document.createElement("div");

    botMessage.className = "bot-message";

    botMessage.textContent = answer;

    chatBox.appendChild(botMessage);


    // Clear input

    input.value = "";

    // Auto scroll

    chatBox.scrollTop = chatBox.scrollHeight;

}


// ENTER KEY SUPPORT

document.getElementById("userInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
