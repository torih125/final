let noiseMax = 0.5;
let slider;
let zoff = 0;
let zoffSecond = 100;
let zoffThird = 200;
let zoffFourth = 300;
let t = 0; 
let lastReset = 0;
let img1 
let img2
let img3
let img4
let img5
let img6
let img7
let img8
let img9
const resetInterval = 12000;

function setup() {
  createCanvas(windowWidth, windowHeight * 4 + 400);
  loadImage(
    "assets/LUSH.logo.png",
    loadedImage => {
      img1 = loadedImage;
    }
  );
  loadImage(
    "assets/bathbombSNOWFAIRY.png",
    loadedImage => {
      img2 = loadedImage;
    }
  );
  loadImage(
    "assets/bathbombSFGROOVY.png",
    loadedImage => {
      img3 = loadedImage;
    }
  );
  loadImage(
    "assets/bathbombSPFAIRY.png",
    loadedImage => {
      img4 = loadedImage;
    }
  );
   loadImage(
    "assets/bathbombTREE.png",
    loadedImage => {
      img5 = loadedImage;
    }
  );
  loadImage(
    "assets/snowfairy.png",
    loadedImage => {
      img6 = loadedImage;
    }
  );
   loadImage(
    "assets/groovySF.png",
    loadedImage => {
      img7 = loadedImage;
    }
  );
    loadImage(
    "assets/spFairy.png",
    loadedImage => {
      img8 = loadedImage;
    }
  );
     loadImage(
    "assets/christmastree.png",
    loadedImage => {
      img9 = loadedImage;
    }
  );
  background("#0F1018");
  resetSketch();
}

function draw() {
  if (millis() - lastReset >= resetInterval) {
    resetSketch();
  }

  noFill()
  strokeWeight(7)
  const steps = 0.004

  let myColor = color("#35c9ff");
  let myColor2 = color("#ff7fd9");
  let myColor3 = color("#ce74ff");
  let myColor4 = color("#9fdd4f");
  myColor.setAlpha(10)
  myColor2.setAlpha(10)
  myColor3.setAlpha(10)
  myColor4.setAlpha(10)

  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);

    for (let blob = 0; blob < 4; blob++) {
      const y = blob === 0
        ? windowHeight * 0.6
        : blob === 1
          ? windowHeight * 1.5
          : blob === 2
            ? windowHeight * 2.5
            : windowHeight * 3.5;
      const blobZoff = blob === 0
        ? zoff
        : blob === 1
          ? zoffSecond
          : blob === 2
            ? zoffThird
            : zoffFourth;
      stroke(blob === 0 ? myColor : blob === 1 ? myColor2 : blob === 2 ? myColor3 : myColor4);
      push();
      translate(width / 2, y);

      beginShape();
      for (let a = 0; a < TWO_PI; a += 0.01) {
        let xoff = map(cos(a), -1, 1, 0, 5);
        let yoff = map(sin(a), -1, 1, 0, 5);

        let r = map(noise(xoff, yoff, blobZoff), 0, 1, 45, 400);
        let x = cos(a) * r;
        let y = sin(a) * r;
        vertex(x, y);
      }
      endShape(CLOSE);

      pop();
      if (blob === 0) zoff += 0.008;
      else if (blob === 1) zoffSecond += 0.008;
      else if (blob === 2) zoffThird += 0.008;
      else zoffFourth += 0.008;

    }
  }

  if (img1) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img1.height / img1.width;
    image(img1, windowWidth/20, windowHeight/2 - 375, imgWidth, imgHeight);
  }

  if (img2) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img2.height / img2.width;
    image(img2, windowWidth/2 - 100, windowHeight/2 - 50, imgWidth, imgHeight);
  }

  if (img3) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img3.height / img3.width;
    image(img3, windowWidth/2 - 100, windowHeight/2 + 700, imgWidth, imgHeight);
  }

  if (img4) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img4.height / img4.width;
    image(img4, windowWidth/2 - 100, windowHeight/2 + 1600, imgWidth, imgHeight);
  }

  if (img5) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img5.height / img5.width;
    image(img5, windowWidth/2 - 100, windowHeight/2 + 2400, imgWidth, imgHeight);
  }

  if (img6) {
    const imgWidth = 175;
    const imgHeight = imgWidth * img6.height / img6.width;
    image(img6, windowWidth/2 + 350, windowHeight/2 - 150, imgWidth, imgHeight);
  }

   if (img7) {
    const imgWidth = 260;
    const imgHeight = imgWidth * img7.height / img7.width;
    image(img7, windowWidth/2 + 350, windowHeight/2 + 650, imgWidth, imgHeight);
  }

  if (img8) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img8.height / img8.width;
    image(img8, windowWidth/2 + 350, windowHeight/2 + 1550, imgWidth, imgHeight);
  }

   if (img9) {
    const imgWidth = 250;
    const imgHeight = imgWidth * img9.height / img9.width;
    image(img9, windowWidth/2 + 350, windowHeight/2 + 2350, imgWidth, imgHeight);
  }
}

function resetSketch() {
  lastReset = millis(); 
  noiseSeed(random(10000)); 
  t = 0; 
  background(20); 
}