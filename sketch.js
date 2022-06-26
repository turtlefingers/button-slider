let socket = io();

let buttonX;
let buttonY;
let buttonRadius;
let buttonH;

let lineStartX;
let lineEndX;
let lineY;
let handleX;

function setup() {
  createCanvas(windowWidth, windowHeight);
  init();
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
  init();
}

function draw() {
  background("orange");
  
  cursor(ARROW);
  button();
  slider();
}

function init(){
  buttonX = width/2;
  buttonY = height/2 - 100;
  buttonRadius = 50;
  buttonH = 10;
  
  lineStartX = width/2 - 100;
  lineEndX   = width/2 + 100;
  lineY      = height/2 + 100;
  
  handleX      = lineStartX;
  handleRadius = 25;
}

function button(){
  if(dist(mouseX,mouseY,buttonX,buttonY - buttonH) < buttonRadius){
    cursor(HAND);
    if(mouseIsPressed){
      buttonH = lerp(buttonH,2,0.5);
    }
    else{
      buttonH = lerp(buttonH,7,0.5);
    }
  }
  else {
    buttonH = lerp(buttonH,10,0.5);
  }
  
  noStroke();
  fill(200);
  ellipse(buttonX,buttonY,buttonRadius*2,buttonRadius*2);
  
  fill(255);
  ellipse(buttonX,buttonY - buttonH,buttonRadius*2,buttonRadius*2);
  fill(240);
  ellipse(buttonX,buttonY - buttonH,buttonRadius*2-15,buttonRadius*2-15);
}

function slider(){
  if(dist(mouseX,mouseY,handleX,lineY) < handleRadius){
    cursor(HAND);
    if(mouseIsPressed){
      handleRadius = lerp(handleRadius,25,0.5);
    }
    else{
      handleRadius = lerp(handleRadius,27,0.5);
    }
  }
  else {
    handleRadius = lerp(handleRadius,25,0.5);
  }
  
  stroke(255);
  strokeWeight(10);
  line(lineStartX,lineY,lineEndX,lineY);
  fill("orange");
  ellipse(handleX,lineY,handleRadius*2,handleRadius*2);
}

function mousePressed(){
  if(dist(mouseX,mouseY,buttonX,buttonY - buttonH) < buttonRadius){
    socket.emit("value", [1]);
  }
  
  if(mouseX > lineStartX 
     && mouseX < lineEndX
    && mouseY > lineY - handleRadius
    && mouseY < lineY + handleRadius){
    
    handleX = mouseX;
    
    let v2 = map(mouseX,lineStartX,lineEndX,0,1);
    socket.emit("value", [0, v2]);
  }
  
}

function mouseReleased(){
  console.log(0);
}

function mouseDragged(){
  if(mouseX > lineStartX 
     && mouseX < lineEndX
    && mouseY > lineY - handleRadius
    && mouseY < lineY + handleRadius){
    
    handleX = mouseX;
    let v2 = map(mouseX,lineStartX,lineEndX,0,1);
    socket.emit("value", [0, v2]);
  }
}

