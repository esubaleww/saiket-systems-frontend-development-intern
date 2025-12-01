const question = document.getElementById("question");
const questionsDisplay = document.querySelector(".questions-display");
const options = document.getElementById("options");
const next = document.getElementById("next-btn");
const back = document.getElementById("back-btn");
const scoreBox = document.getElementById("score-box");
const container = document.querySelector(".container");
const review = document.querySelector(".review");

const questions = [
  {
    question: "Which HTML tag is used to link a JavaScript file?",
    options: ["<script>", "<js>", "<link>", "<javascript>"],
    answer: "<script>",
  },

  {
    question: "Which CSS property changes the text color?",
    options: ["background-color", "text-style", "color", "font-color"],
    answer: "color",
  },

  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Document Operation Module",
      "Driver Object Manager",
    ],
    answer: "Document Object Model",
  },

  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["<!-- -->", "##", "//", "**"],
    answer: "//",
  },

  {
    question: "Which method is used to select an element by ID in JavaScript?",
    options: [
      "getElementByClass()",
      "querySelectorAll()",
      "getItemById()",
      "getElementById()",
    ],
    answer: "getElementById()",
  },

  {
    question: "Which type of language is JavaScript?",
    options: ["Compiled", "Markup", "Styling", "Scripting"],
    answer: "Scripting",
  },

  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Scripts",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Scripts",
    ],
    answer: "Cascading Style Sheets",
  },

  {
    question: "What is the correct way to write an array in JavaScript?",
    options: ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"],
    answer: "[1, 2, 3]",
  },

  {
    question: "Which HTML tag is used to create a button?",
    options: ["<click>", "<btn>", "<press>", "<button>"],
    answer: "<button>",
  },

  {
    question: 'What is the output of typeof "hello" in JavaScript?',
    options: ["function", "string", "object", "boolean"],
    answer: "string",
  },
];

const escapeHTML = (str) => {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};
let i = 0,
  score = 0;
let userAnswers = Array(questions.length).fill(null);
function showReview() {
  review.style.display = "block";
  review.innerHTML = "";
  for (let j = 0; j < questions.length; j++) {
    review.innerHTML += `
      <div class="review-item">
        <h2>${j + 1}. ${questions[j].question}</h2><br>
        <span class = "ur-answer">Your Answer: ${
          escapeHTML(userAnswers[j]) || "Not answered"
        }</span><br>
        <span class = "correct">Correct Answer: ${escapeHTML(
          questions[j].answer
        )}</span>
        <hr>
      </div>
    `;
  }
  scoreBox.style.display = "none";
  container.style.backgroundColor = "";

  const btn = document.createElement("button");
  btn.id = "backto-question";
  btn.textContent = "Redo Questions";
  btn.addEventListener("click", resetToQuestions);
  btn.classList.add("backto-question");
  review.appendChild(btn);
  const reviewItems = document.querySelectorAll(".review-item");
  reviewItems.forEach((item, j) => {
    const correct = item.querySelector(".correct");
    const urAnswer = item.querySelector(".ur-answer");

    if (escapeHTML(questions[j].answer) === escapeHTML(userAnswers[j])) {
      correct.style.color = "green";
      urAnswer.style.color = "green";
    } else {
      urAnswer.style.color = "red";
      correct.style.color = "green";
    }
  });
}

function resetToQuestions() {
  i = 0;
  score = 0;
  userAnswers = Array(questions.length).fill(null);
  question.innerHTML = displayQuestion(i);
  options.innerHTML = displayOptions(i);

  restoreSelection(i);
  attachOptionEvents();
  question.style.display = "block";
  options.style.display = "block";
  next.style.display = "block";
  back.style.display = "block";
  scoreBox.style.display = "none";
  review.style.display = "none";
  container.style.backgroundColor = "";
}
const displayQuestion = (i) => {
  return `${i + 1}. ${questions[i].question}`;
};
const displayOptions = (i) => {
  const options = questions[i].options;

  return options
    .map((option, index) => {
      return `<div>
                <span class="input-btn"><input type="radio" name="option" class="radio-btn" value="${option}" />
                ${escapeHTML(option)}</span>
              </div>`;
    })
    .join("");
};
function attachOptionEvents() {
  const spans = document.querySelectorAll(".input-btn");
  spans.forEach((span) => {
    span.classList.add("cursor");
    span.addEventListener("click", () => {
      const input = span.querySelector("input");
      input.checked = true;

      // Optional: you can also trigger next button enable/disable
    });
  });
}

function restoreSelection(index) {
  const answer = userAnswers[index];
  if (answer) {
    const optionInput = document.querySelector(`input[value="${answer}"]`);
    if (optionInput) optionInput.checked = true;
  }
}

back.addEventListener("click", () => {
  if (i <= 0) {
    return;
  }
  i--;
  question.innerHTML = displayQuestion(i);
  options.innerHTML = displayOptions(i);
  attachOptionEvents();
  restoreSelection(i);
});

next.addEventListener("click", () => {
  const selectedOption = document.querySelector('input[name="option"]:checked');

  if (!selectedOption) {
    alert("Please select an answer first!");
    return;
  }
  userAnswers[i] = selectedOption.value;
  score = userAnswers.filter(
    (ans, idx) => ans === questions[idx].answer
  ).length;
  i++;
  if (i < questions.length) {
    question.innerHTML = displayQuestion(i);
    options.innerHTML = displayOptions(i);
    attachOptionEvents();
    restoreSelection(i);
  } else {
    let message = "";
    if (score < 5) {
      scoreBox.style.color = "#ffd6d6";
      container.style.backgroundColor = "red";
      message = "You can do better! Keep practicing!";
    } else if (score < 8) {
      scoreBox.style.color = "white";
      container.style.backgroundColor = "orange";
      message = "Good effort! A little more practice and you'll excel!";
    } else {
      scoreBox.style.color = "#d6ffd6";
      container.style.backgroundColor = "green";
      message = "Excellent! Great job!";
    }
    scoreBox.style.display = "block";
    scoreBox.innerHTML = `<h2>You got ${score} out of ${questions.length}</h2>
                       <p>${message}</p>
                       <button id = "review-btn">Review questions</button>`;

    options.innerHTML = "";
    next.style.display = "none";
    back.style.display = "none";
    question.innerHTML = "";
    scoreBox.classList.add("show");

    container.style.alignItems = "center";

    const rbtn = document.getElementById("review-btn");
    rbtn.classList.add("review-btn");
    if (score < 5) {
      rbtn.classList.add("low-score");
    } else if (score < 8) {
      rbtn.classList.add("medium-score");
    } else {
      rbtn.classList.add("high-score");
    }
    rbtn.addEventListener("click", showReview);
  }
});

question.innerHTML = displayQuestion(i);
options.innerHTML = displayOptions(i);
attachOptionEvents();
