let test1 = true;

function vis(){
    if(test1 === true){
        document.getElementById("introbox").style.display = "none";
        test1 = false;
    } else {
        document.getElementById("introbox").style.display = "block";
        test1 = true;
    }
}