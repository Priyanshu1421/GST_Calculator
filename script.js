document.getElementById("GST").onclick = function(){
    event.preventDefault()
    let a = document.getElementById("Value").value
        let c = a * 0.5;
        document.getElementById("Ans").innerHTML = c;
}

document.getElementById("GST1").onclick = function(){
     event.preventDefault()
    let a = document.getElementById("Value").value
        let c = a * 0.12;
        document.getElementById("Ans").innerHTML = c;
}

document.getElementById("GST2").onclick = function(){
     event.preventDefault()
    let a = document.getElementById("Value").value
        let c = a * 0.18;
        document.getElementById("Ans").innerHTML = c;
}

document.getElementById("GST3").onclick = function(){
     event.preventDefault()
    let a = document.getElementById("Value").value
        let c = a * 0.28;
        document.getElementById("Ans").innerHTML = c;
}