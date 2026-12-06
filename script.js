function firstChar(text) {
  let result = text.splice(0,1);
  return result;
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
const text = prompt("Enter text:");
alert(firstChar(text));
