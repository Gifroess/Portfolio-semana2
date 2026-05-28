function openNav(){

    var x = document.getElementById("navigation");

    if(x.className === "navigation"){
        x.className += " menujs";
        document.getElementById("tresLinhas").innerHTML = "&Cross;";
    }
    else{
        x.className = "navigation";
        document.getElementById("tresLinhas").innerHTML = "&#9776";
    }
}