//ray illusion
let video, faceMesh;
let faces = [];

let eye = {
	x: 0,
	y: 0,
	z: 600
};

let VW = 640;
let VH = 480;
let tx = 0;
let ty = 0;

async function setup() {
	// put canvas in the sketch5 div
	createCanvas(windowWidth, windowHeight, WEBGL).parent('sketch5');

	video = createCapture(VIDEO, {
		flipped: true
	});

	video.size(VW, VH);
	video.hide();
	//ml5 1 face detect, and flip video so match real life movement
	faceMesh = await ml5.faceMesh({ //https://docs.ml5js.org/#/reference/facemesh?id=description
		maxFaces: 1,
		flipped: true
	});

	faceMesh.detectStart(video, results => faces = results);
}

function draw() {
	//  background
	background(0);

	if (faces.length > 0) {
		let f = faces[0];

		let a = f.keypoints[33]; //get eye
		let b = f.keypoints[263]; //get another eye
		//calculate intersection of 2 eyes and give a center point in xy
		let mx = (a.x + b.x) / 2;
		let my = (a.y + b.y) / 2;
		//maps eye center pt with the screen in range of -1 to 1
		let tx = (mx / VW) * 2 - 1;
		let ty = -((my / VH) * 2 - 1);
		//f.box.width is width of face in pixel
		//calculate the face width
		let faceW = f.box.width / VW;
		//calculate the distance between face and cam and limit it
		let tz = constrain(210 / faceW, 400, 1400) * (height / VH);

		//update, i was trying to find a filter or lag, since it feels
		//very unsmooth, then i found lerp in p5. so basically move data
		//by a more linear way of .25
		eye.x = lerp(eye.x, tx, 0.25);
		eye.y = lerp(eye.y, ty, 0.25);
		eye.z = lerp(eye.z, tz, 0.15);

	}
	//get cam movement, convert coord to camera coordinate
	//set limitation
	let RANGE = width * 0.8;

	let ex = eye.x * RANGE; //camera x
	let ey = -eye.y * RANGE; //camera y
	let ez = eye.z; //camera z

	//movecamera
	camera(ex, ey, ez, ex, ey, 0, 0, 1, 0); //https://p5js.org/reference/p5/camera/
	//camera does not center the cube, so i reach out for help from my friend kurt who did something similar before
	//based on my understanding rn, frustum is like set up boundaires for camera
	//so camera can only see inside of the boundary
	let sw = width / 2; //half the canvas width
	let sh = height / 2; //half the canvas height
	let n = 10;
	frustum(
		n * (-sw - ex) / ez, //left
		n * (sw - ex) / ez, //right
		n * (ey - sh) / ez, //buttom
		n * (sh + ey) / ez, //top
		n, //near
		8000 //far
	); // the calculation inside is pretty much how far the screen edge is from your eye
	// divide by ez so account for how far your eye is from the screen
	//*n to scale the result to the near clipping plane
	//https://p5js.org/reference/p5/frustum/

	//lighting
	ambientLight(30, 40, 80);
	//time
	let t = frameCount * 0.01;
	
	let lx = sin(t) * 300;
	let ly = cos(t) * 300;

	
	let r = map(tx, -1, 1, 0, 200);
	let g = map(ty, -1, 1, 0, 200);
	let b = map(tx, -1, 1, 200, 0);

	pointLight(r, 180, 240, lx, ly, 200);

	pointLight(250, g, b, 2*lx, -200, 100);
	pointLight(r, 120, b, -200, -1*ly, 100);
	
	pointLight(255, 0, 0, -0, 1.5*lx, 100);

	// soft ambient light
	ambientLight(25, 30, 55);

	let depth = height * 1.2;

	//cube
	//size, mapped w distance from cam
	let s = min(width, height) * map(ez, 100, 2400, 0.2, 0.5);

	push();
	//position cube
	translate(0, 0, -depth * 0.4);
	specularMaterial(20, 200, 200);
	shininess(15);
	fill(200, 220, 255, 100);
	stroke(255);

	strokeWeight(1)

	box(s); //https://p5js.org/reference/p5/box/
	pop();
}
//fullscreen
function keyPressed() {
	if (key === 'f' || key === 'F') {
		fullscreen(!fullscreen());
	}
}

//adjust window
function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
}