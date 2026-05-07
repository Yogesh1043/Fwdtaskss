let count = localStorage.getItem("count") || 0;


document.getElementById("count").innerText = count;



updateStatus();



function increment(){



    count++;



    updateCounter();

}



function decrement(){



    count--;



    updateCounter();

}




function resetCounter(){



    count = 0;



    updateCounter();

}



function customIncrement(){



    let value = Number(document.getElementById("customValue").value);



    count += value;



    updateCounter();

}




function customDecrement(){



    let value = Number(document.getElementById("customValue").value);



    count -= value;



    updateCounter();

}




function updateCounter(){



    document.getElementById("count").innerText = count;



    updateStatus();



    localStorage.setItem("count", count);

}




function updateStatus(){



    let status = document.getElementById("status");



    if(count > 0){

        status.innerText = "Positive";

    }



    else if(count < 0){

        status.innerText = "Negative";

    }



    else{

        status.innerText = "Zero";

    }

}




document.addEventListener("keydown", function(event){



    if(event.key == "ArrowUp"){

        increment();

    }



    else if(event.key == "ArrowDown"){

        decrement();

    }

});




document.getElementById("count").ondblclick = function(){



    resetCounter();

};