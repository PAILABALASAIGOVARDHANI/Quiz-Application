let user={};


const questions=[

{
q:"1. What is HTML?",
o:["Programming Language","Markup Language","Database","OS"],
a:"Markup Language"
},

{
q:"2. CSS is used for?",
o:["Logic","Styling","Database","Server"],
a:"Styling"
},

{
q:"3. JavaScript is a?",
o:["Programming Language","Browser","Database","Hardware"],
a:"Programming Language"
},

{
q:"4. Which company developed Java?",
o:["Microsoft","Sun Microsystems","Google","Apple"],
a:"Sun Microsystems"
},

{
q:"5. Which symbol is used for comments in JS?",
o:["//","#","<!--","**"],
a:"//"
},

{
q:"6. Which is a JavaScript framework?",
o:["React","HTML","CSS","SQL"],
a:"React"
},
{
    q: "7. Which symbol is used for single-line comments in JavaScript?",
    o: ["//", "/*", "#", "<!--"],
    a: "//"
},


{
q:"8. Which stores data in browser?",
o:["Local Storage","CPU","RAM","Compiler"],
a:"Local Storage"
},

{
q:"9. SQL is used for?",
o:["Database","Design","Animation","Testing"],
a:"Database"
},

{
q:"10. Which is NOT a programming language?",
o:["Python","Java","HTML","C++"],
a:"HTML"
},

{
q:"11. Full form of CSS?",
o:["Cascading Style Sheets","Computer Style System","Creative Style Sheet","None"],
a:"Cascading Style Sheets"
},

{
q:"12. JavaScript runs in?",
o:["Browser","Printer","Scanner","Monitor"],
a:"Browser"
},

{
q:"13. Which keyword creates variable?",
o:["let","define","create","varname"],
a:"let"
},

{
q:"14. Which is an array method?",
o:["push()","add()","insert()","append()"],
a:"push()"
},

{
q:"15. JSON stands for?",
o:["JavaScript Object Notation","Java Source Object Network","None","Java Online"],
a:"JavaScript Object Notation"
},

{
q:"16. Which is frontend technology?",
o:["HTML","Java","Python","MySQL"],
a:"HTML"
},

{
q:"17. Which property changes text color?",
o:["color","font","text","background"],
a:"color"
},

{
q:"18. Which function repeats code?",
o:["loop","repeat","run","execute"],
a:"loop"
},

{
q:"19. Which database is popular?",
o:["MySQL","HTML","CSS","JS"],
a:"MySQL"
},

{
q:"20. Which symbol starts ID selector in CSS?",
o:[".","#","*","@"],
a:"#"
}

];


let index=0;
let marks=0;


function startQuiz(){


user.name=document.getElementById("name").value;
user.email=document.getElementById("email").value;
user.phone=document.getElementById("phone").value;



if(user.name==""||user.email==""){

alert("Please fill details");
return;

}


document.getElementById("user-form")
.classList.add("hide");


document.getElementById("quiz-section")
.classList.remove("hide");


loadQuestion();

}



function loadQuestion(){


let q=questions[index];


document.getElementById("question")
.innerHTML=q.q;


let btn=document.querySelectorAll(".option");


btn.forEach((b,i)=>{


b.innerHTML=q.o[i];

b.className="option";

b.disabled=false;


b.onclick=function(){

checkAnswer(b);

}


});


}



function checkAnswer(btn){


let answer=questions[index].a;


document.querySelectorAll(".option")
.forEach(b=>{


b.disabled=true;


if(b.innerHTML==answer)

b.classList.add("correct");


});


if(btn.innerHTML==answer)

marks++;

else

btn.classList.add("wrong");


}



document.getElementById("next").onclick=function(){


index++;


if(index<questions.length)

loadQuestion();


else

showResult();


}


function showResult(){


document.getElementById("quiz-section")
.classList.add("hide");


document.getElementById("result")
.classList.remove("hide");



document.getElementById("user-result")
.innerHTML=

`
Name: ${user.name}<br>
Email: ${user.email}<br>
Phone: ${user.phone}
`;



document.getElementById("score")
.innerHTML=

`Score: ${marks}/20`;



// Save Student Result

let resultData={

name:user.name,

email:user.email,


phone:user.phone,

score:`${marks}/20`,

date:new Date().toLocaleString()

};



let results=
JSON.parse(localStorage.getItem("quizResults")) || [];



results.push(resultData);



localStorage.setItem(
"quizResults",
JSON.stringify(results)
);


}
