let myFont;

const fullText = "Love Me?";
let typed = fullText;        
let lastCharVisible = true;  

function preload() {
  myFont = loadFont("PinyonScript-Regular.ttf");
}

function setup() {
  createCanvas(600, 600);
  textFont(myFont);
  textSize(70);
  textAlign(CENTER, CENTER);
  noStroke();
}

function draw() {
  background(145, 22, 13);
  fill(255);

  const padding = 60;
  text(typed, padding, padding, width - padding * 2, height - padding * 2);
}

function keyPressed() {
  // SPACE toggles last character
  if (key === " ") {
    typed = lastCharVisible ? fullText.slice(0, -1) : fullText;
    lastCharVisible = !lastCharVisible;

    // prevent page scroll
    return false;
  }
}