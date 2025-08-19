let currentQuestionIndex = 0;
let questions = [];

async function loadQuestions() {
  const response = await fetch('questions.json');
  questions = await response.json();
  showQuestion();
}

function showQuestion() {
  const container = document.getElementById('quiz-container');
  container.innerHTML = '';
  if (currentQuestionIndex < questions.length) {
    const q = questions[currentQuestionIndex];
    const title = document.createElement('h3');
    title.textContent = q.question;
    container.appendChild(title);

    q.answers.forEach((answer, idx) => {
      const btn = document.createElement('button');
      btn.textContent = answer;
      btn.onclick = () => checkAnswer(idx);
      container.appendChild(btn);
      container.appendChild(document.createElement('br'));
    });
  } else {
    container.textContent = '퀴즈 끝!';
    document.getElementById('next-btn').style.display = 'none';
  }
}

function checkAnswer(index) {
  const q = questions[currentQuestionIndex];
  if (index === q.correct) {
    alert('정답!');
  } else {
    alert('오답!');
  }
}

document.getElementById('next-btn').addEventListener('click', () => {
  currentQuestionIndex++;
  showQuestion();
});

function checkAdmin() {
  const pass = document.getElementById('admin-pass').value;
  if (pass === 'hypernova') {
    document.getElementById('admin-panel').style.display = 'block';
  } else {
    alert('비밀번호가 틀렸습니다.');
  }
}

loadQuestions();
