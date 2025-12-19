/*
User is able to start game
User can pick a category-> pick their choice for the question
Scoreboard shows how many user has gotten correct
Score telling user how many questions they have left to get wrong
Question should tell user if they got answer correct or

*/

const wrongSound = new Audio();
wrongSound.src = 'assets/audio/wrongBuzz.mp3';
wrongSound.preload = 'auto';
wrongSound.volume = 0.1;

const correctSound = new Audio();
correctSound.src = 'assets/audio/correct.mp3';
correctSound.volume = 0.1;
correctSound.preload = 'auto';

const winnerSound = new Audio();
winnerSound.src = 'assets/audio/winner.mp3';
winnerSound.volume = 0.1;
winnerSound.preload = 'auto';

const loserSound = new Audio();
loserSound.src = 'assets/audio/loser.mp3';
loserSound.volume = 0.1;
loserSound.preload = 'auto';

const gifSound = new Audio("assets/audio/driftveil_city.mp3");
gifSound.volume = 0.1;
gifSound.preload = 'auto';

const allQuestions = {
  "Super Heroes": [
    {
      question: "What is this character's real name?",
      image: "assets/images/flash.jpg", alt: "The Flash",
      answers: [
        { text: "Barry Allen", correct: false },
        { text: "Eobard Thawne", correct: false },
        { text: "Wally West", correct: true },
        { text: "None of the above", correct: false }
      ]
    },
    {
      question: "What name does this group of superpowered individuals go by?",
      image: "assets/images/bandits.jpeg", alt: "group of bandits",
      answers: [
        { text: "Fantastic Four", correct: false },
        { text: "Doom Patrol", correct: false },
        { text: "Avengers", correct: false },
        { text: "Guardians of the Galaxy", correct: true }
      ]
    },
    {
      question: "This person has had a cameo in every MCU movie before Avengers: Endgame?",
      answers: [
        { text: "Stan Lee", correct: true },
        { text: "Guillermo Del Toro", correct: false },
        { text: "Quentin Tarantino", correct: false },
        { text: "Kevin Feige", correct: false }
      ]
    },
    {
        question:"Who is this version of Spider-Man?",
        image: "assets/images/spider-variant.webp", alt: "Spider-Man",
        answers: [
            { text: "Miles Morales", correct: false },
            { text: "Miguel O'Hara", correct: false },
            { text: "Peter Parker", correct: false },
            { text: "Otto Octavius", correct: true }
        ]
    },
    {
        question: "The creation of Deadpool took inspiration from who?",
            answers: [
                { text: "Captain Marvel", correct: false },
                { text: "Deathstroke", correct: true },
                { text: "Lady Deathstrike", correct: false },
                { text: "Voldemort", correct: false }
            ]
    },
    {
        question: "These items were sought after to rewrite the universe",
        image: "assets/images/colorful-rocks.jpeg", alt: "Colorful Rocks",
            answers: [
                { text: "Infinity Stones", correct: true },
                { text: "Kyber Crystals", correct: false },
                { text: "The Book of Tom Riddle", correct: false },
                { text: "Philosopher's Stone", correct: false }
            ]
    }
    // ... Add more  super hero questions here
  ],

  "Video Games": [
    {
      question: "Which company owns this mascot?",
      image: "assets/images/robot.webp", alt: "Robot",
      answers: [
        { text: "Xbox", correct: false },
        { text: "PlayStation", correct: true },
        { text: "Steam", correct: false },
        { text: "Nintendo", correct: false }
      ]
    },
    {
      question: "Which franchise gets a new game every year?",
      answers: [
        { text: "Call of Duty", correct: true },
        { text: "Ratchet & Clank", correct: false },
        { text: "Infamous", correct: false },
        { text: "Halo", correct: false }
      ]
    },
    {
        question: "This game's whole game design is hand drawn. (level design, character design,etc)",
            answers: [
                { text: "Peak", correct: false },
                { text: "Hollow Knight", correct: true },
                { text: "Repo", correct: false },
                { text: "Five Nights At Freddy's", correct: false }
            ]
    },
    {
         question: "What game won game of the year this year? (2025)",
            answers: [
                { text: "Hollow Knight: Silk Song", correct: false },
                { text: "Pokemon Legends: A-Z", correct: false },
                { text: "Clair Obscure : Expedition 33", correct: true },
                { text: "Mario Kart World", correct: false }
            ]
    },
    {
          question: "Which game has the most collabs?",
            answers: [
                { text: "Super Smash Bros", correct: false },
                { text: "Mortal Kombat", correct: false },
                { text: "Fortnite", correct: true },
                { text: "Kingdom Hearts", correct: false }
            ]
    },
    {
           question: "What kind of job did Mario have in the original Donkey Kong?",
            answers: [
                { text: "Plumber", correct: false },
                { text: "Carpenter", correct: true },
                { text: "Gardener", correct: false },
                { text: "Stone Mason", correct: false }
            ]
    }
    // Add more  video game questions here
],

  "Viral Trends": [
    {
      question: "What is 9 + 10?",
      answers: [
        { text: "19", correct: false },
        { text: "21", correct: true },
        { text: "1", correct: false },
        { text: "20", correct: false }
      ]
    },
    {
     question: "Where did this sound come from?",
     image: "assets/images/toothless-dancing.gif", alt: "Toothless the Dragon dancing",
     sound: "assets/audio/driftveil_city.mp3",
            answers: [
                { text: "Kirby", correct: false },
                { text: "Digimon", correct: false },
                { text: "Pokemon", correct: true },
                { text: "Legend of Zelda", correct: false }
            ]
    },
    {
    question: "What is the first verse said in this funny trend?",
    image: "assets/images/raccoon.gif", alt: "Rotating Raccoon",
     answers: [
        { text: '"Billie, Billie, Billie"', correct: false },
        { text: '"Pedro, Pedro, Pedro"', correct: true },
        { text: '"Scooby, Scooby, Scooby"', correct: false },
        { text: '"Addy, Addy, Addy"', correct: false }
            ]
    },
    {
         question: "What number has become the new trend for kids today?",
         image: "assets/images/hand-move.gif", alt: "Hand Moving",
            answers: [
                { text: "69", correct: false },
                { text: "420", correct: false },
                { text: "67", correct: true },
                { text: "25", correct: false }
            ]
    },
    {
         question: "What show did this bit come from?",
         image: "assets/images/jon-hamm.gif", alt: "Jon Hamm Dancing in Club",
            answers: [
                { text: "The Sopranos", correct: false },
                { text: "Your Friends & Neighbors", correct: true },
                { text: "Cheers", correct: false },
                { text: "Friends", correct: false }
            ]
    },
    {
           question: "What sound was used to record moments where an accident could happen?",
            answers: [
                { text: "SCOTLAND FOREVER", correct: false },
                { text: "WorldStar", correct: false },
                { text: "Jet2Holiday", correct: true },
                { text: "Chippi Chippi Chappa", correct: false }
            ]
    }
    // Add more viral trends questions here
  ]
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
const categorySelectionArea = document.getElementById('category-selection');
const quizArea = document.getElementById('quiz-area');
const resultArea = document.getElementById('result-area');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const categoryTitleElement = document.getElementById('category-title');
const scoreElement = document.getElementById('score');
const questionImageElement = document.getElementById('question-image');
const questionVideoElement = document.getElementById('question-video');
const videoSourceElement = document.getElementById('video-source');


function startQuiz(category) {
    currentQuestions = allQuestions[category];
    categoryTitleElement.innerText = `${category} Quiz`
    categorySelectionArea.style.display = 'none'
    quizArea.style.display = 'block'
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    // Clear previous answers
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }

    const currentQuestion = currentQuestions[currentQuestionIndex];
    //gives user question
    questionElement.innerText = currentQuestion.question;
    //resets images
    questionImageElement.style.display = 'none';
    questionImageElement.src = '';

    if (currentQuestion.image) {
    questionImageElement.src = currentQuestion.image;
    questionImageElement.style.display = 'block';
   
    // stops audio if user goes fast
        gifSound.pause();
        gifSound.currentTime = 0;
        
}
    if (currentQuestion.sound) {
    gifSound.src = currentQuestion.sound;
    gifSound.play();
} 
    //gives user answer options
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text
        button.classList.add('answer-btn')

        if (answer.correct) {
            // Store correct answer info in data 
            button.dataset.correct = answer.correct;
            
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function selectAnswer(event) {
    const selectedButton = event.target
    const correct = selectedButton.dataset.correct === 'true';

    // Disable all buttons after selection
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
    });

    if (correct) {
        score++;
        selectedButton.style.backgroundColor = 'green';
        correctSound.currentTime = 0;
        correctSound.play();
        
    } else {
        selectedButton.style.backgroundColor = 'red';

        wrongSound.currentTime = 0;
        wrongSound.play();
        
        // show the correct answer
        Array.from(answerButtonsElement.children).forEach(button => {
            if (button.dataset.correct === 'true') {
                button.style.backgroundColor = 'green';
            }
        });
    }
}

function nextQuestion() {
    currentQuestionIndex++
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizArea.style.display = 'none'
   
    resultArea.style.display = 'block'
    scoreElement.innerText = `${score} out of ${currentQuestions.length}`;
     if(score === currentQuestions.length){
        resultArea.querySelector('#final-message').innerText = "Perfect Score! You're a Quiz Master!";
        winnerSound.currentTime = 0;
        winnerSound.play();
    } else if(score >= currentQuestions.length / 2){
        resultArea.querySelector('#final-message').innerText = "Great Job! You have good knowledge!";
    } else {
        resultArea.querySelector('#final-message').innerText = "Sorry! You need to study more!";
        loserSound.currentTime = 0;
        loserSound.play();
    }
}
