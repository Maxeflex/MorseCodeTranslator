//ToDo: fix translateToPlainText function-> Translating Morse Code to Plain Text... 
// to Morse is working, to Plaintext not
const dictTtM = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
};
let inputString;
let outputString = "";
function translateToMorseCode(passedInput) {
  for (let j = 0; j < passedInput.length; j++) {
    if (passedInput[j] === " ") {
      outputString += "/";
    } else {
      outputString += dictTtM[passedInput[j]];
      outputString += " ";
    }
  }
  return outputString;
}
// fix this function, not working as intended
function translateToPlainText(passedInput) {
  for (let j = 0; j < passedInput.length; j++) {
    let morseCompiler = "";
    //no space or slash detected, add to morseCompiler
    if (passedInput[j] !== " " && passedInput[j] !== "/") {
      morseCompiler += passedInput[j];
    }
    //space or slash detected, translate morseCompiler and handle space or slash
    else {
      for (let k = j + 1; k < morseCompiler.length; k++) {
        let key = Object.keys(dictTtM).find(
          (key) => dictTtM[key].trim() === morseCompiler[j],
        );
        outputString += key;
        key = "";
        if (passedInput[j] === "/") {
          console.log("Space Detected");
          outputString += " ";
        } else if (passedInput[j] === " ") {
          console.log("Space Detected");
          continue;
        }
      }
    }
    return outputString;
  }
}

const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
let isMorseCode = true;
rl.question("Enter text: ", function (input) {
  inputString = input.toUpperCase();

  for (let i = 0; i < inputString.length; i++) {
    if (/[A-Z0-9,]/i.test(inputString)) {
      isMorseCode = false;
    } else {
        isMorseCode = true;
      
    }
    }
if (isMorseCode) {
    console.log("Translating Morse Code to Plain Text...");
      outputString = translateToPlainText(inputString); }
else {
console.log("Translating Plain Text to Morse Code...");
      outputString = translateToMorseCode(inputString);
}

    console.log("Translated Message: " + outputString);
    rl.close();
  
});
