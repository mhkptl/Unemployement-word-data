
let loadData;
let table;
let monthSlider;
let autoSlide = 0;
let yearSlider;
let bubbles = [];
let playButton;
let isPlaying = false;
let speed = 0;
let activeBubble = null;
let activeTitleWord = null;
let ritaInfo = {};
// let url1 = "https://api.wordnik.com/v4/word.json/";
// let word = "employment";
// let defurl = "/definitions?limit=200&includeRelated=false&useCanonical=false&includeTags=false&api_key=9bln72in78cm6p4gezgm5z85r2kyzgr3d54gkdnbrb71jcjja"; 

const ageColours = {
  '16-19': {r: 255, g: 89, b: 144},
  '20-24': {r: 255, g: 150, b: 89},
  '25-34': {r: 242, g: 211, b: 73},
  '35-44': {r: 120, g: 191, b: 107},
  '45-54': {r: 46, g: 163, b: 199},
  '55-64': {r: 150, g: 167, b: 255},
  '65+': {r: 225, g: 150, b: 255}
}

//upload the dataset to visualize
function preload(){
  table = loadTable('unemployment.csv', 'csv', 'header');
  //relatedWords = loadJSON(url1 + word + defurl, gotData);
}

// function gotData(data){
//   print(data);
// }

function setup() {
  createCanvas(1470, 800);

  let titleWords = ["unemployment", "rate", "age"];

  for(let i = 0; i < titleWords.length; i++){
    let w = titleWords[i];
    //let syl = 
    //let pos = RiTa.pos(w, {simple: true});
    //let pos = 

    ritaInfo[w] = {syllables: RiTa.syllables(w), pos: RiTa.pos(w)};
  }
  // rg = RiTa.syllables("hello")
  // print(rg);
  // starting position for the first circle
  let startX = 200;
  let space = 300;
  let startY = 450;

  // create object with the csv 
  loadData = new LoadData(table);
  // organize/catagorize the data
  loadData.data();

  // get list of years and age groups from the data
  let years = loadData.getYears();
  let ageGroups = loadData.getAgeGroup();

  // create circle for each age group by iterating through the array
  for (let b = 0; b < ageGroups.length; b++) {
    
    // create grid of circles
    let column = b % 4; // coloum # is the remainder
    let row = int(b/4); //divdes and removes the decimal to get 0 or 1

    // calculate the positions for each circle
    let x = startX + (column * space);
    let y = startY + (row * 120);

    // get the corresponding age group colours from the object key-value pairs
    let colour = ageColours[ageGroups[b]];

    // create a new circle for this age group
    let bubble = new WordBubble(x, y, colour, ageGroups[b], 'unemployment');

    // add it to the list of circles
    bubbles.push(bubble);
  }

  // make a manual slider to control the years
  yearSlider = createSlider(years[0], years[years.length - 1], years[0], 1);
  yearSlider.position(100, 680);
  // make a silder for the months
  monthSlider = createSlider(1, 12, 1, 1);
  monthSlider.position(415, 680);
  // make a button that allows the month slider to be automatic using toggle function
  playButton = createButton('Play');
  playButton.position(555, 680);
  playButton.mousePressed(toggle);

  // update circles with the initial data (first year and month)
  updateBubble();
  
}

function draw() {
  background(200);

  textSize(30);
  textAlign(CENTER);
  textFont("Times New Roman")
  text('Unemployment Rate by Age', 735, 60);

  legend(); // draw the legend

  // display each bubble in the array
  for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].display();
    // if(bubbles[i].definitions.length > 0){
    //   text(bubbles[i].definitions[0], 20, height - 40, width - 40);
    // }
  }
  
  if(activeBubble && activeBubble.definitions.length > 0){

    fill(0);
    noStroke();
    textSize(20);
    textAlign(CENTER);
    text(activeBubble.definitions, width/2, height - 50);
  } 
    
  if(activeTitleWord){
    let info = ritaInfo[activeTitleWord];
    let syl;
    let pos;

    if(info){
      syl = info.syllables;
      pos = info.pos;
    }
    else{
      syl = "(no data)";
      pos = "(no data)";
    }
    fill(0);
    textAlign(CENTER);
    textSize(20);
    text(activeTitleWord + " --> Syllables: " + syl + " , Part of Speech: " + pos, width/2, height - 700);
  }
  
  // convert the current month to the name to display
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let currentMonth = monthNames[monthSlider.value() - 1];
  let currentYear = yearSlider.value();

  // display title and date info
  fill(0);
  textSize(20);
  text(currentMonth + ' ' + currentYear, 1280, 680);
  text('Year:', 50, 695);
  text('Month:', 350, 695);

  // determine if the play button is pressed
  if (isPlaying) {
    speed++;

    // change the month every 30 frames
    if (speed >= 30) {
      speed = 0;

      let m = monthSlider.value();
      m += 1;

      // wraps back to january after reaching december
      if (m > 12) {
        m = 1;
      }

      // update the slider to the current month
      monthSlider.value(m);

      // update the circle with new data
      updateBubble();
    }
  }
}

// update the circles with the current data based on the sliders
function updateBubble() {
  let year = yearSlider.value();
  let month = monthSlider.value();

  // get all of the data associated with this date
  let records = loadData.getRecords(year, month);

  // update each circle with its corresponding data
  for (let i = 0; i < bubbles.length; i++) {
    let bubble = bubbles[i];
  
    // find the data that matches the age group, then update
    for (let r = 0; r < records.length; r++) {
      if (records[r].ageGroup == bubble.ageGroup) {
        bubble.update(records[r].rate);
      }
    }
  }
}

function mousePressed(){
  
  // determine title word press and return RiTa info
  if(mouseX > 530 && mouseX < 750 && mouseY > 35 && mouseY < 70){
    activeTitleWord = "unemployment";
    return;
  }
  if(mouseX > 750 && mouseX < 800 && mouseY > 35 && mouseY < 70){
    activeTitleWord = "rate";
    return;
  }
  if(mouseX > 850 && mouseX < 920 && mouseY > 35 && mouseY < 70){
    activeTitleWord = "age";
    return;
  }

  // Get definition when bubble is clicked
  for(let i = 0; i < bubbles.length; i++){
    let b = bubbles[i];
    let d = dist(mouseX, mouseY, b.x, b.y);
    if (d < b._size/2){
      activeBubble = b;
      b.getWordnik();
      //showInfo(b.w);
    }
  }

  
}

// change the play/pause button when clicked
function toggle() {
  if (isPlaying) {
    isPlaying = false;
    playButton.html('Play');
  }
  else {
    isPlaying = true;
    playButton.html('Pause');
  }
}

// updates the circles when the slider is manually released
function mouseReleased() {
  updateBubble();
}

function legend() {

  let legendX = 1300;
  let legendY = 60;

  fill(0);
  textAlign(LEFT);
  textSize(20);
  text('Age Groups', legendX - 20, legendY);

  let ageGroups = loadData.getAgeGroup();

  // draw a square for each age group with its colour
  for (let i = 0; i < ageGroups.length; i++) {
    let ageGroup = ageGroups[i];
    let colour = ageColours[ageGroup];
    
    let itemY = legendY + 30 + (i * 25);
    
    // Draw colored square
    fill(colour.r, colour.g, colour.b);
    noStroke();
    square(legendX - 20, itemY - 15, 15);
    
    // Draw age group label
    fill(0);
    textSize(20);
    text(ageGroup, legendX + 5, itemY);
  }
}

// function showInfo(word){
//   let info = ritaInfo[word];
//   let syl;
//   let pos;

//   if(info){
//     syl = info.syllables;
//     pos = info.pos;
//   }
//   else{
//     syl = "(no data)";
//     pos = "(no data)";
//   }

//   fill(0);
//   textAlign(CENTER);
//   textSize(20);
//   text(word + "--> Syllables: " + syl + " , Part of Speech: " + pos, width/2, height - 90);
// }
