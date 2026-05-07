

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];





displayTasks();




function addTask(){



    let input = document.getElementById("taskInput");



    let taskText = input.value;



    if(taskText == ""){

        alert("Enter a task");

        return;

    }



    let task = {

        text:taskText,

        completed:false

    };



    tasks.push(task);



    saveTasks();



    displayTasks();



    input.value = "";

}




function displayTasks(filteredTasks = tasks){



    let list = document.getElementById("taskList");



    list.innerHTML = "";



    for(let i = 0; i < filteredTasks.length; i++){



        let li = document.createElement("li");



        li.innerText = filteredTasks[i].text;



        /* COMPLETED */

        if(filteredTasks[i].completed){

            li.classList.add("completed");

        }



        /* TOGGLE COMPLETE */

        li.onclick = function(){

            filteredTasks[i].completed = !filteredTasks[i].completed;

            saveTasks();

            displayTasks();

        };



        /* DELETE BUTTON */

        let delBtn = document.createElement("button");



        delBtn.innerText = "Delete";



        delBtn.onclick = function(event){

            event.stopPropagation();



            tasks.splice(i,1);



            saveTasks();



            displayTasks();

        };



        li.appendChild(delBtn);



        list.appendChild(li);

    }



    updateStats();

}




function updateStats(){



    let total = tasks.length;



    let completed = 0;



    for(let i = 0; i < tasks.length; i++){

        if(tasks[i].completed){

            completed++;

        }

    }



    let pending = total - completed;



    document.getElementById("total").innerText = total;

    document.getElementById("completed").innerText = completed;

    document.getElementById("pending").innerText = pending;

}


function showAll(){

    displayTasks(tasks);

}



function showCompleted(){



    let completedTasks = tasks.filter(function(task){

        return task.completed;

    });



    displayTasks(completedTasks);

}



function showPending(){



    let pendingTasks = tasks.filter(function(task){

        return !task.completed;

    });



    displayTasks(pendingTasks);

}





function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}