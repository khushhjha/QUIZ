// Quiz data
const quizData = [
    // Simple (Beginner) - 5 questions
    {
        difficulty: 'Simple',
        question: 'What does HTML stand for?',
        options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
        correct: 0
    },
    {
        difficulty: 'Simple',
        question: 'Which attribute is used to provide alternative text for images?',
        options: ['title', 'alt', 'src', 'description'],
        correct: 1
    },
    {
        difficulty: 'Simple',
        question: 'What does CSS stand for?',
        options: ['Computer Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets'],
        correct: 2
    },
    {
        difficulty: 'Simple',
        question: 'Which CSS property is used to change text color?',
        options: ['text-color', 'font-color', 'color', 'text-style'],
        correct: 2
    },
    {
        difficulty: 'Simple',
        question: 'What does the <p> tag represent in HTML?',
        options: ['Picture', 'Paragraph', 'Page', 'Panel'],
        correct: 1
    },

    // Medium (Intermediate) - 5 questions
    {
        difficulty: 'Medium',
        question: 'What is the difference between == and === in JavaScript?',
        options: ['No difference', '== checks type, === checks value', '=== checks both type and value, == only checks value', '== is deprecated'],
        correct: 2
    },
    {
        difficulty: 'Medium',
        question: 'Which CSS property is used to make text bold?',
        options: ['font-weight: bold', 'text-style: bold', 'font-style: bold', 'text-weight: bold'],
        correct: 0
    },
    {
        difficulty: 'Medium',
        question: 'What is the purpose of the "use strict" directive in JavaScript?',
        options: ['Makes code run faster', 'Enables strict mode for better error checking', 'Compresses the code', 'Enables ES6 features'],
        correct: 1
    },
    {
        difficulty: 'Medium',
        question: 'Which Git command is used to create a new branch?',
        options: ['git new branch', 'git branch <name>', 'git create branch', 'git checkout branch'],
        correct: 1
    },
    {
        difficulty: 'Medium',
        question: 'What does API stand for?',
        options: ['Application Programming Interface', 'Advanced Programming Interface', 'Application Process Interface', 'Automated Programming Interface'],
        correct: 0
    },

    // Hard (Advanced) - 5 questions
    {
        difficulty: 'Hard',
        question: 'What is the Virtual DOM in React?',
        options: ['A copy of the real DOM kept in memory', 'A faster version of the DOM', 'A virtual reality DOM', 'A DOM for virtual machines'],
        correct: 0
    },
    {
        difficulty: 'Hard',
        question: 'What is a closure in JavaScript?',
        options: ['A way to close functions', 'A function that has access to variables in its outer scope', 'A method to end loops', 'A type of error handling'],
        correct: 1
    },
    {
        difficulty: 'Hard',
        question: 'Which HTTP status code indicates a successful request?',
        options: ['404', '500', '200', '301'],
        correct: 2
    },
    {
        difficulty: 'Hard',
        question: 'What is the purpose of React hooks?',
        options: ['To hook into DOM events', 'To use state and lifecycle methods in functional components', 'To connect to databases', 'To handle routing'],
        correct: 1
    },
    {
        difficulty: 'Hard',
        question: 'What is the difference between localStorage and sessionStorage?',
        options: ['No difference', 'localStorage persists until cleared, sessionStorage clears when tab closes', 'sessionStorage is faster', 'localStorage is more secure'],
        correct: 1
    }
];

// Quiz state
let currentQuestion = 0;
let userAnswers = [];
let score = 0;
let userName = '';
let userEmail = '';

// DOM elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const difficultyBadge = document.getElementById('difficultyBadge');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const startBtn = document.getElementById('startBtn');
const finalScore = document.getElementById('finalScore');
const scoreMessage = document.getElementById('scoreMessage');
const breakdown = document.getElementById('breakdown');
const userNameInput = document.getElementById('userName');
const userEmailInput = document.getElementById('userEmail');
const userInfo = document.getElementById('userInfo');

// Event listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', prevQuestion);
submitBtn.addEventListener('click', submitQuiz);

function startQuiz() {
    // Validate user info
    userName = userNameInput.value.trim();
    userEmail = userEmailInput.value.trim();
    
    if (!userName || !userEmail) {
        alert('Please enter both your name and email to start the quiz.');
        return;
    }
    
    if (!isValidEmail(userEmail)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    progressContainer.style.display = 'block';
    currentQuestion = 0;
    userAnswers = [];
    score = 0;
    showQuestion();
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showQuestion() {
    const question = quizData[currentQuestion];
    
    // Update progress
    progressText.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    progressBar.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
    
    // Update difficulty badge
    const difficultyColors = {
        'Simple': 'bg-green-100 text-green-800',
        'Medium': 'bg-yellow-100 text-yellow-800',
        'Hard': 'bg-red-100 text-red-800'
    };
    difficultyBadge.textContent = question.difficulty;
    difficultyBadge.className = `px-2 py-1 rounded text-xs font-medium ${difficultyColors[question.difficulty]}`;
    
    // Show question
    questionText.textContent = question.question;
    
    // Show options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'flex items-start p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 mb-2';
        
        const isSelected = userAnswers[currentQuestion] === index;
        if (isSelected) {
            optionDiv.className = 'flex items-start p-3 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer transition-colors duration-200 mb-2';
        }
        
        optionDiv.innerHTML = `
            <input type="radio" id="q${currentQuestion}_option${index}" name="question${currentQuestion}" value="${index}" class="mr-3 mt-0.5 w-4 h-4 flex-shrink-0" ${isSelected ? 'checked' : ''}>
            <label for="q${currentQuestion}_option${index}" class="cursor-pointer flex-1 text-gray-900 text-sm leading-5 break-words">${option}</label>
        `;
        
        optionDiv.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestion === 0;
    prevBtn.className = currentQuestion === 0 
        ? 'bg-gray-300 text-gray-500 font-medium py-2 px-6 rounded-lg cursor-not-allowed'
        : 'bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200';
    
    if (currentQuestion === quizData.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function selectAnswer(answerIndex) {
    userAnswers[currentQuestion] = answerIndex;
    
    // Update visual selection
    const options = optionsContainer.children;
    for (let i = 0; i < options.length; i++) {
        const option = options[i];
        const radio = option.querySelector('input[type="radio"]');
        
        if (i === answerIndex) {
            option.className = 'flex items-start p-3 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer transition-colors duration-200 mb-2';
            radio.checked = true;
        } else {
            option.className = 'flex items-start p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 mb-2';
            radio.checked = false;
        }
    }
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function submitQuiz() {
    // Calculate score
    score = 0;
    const difficultyScores = { Simple: 0, Medium: 0, Hard: 0 };
    const difficultyTotals = { Simple: 0, Medium: 0, Hard: 0 };
    
    quizData.forEach((question, index) => {
        difficultyTotals[question.difficulty]++;
        if (userAnswers[index] === question.correct) {
            score++;
            difficultyScores[question.difficulty]++;
        }
    });
    
    // Show results
    quizScreen.style.display = 'none';
    resultsScreen.style.display = 'block';
    progressContainer.style.display = 'none';
    
    // Display user info
    userInfo.textContent = `${userName} (${userEmail})`;
    
    finalScore.textContent = `${score}/${quizData.length}`;
    
    const percentage = Math.round((score / quizData.length) * 100);
    let message = '';
    if (percentage >= 80) message = 'Excellent! You have strong web development knowledge.';
    else if (percentage >= 60) message = 'Good job! You have solid understanding with room for improvement.';
    else if (percentage >= 40) message = 'Not bad! Keep studying to improve your skills.';
    else message = 'Keep learning! Practice more to strengthen your foundation.';
    
    scoreMessage.textContent = message;
    
    // Show breakdown
    breakdown.innerHTML = `
        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 class="font-semibold text-green-800">🟢 Simple</h4>
            <p class="text-green-600">${difficultyScores.Simple}/${difficultyTotals.Simple}</p>
        </div>
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 class="font-semibold text-yellow-800">🟡 Medium</h4>
            <p class="text-yellow-600">${difficultyScores.Medium}/${difficultyTotals.Medium}</p>
        </div>
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 class="font-semibold text-red-800">🔴 Hard</h4>
            <p class="text-red-600">${difficultyScores.Hard}/${difficultyTotals.Hard}</p>
        </div>
    `;
    
}



