function firstChar(text) {
	if(text === ""){
		return "";
	}
	
  let result = text.trim()[0];
  return result;
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
const text = prompt("Enter text:");
alert(firstChar(text));
