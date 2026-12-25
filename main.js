// gets dialogue text class from html doc and makes it a variable 
const dialogueText = document.querySelector(".dialogue-text");
const nextButton = document.querySelector(".dialogue-button");


const dialogue = [
    "Welcome",
    "I didn't expect anyone to arrive here",
    "What a pleasure to meet you. You seem like a pleasure to be around, stranger",
    "I hope you enjoy your stay here.",
    "But before you dive into this realm, let me tell you more about it.",
    "This my dear stranger is a place full of music made so people can discover more artists.",
    "What? Oh right.. I should probably introduce myself.",
    "Well enough with the talking I should go back to reviewing an album. and you are probably busy discovering what this side of the web has to offer.",
    "Let's continue our conversation later, now go and have fun stranger."
];

let currentLine = 0;
let charIndex = 0;
let timer;

function showDialogue() {
   clearInterval(timer);

   charIndex = 0;
   dialogueText.textContent ="";

   timer= setInterval(typeWriter, 50);
}

nextButton.addEventListener("click", () => {
    currentLine++;

    if (currentLine < dialogue.length) {
    showDialogue();
    } else {
        window.location.href = "home.html";
    }
});


function typeWriter() {
    if (charIndex < dialogue[currentLine].length) {
        charIndex++;

    dialogueText.textContent = dialogue[currentLine].substring(0, charIndex);
    } else {
        clearInterval(timer);
    }
}
    
showDialogue();


//i cant do comments omg that shit confuses me even more, sorry...