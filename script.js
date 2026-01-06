// Generate a random hex color
function randomColor() {
  const hex = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }

  return color;
}

let intervalId = null;

// Change background color
function changeBgColor() {
  document.body.style.backgroundColor = randomColor();
}

// Start changing background color
function startChangingColor() {
  if (intervalId === null) {
    intervalId = setInterval(changeBgColor, 1000);
  }
}

// Stop changing background color
function stopChangingColor() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

// Event listeners
document.getElementById("start").addEventListener("click", startChangingColor);
document.getElementById("stop").addEventListener("click", stopChangingColor);
