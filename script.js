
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

    "thank you": "You're welcome!",

    "what is bano qabil": "Bano Qabil is a free IT training program by Alkhidmat Karachi.",

    "who started bano qabil": "Bano Qabil is an initiative of Alkhidmat Foundation.",

    "where is bano qabil": "Bano Qabil provides IT training through institutes and centers in Karachi.",

    "what courses are offered": "Bano Qabil offers different IT and digital skills courses.",

    "is bano qabil free": "Yes, Bano Qabil offers free IT training programs.",

    "what is cit": "CIT stands for Certificate in Information Technology.",

    "what is programming": "Programming is the process of writing instructions for computers.",

    "what is html": "HTML stands for HyperText Markup Language. It is used to create web page structures.",

    "what is css": "CSS stands for Cascading Style Sheets. It is used to style websites.",

    "what is javascript": "JavaScript is a programming language used to make websites interactive.",

    "who is sir adil ahmed shekhani": "Sir Adil Ahmed Shekhani is an instructor who teaches CIT and Programming Foundations.",

    "what is github": "GitHub is a platform used to store, manage and share code.",

    "what is netlify": "Netlify is a platform used to deploy and host websites.",

    "what is an assignment": "An assignment is a task given to students to practice and demonstrate their skills.",

    "what is a chatbot": "A chatbot is a program that communicates with users and provides automated responses."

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

document.getElementById("userInput").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
