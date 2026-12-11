let colorList = ['red','green','white'];
let dc;
let x1 = 720;
let y1 = 650;
var game1 = "start";
let hat;
let carrotN;
let C = []
let stickR;
let stickL;


function setup() {
  createCanvas(1440, 750);
  if (frameCount % 10 === 0) {
    dc = random(colorList);
  }

  hat = new DraggingObject(950, 300);
  carrotN = new DraggingObject(100, 650);
  stickR = new DraggingObject(1200, 500);
  stickL = new DraggingObject(1200, 400);
  C[0] = new DraggingObject(30,300);
  C[1] = new DraggingObject(130,300);
  C[2] = new DraggingObject(230,300);
  C[3] = new DraggingObject(330,300);
  C[4] = new DraggingObject(430,300);
  C[5] = new DraggingObject(30,400);
  C[6] = new DraggingObject(130,400);
  C[7] = new DraggingObject(230,400);
  C[8] = new DraggingObject(330,400);
  C[9] = new DraggingObject(430,400);
  C[10] = new DraggingObject(30,525);
  C[11] = new DraggingObject(130,525);
  C[12] = new DraggingObject(230,525);
  C[13] = new DraggingObject(330,525);
}

function resetItems() {
  hat.x = 950;
  hat.y = 300;
  carrotN.x = 100;
  carrotN.y = 650;
  stickR.x = 1200;
  stickR.y = 500;
  stickL.x = 1200;
  stickL.y = 400;
  C[0] = new DraggingObject(30,300);
  C[1] = new DraggingObject(130,300);
  C[2] = new DraggingObject(230,300);
  C[3] = new DraggingObject(330,300);
  C[4] = new DraggingObject(430,300);
  C[5] = new DraggingObject(30,400);
  C[6] = new DraggingObject(130,400);
  C[7] = new DraggingObject(230,400);
  C[8] = new DraggingObject(330,400);
  C[9] = new DraggingObject(430,400);
  C[10] = new DraggingObject(30,525);
  C[11] = new DraggingObject(130,525);
  C[12] = new DraggingObject(230,525);
  C[13] = new DraggingObject(330,525);
}

function Playgame() {
  background("lightblue");
  fill("white");
  circle(x1, y1, 300);
  circle(x1, y1 - 190, 250);
  circle(x1, y1 - 345, 200);
  if (frameCount % 10 === 0) {
    dc = random(colorList);
  }
  fill(dc);
  textSize(50);
  text("Build Your Snowman", 200, 100);
  text("Press r to Restart", 1000, 100);
  text("Press f if Finished", 1000, 200);
}

function Hat(hx, hy) {
  fill("black");
  rect(hx, hy, 80, 110);
  rect(hx - 37.5, hy + 100, 150, 25);
}

function carrot(cx, cy) {
  fill("orange");
  triangle(cx, cy, cx - 100, cy + 20, cx, cy + 40);
}

function sticks(rx, ry, lx, ly) {
  fill("brown");
  rect(rx, ry, 150, 30);
  rect(rx - 60, ry + 10, 65, 10);
  rect(rx - 30, ry + 27.5, 45, 10);
  rect(rx - 30, ry - 7.5, 45, 10);

  rect(lx, ly, 150, 30);
  rect(lx + 140, ly + 12.5, 65, 10);
  rect(lx + 130, ly + 30, 45, 10);
  rect(lx + 130, ly - 7.5, 45, 10);
}
function coal(){
for(let C1 = 0; C1 < C.length; C1=C1+1) {
let Button = C[C1] 
fill("black")
circle(Button.x, Button.y, 30)
}

}

function keyPressed() {
  print('key', key);
  if (key === 'r' || key === 'R') {
    game1 = "start";
    resetItems();
  } else if (key === 'p' || key === 'P') {
    game1 = "game";
  }
  if (key === 'f'|| key === 'F') {
  game1 = "end"
  }
}

function drawStartScreen() {
  background("lightblue");
  textSize(50);
  if (frameCount % 10 === 0) {
    dc = random(colorList);
  }
  fill(dc);
  text("Build Snowman", 500, 100);
  text("Press p to Start", 500, 500);
}
function Endscreen(){
background("lightblue")
if (frameCount % 10 === 0) {
    dc = random(colorList);
  }
  fill(dc);
  textSize(50);
  text("Press r to Restart", 1000, 100);
  fill("white");
  circle(x1, y1, 300);
  circle(x1, y1 - 190, 250);
  circle(x1, y1 - 345, 200);
}

function draw() {
  if (game1 === "start") {
    drawStartScreen();
  } else if (game1 === "game") {
    Playgame();
    Hat(hat.x, hat.y);
    carrot(carrotN.x, carrotN.y);
    sticks(stickR.x, stickR.y, stickL.x, stickL.y);
    coal()
  }
  if (game1 === "end"){
    Endscreen();
    Hat(hat.x, hat.y);
    carrot(carrotN.x, carrotN.y);
    sticks(stickR.x, stickR.y, stickL.x, stickL.y);
    coal();
  }
}

function mousePressed() {
  carrotN.SDragger();
  hat.SDragger();
  stickR.SDragger();
  stickL.SDragger();
  for(let C1 = 0; C1 < C.length; C1=C1+1) {
  let Button = C[C1];
  Button.SDragger();
  }
}

function mouseDragged() {
  hat.Dragger();
  carrotN.Dragger();
  stickR.Dragger();
  stickL.Dragger();
  for(let C1 = 0; C1 < C.length; C1=C1+1) {
  let Button = C[C1];
  Button.Dragger();
}
}
function mouseReleased() {
  hat.Dragging = false;
  carrotN.Dragging = false;
  stickR.Dragging = false;
  stickL.Dragging = false;
  for(let C1 = 0; C1 < C.length; C1=C1+1) {
  let Button = C[C1];
  Button.Dragging = false;
}
}
class DraggingObject {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.Dragging = false;
  }

  Dragger() {
    if (this.Dragging) {
      this.x = mouseX;
      this.y = mouseY;
    }
  }
  SDragger() {
    if (dist(mouseX, mouseY, this.x, this.y) < 80) {
      this.Dragging = true;
    }
  }
}
