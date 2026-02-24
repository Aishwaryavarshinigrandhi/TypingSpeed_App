const paragraphs = [
`Success is not achieved overnight but through consistent effort and focused determination. Many people begin with excitement, yet only those who remain disciplined truly succeed. Challenges help build resilience and patience over time. Learning from mistakes improves confidence and strengthens decision making. Small improvements made daily eventually create meaningful progress and long lasting achievement.`,

`Technology continues to transform the modern world rapidly. From artificial intelligence to cloud computing, innovations reshape industries and education systems. Students now access global knowledge within seconds through digital platforms. However, responsible usage is essential to avoid distractions and misinformation. Developing strong technical skills ensures adaptability in an evolving digital environment.`,

`Maintaining good health requires attention to both physical and mental wellbeing. Regular exercise strengthens the body while balanced nutrition supports sustained energy. Proper sleep improves concentration and emotional balance. Many individuals underestimate the importance of stress management. Practicing mindfulness and maintaining healthy habits contribute to long term productivity and happiness.`,

`Reading is a powerful habit that expands knowledge and imagination. Books introduce new ideas and encourage deeper understanding of complex topics. Developing a consistent reading routine improves vocabulary and communication skills. In a world full of distractions, reading enhances focus and calmness. Continuous learning supports personal and professional growth throughout life.`,

`Effective time management determines how successfully goals are achieved. Planning tasks carefully reduces confusion and increases productivity. Breaking large objectives into smaller steps makes them manageable. Avoiding procrastination requires discipline and clear priorities. When time is used wisely, stress decreases and overall efficiency improves significantly.`,

`Confidence develops gradually through experience and action. Stepping outside your comfort zone encourages growth and self belief. Mistakes should be viewed as lessons rather than failures. Surrounding yourself with supportive individuals increases motivation and resilience. Over time, positive thinking strengthens courage and prepares you for future challenges.`
];

const paragraphElement = document.getElementById("paragraph");
const inputField = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const mistakesDisplay = document.getElementById("mistakes");
const mistakeDetails = document.getElementById("mistakeDetails");

let timer;
let timeLeft = 60;
let mistakes = 0;
let isTyping = false;
let mistakeArray = [];

function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    const currentParagraph = paragraphs[randomIndex];
    paragraphElement.innerHTML = "";
    currentParagraph.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        paragraphElement.appendChild(span);
    });
}

function startTest() {
    loadParagraph();
    inputField.disabled = false;
    inputField.value = "";
    inputField.focus();
    timeLeft = 60;
    mistakes = 0;
    mistakeArray = [];
    isTyping = true;
    mistakeDetails.innerHTML = "";
    mistakesDisplay.innerText = 0;
    timeDisplay.innerText = timeLeft;
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = 100;

    clearInterval(timer);
    timer = setInterval(initTimer, 1000);
}

function initTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeDisplay.innerText = timeLeft;
    } else {
        endTest();
    }
}

function endTest() {
    clearInterval(timer);
    inputField.disabled = true;
    isTyping = false;

    mistakeDetails.innerHTML = "";
    mistakeArray.forEach(m => {
        const li = document.createElement("li");
        li.innerText = m;
        mistakeDetails.appendChild(li);
    });
}

inputField.addEventListener("input", () => {
    if (!isTyping) return;

    const characters = paragraphElement.querySelectorAll("span");
    const typedChar = inputField.value.split("");

    mistakes = 0;
    mistakeArray = [];

    characters.forEach((char, index) => {
        if (typedChar[index] == null) {
            char.classList.remove("correct", "incorrect");
        } 
        else if (typedChar[index] === char.innerText) {
            char.classList.add("correct");
            char.classList.remove("incorrect");
        } 
        else {
            char.classList.add("incorrect");
            char.classList.remove("correct");
            mistakes++;
            mistakeArray.push(
                `Expected "${char.innerText}" but typed "${typedChar[index]}" at position ${index + 1}`
            );
        }
    });

    mistakesDisplay.innerText = mistakes;

    const correctChars = typedChar.length - mistakes;
    const accuracy = typedChar.length === 0 ? 100 :
        Math.round((correctChars / typedChar.length) * 100);
    accuracyDisplay.innerText = accuracy;

    const timeElapsed = 60 - timeLeft;
    const wpm = timeElapsed > 0 ?
        Math.round(((correctChars / 5) / timeElapsed) * 60) : 0;
    wpmDisplay.innerText = wpm > 0 && isFinite(wpm) ? wpm : 0;
});

function restartTest() {
    clearInterval(timer);
    inputField.value = "";
    inputField.disabled = true;
    paragraphElement.innerHTML = "";
    mistakeDetails.innerHTML = "";
    timeDisplay.innerText = 60;
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = 100;
    mistakesDisplay.innerText = 0;
}