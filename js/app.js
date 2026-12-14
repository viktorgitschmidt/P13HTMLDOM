// For loop that runs 13 times


for(let i= 1;i <=13; i++){
console.log (Math.floor (Math.random()*6) + 1);
}



for(let i=1;i<=1024; i *= 2){
  console.log(i)
}

for (let i=10;i>=0; i -- ){
console.log(i)
}

function power (number, powerOf) {
  let result = number; //cache

  for (let i = 1; i < powerOf; i++) {
    result *= number;
  }
  return result;
}

console.log(power(4, 24));



const verse1 = " green bottles hanging on the wall ";
const verse2 = " and if one green bottle, should accidentally fall, there will be ";

let numberOfBottles = 999;

for (let i=numberOfBottles ;i>0; i-- ){
  console.log(numberOfBottles + verse1 + numberOfBottles + verse1 + verse2 + --numberOfBottles + verse1);
}

let favoriteColors = ["red", "green", "yellow", "blue", "black"];
let favoriteNumbers = [0,   6,   12,   16,   34];
let settings = [true, false, true, true, false];

// Reading an element from an array
console.log(favoriteColors [2]);
console.log(favoriteNumbers[1]);
console.log(settings[2]);

// Modifying an array
console.log(favoriteColors[4]);
favoriteColors[4] = "white";  // Assign array index 4 from black to white
console.log(favoriteColors[4]);

// Reading the length of an array
console.log(favoriteColors.length);
console.log(favoriteNumbers.length);
//last index number is .length -1

// reading all items in an array
// more control
console.log ("All colors for loop");
for (let i=0; i<favoriteColors.length; i++ ){
  console.log(favoriteColors[i]);
}

// less control
console.log ("All colors for each");
favoriteColors.forEach(color => {
  console.log(color);
})


// Every other color
console.log ("Every other color for loop")
for (let i=0; i<favoriteColors.length; i+= 2 ){
  console.log(favoriteColors[i]);
}
