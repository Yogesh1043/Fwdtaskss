

function startInteraction(){

    alert("Welcome to JavaScript Lab");



    let name = prompt("Enter your name");



    let course = prompt("Enter your course/branch");



    let choice = confirm("Do you want to continue?");



    if(choice == true){

        alert("Hello " + name + ", welcome to " + course + ". You are ready for the lab.");

    }

    else{

        alert("Okay, maybe later.");

    }

}





function studentCheck(){

    let marks = prompt("Enter marks out of 100");



    if(marks >= 90){

        alert("Excellent");

    }

    else if(marks >= 75){

        alert("Very Good");

    }

    else if(marks >= 50){

        alert("Pass");

    }

    else{

        alert("Need Improvement");

    }

}

function repeatMessage(){

    let number = prompt("How many times do you want the message?");



    for(let i = 1; i <= number; i++){

        alert("Welcome to JavaScript");

    }

}



function ageCheck(){

    let age = prompt("Enter your age");



    if(age >= 18){

        alert("You are eligible");

    }

    else{

        alert("You are not eligible yet");

    }

}