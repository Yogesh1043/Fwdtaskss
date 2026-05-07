
welcomeMessage();



function welcomeMessage(){

    alert("Welcome to My Portfolio");

}



let testFunction = function(){

    alert("Function Expression");

};




document.getElementById("quizBtn").onclick = function(){



    let m1 = Number(prompt("Enter marks of Subject 1"));

    let m2 = Number(prompt("Enter marks of Subject 2"));

    let m3 = Number(prompt("Enter marks of Subject 3"));



    let total = m1 + m2 + m3;

    let average = total / 3;



    alert("Total = " + total);

    alert("Average = " + average);

};




function skillsFunction(){



    let number = prompt("How many skills do you want to enter?");



    let skills = [];



    for(let i = 0; i < number; i++){



        let skill = prompt("Enter skill");



        skills.push(skill);

    }



    alert("Skills: " + skills);

}




function gradeCheck(){



    let score = prompt("Enter score");



    if(score >= 90){

        alert("Excellent");

    }



    else if(score >= 75){

        alert("Good");

    }



    else if(score >= 50){

        alert("Average");

    }



    else{

        alert("Poor");

    }

}