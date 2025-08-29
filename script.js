
function changeText() {
    document.getElementById("demoText").textContent = "🎉 You clicked the button! Text changed!";
}


function toggleText() {
    let p = document.getElementById("toggleText");
    if (p.textContent.includes("clicked")) {
        p.textContent = "Click the button to toggle this text.";
    } else {
        p.textContent = " You clicked! Text is toggled!";
    }
}
