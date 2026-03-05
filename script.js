// script.js
const TOTAL_ENERGY = 100;

function syncDisplay() {
    document.getElementById('propulsionDisplay').innerText = document.getElementById('propulsion').value;
    document.getElementById('defenseDisplay').innerText = document.getElementById('defense').value;
    document.getElementById('navigationDisplay').innerText = document.getElementById('navigation').value;
    document.getElementById('communicationDisplay').innerText = document.getElementById('communication').value;
}

function getTotalUsed(){
    return Number(document.getElementById("propulsion").value) + 
           Number(document.getElementById("defense").value) + 
           Number(document.getElementById("navigation").value) + 
           Number(document.getElementById("communication").value);
}

function updateRemaining(){
    let used = getTotalUsed();
    document.getElementById("remaining").innerText = TOTAL_ENERGY - used;
    ["propulsion", "defense", "navigation", "communication"].forEach(updateEfficiency);
    syncDisplay();
}

function updateEfficiency(system){
    let value = Number(document.getElementById(system).value);
    let eff = document.getElementById(system+"Eff");
    if(value === 0){ 
        eff.innerText = "OFFLINE"; 
        eff.className = "status-tag status-low"; 
    } else if(value >= 40){ 
        eff.innerText = "MAXIMUM"; 
        eff.className = "status-tag status-high"; 
    } else { 
        eff.innerText = "NOMINAL"; 
        eff.className = "status-tag status-high"; 
    }
}

function changePower(system, amount){
    let input = document.getElementById(system);
    let newValue = Number(input.value) + amount;
    if(newValue < 0) newValue = 0;
    if((getTotalUsed() - Number(input.value) + newValue) > TOTAL_ENERGY){
        document.getElementById("message").innerHTML = "⚠ J.A.R.V.I.S. : POWER OVERLOAD DETECTED";
        return;
    }
    document.getElementById("message").innerHTML = "";
    input.value = newValue;
    updateRemaining();
}

// Initial call
updateRemaining();