
let canvas;

function setup(){
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0, 0);
    canvas.style("z-index", -2);
    
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}

function mouseMoved(){
    yesDraw(mouseX, mouseY);
    yesDraw(mouseX - 10, mouseY - 10)
    yesRect(mouseX, mouseY);
}

function yesDraw(_x, _y){
    strokeWeight(0);
    fill(random(200, 255), random (200, 255), random (200, 255));
    ellipse(_x, _y, 30, 30);
}

function yesRect(_x, _y){
    strokeWeight(0);
    fill(255, 182, 193);
    rect(_x,_y, 30, 20, 55, 55);
}

function draw(){
   rectSpin(50, 0);
   rectSpin(100, 0);
   rectSpin(150, 0);
   rectSpin(200, 0);
   rectSpin(250, 0);
   rectSpin(300, 0);
   rectSpin(350, 0);
   rectSpin(400, 0);
}

function rectSpin(_x, _y){
    let angle = frameCount * 0.01;
    stroke(245, 73, 99);
    push();
    rotate(angle);
    fill(255,182,193);
    rect(_x, _y, 40, 20);
    pop();
}