const sortedQuestion = [
   {question: "Wie viele Katzenbilder sind auf der Startseite", answers:["1", "5", "8", "4"], correct: "5"},
   {question: "Wovon ist unser Name abgeleitet", answers:["Espresso", "Hundegeräuschen", "Latte Macchiato", "Nichts"], correct: "Latte Macchiato"},
    {question: "Was trinken die meisten Gäste im Katzencafe am liebsten?", answers:["Tee", "Kaffee", "Limo", "Wasser"], correct:"Kaffee"},
    {question: "Wie viele Pfoten hat eine Katze?", answers:["2", "4", "6", "8"], correct:"4"},
    {question: "Was hat die Katze auf unserem Logo?", answers:["Kaffeebohne","Bierflasche", "Maus", "Spielzeug", "Leckerlis"], correct:"Kaffeebohne"},
    {question: "Welche Sorte Kuchen wird im Katzencafe besonders oft bestellt?", answers:["Apfelkuchen", "Käsekuchen", "Schokotorte", "Erdbeerkuchen"], correct:"Käsekuchen"},
    {question: "Wie nennt man das typische Geräusch, wenn Katzen entspannt sind?", answers:["Miauen", "Knurren", "Schnurren", "Fauchen"], correct:"Schnurren"},
    {question: "Woher kommen die Katzen in unserem Cafe?", answers:["Tierheim", "Züchter", "Zugelaufen", "Vom Mond"], correct:"Tierheim"},
    {question: "Warum kommen Gäste zu uns?", answers:["Guter Kaffee", "Freundliche Mitarbeiter", "Entspannte Umgebung", "Gadseeeen!"], correct:"Gadseeeen!"},
    {question: "Was ist die Lieblingsbeschäftigung der Katzen im Café?", answers:["Schlafen", "Schwimmen", "Zeitung lesen", "Fernsehen"], correct:"Schlafen"}
];



let questions = sortedQuestion.sort(()=>Math.random() - 0.5)

const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");
const quiz_box = document.getElementById("quiz-box");
const result_box = document.getElementById("result-box");
const question = document.getElementById("question")
const answers = document.getElementById("answers");
const questionSum = document.getElementById("question-sum");
const errorMessage = document.getElementById("error-message");
const restartButton = document.getElementById("redo");

window.onload = ()=>{
    showQuetions(0);
}
let questionNumber = 0;
let score = 0;


nextButton.onclick = ()=>{
    if(!selectedAnswers[questionNumber]){
        errorMessage.style.display = "block"
        return;
    }
    errorMessage.style.display = "none"
    if(questionNumber < questions.length - 1){
        prevButton.style.display = "block"
        questionNumber++;
        showQuetions(questionNumber);
    }else{
        showResult();
    }
}
prevButton.onclick = ()=>{
    if(questionNumber > 0){
        questionNumber--;
        showQuetions(questionNumber);
        if(questionNumber===0){
            prevButton.style.display = "none"
        }
    }
}



function showQuetions(index){
    if(questionNumber === 0) prevButton.style.display = "none"; 
    else prevButton.style.display = "block";

    const currentQuestion = questions[index];
    question.innerHTML = (questionNumber + 1) + ". " + currentQuestion.question;

    
    answers.innerHTML = "";
    currentQuestion.answers.forEach(ans => {
        const optionDiv = document.createElement("div");
        optionDiv.classList.add("option");
        optionDiv.innerHTML = `<span>${ans}</span>`;
        optionDiv.onclick = () => optionSelected(optionDiv);
       
        if(ans === selectedAnswers[questionNumber]) optionDiv.classList.add("selected");
        answers.appendChild(optionDiv);
    });

    questionSum.innerText = "Frage "+ (questionNumber+1) +" von " + questions.length;
}

let selectedAnswers=[];

function optionSelected(answer){
    const options = answers.querySelectorAll(".option");
    options.forEach(option => option.classList.remove("selected"));
    
    const selectedAnswer = answer.textContent;
    selectedAnswers[questionNumber] = selectedAnswer;

    answer.classList.add("selected");
}


function showResult(){
    quiz_box.style.display="none" 
    result_box.style.display="block"; 
    const scoreText = document.getElementById("score-text");
    
    questions.forEach((question,i)=>{
        if(question.correct===selectedAnswers[i]){
            score++;
        }
    })

    if (score ==questions.length){ 
         scoreText.innerHTML = 'Glückwunsch! '+ score +' von '+ questions.length +' Punkten';  
        }
    else if(score >=questions.length/2){ 
    
        scoreText.innerHTML = 'Gut! '+ score +' von '+ questions.length +' Punkten';
     }
    else{ 
         scoreText.innerHTML = 'Schade! '+ score +' von '+ questions.length +' Punkten';;
     }
}
restartButton.onclick = ()=>{
score=0;
questions = sortedQuestion.sort(()=>Math.random() - 0.5)
quiz_box.style.display = "block";
result_box.style.display = "none";
questionNumber = 0
selectedAnswers = [];
showQuetions(0);
}