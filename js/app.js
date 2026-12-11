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
