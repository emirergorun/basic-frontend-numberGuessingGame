// NUMBER GUESSING GAME

const value = Math.floor((Math.random() * 100) + 1);
let resultText = document.getElementById("result");
let resultBool = false;
let userGuess = window.prompt("Please enter a number. (1-100)");
let restartButton = document.getElementById("restart");


for(i=4; i>0; i--){

	userGuess = Number(userGuess);

	if(Number.isNaN(userGuess)){
		userGuess = window.prompt("Please enter a number. " + i + " tries remaining.");
	}else if(userGuess > 100 || userGuess < 1){
		userGuess = window.prompt("Please enter a valid number. (1-100) " + i + " tries remaining.");
	}else if(userGuess != value && userGuess > value){
		userGuess = window.prompt("Wrong! Try a smaller number. " + i + " tries remaining.");
	}else if(userGuess != value && userGuess < value){
		userGuess = window.prompt("Wrong! Try a larger number. " + i + " tries remaining.");
	}else{
		resultText.textContent = value + " is correct!";
		resultBool = true;
		break;
	}
}

if(!resultBool){
	resultText.textContent = "You lost. The value was " + value + ".";
}