//-The unordered list where the player’s guessed letters will appear. -The button with the text “Guess!” in it.
//-The text input where the player will guess a letter. -The empty paragraph where the word in progress will appear.
//-The paragraph where the remaining guesses will display.-The empty paragraph where messages will appear when the player guesses a letter. 
// -The hidden button that will appear prompting the player to play again.
//-Create another global variable called word and give it the value of "magnolia". 
const guessedLettersElement = document.querySelector(".guessed-letters");
const guessLetterButton = document.querySelector(".guess");
const letterInput = document.querySelector(".letter");
const wordInProgress = document.querySelector(".word-in-progress");
const remainingGuesses = document.querySelector(".remaining");
const message = document.querySelector(".message");
const playAgainButton = document.querySelector(".play-again-hide");
const word = "magnolia";
const guessedLetters = [];
//Create and name a function to update the paragraph’s innerText for the “word-in-progress” element with circle symbols (●) to represent each 
//letter in the word. The function will loop over a string — currently “magnolia” — and push one placeholder for each letter in the word to 
//an array. The items in the array will be joined together and become the inner text for the word in progress.

// Function: update the .word-in-progress paragraph to show a ● placeholder for each letter
const placeholder = function (word) {
	const placeholderLetters = [];
	// Loop over each character in the word and push a circle for each
	for (const letter of word) {
		console.log(letter); // useful while debugging
		placeholderLetters.push("●");
	}
	// Set the joined placeholders as the innerText of the element
	wordInProgress.innerText = placeholderLetters.join("");
};
// Initialize the UI with placeholders for the current word
placeholder(word);
//Add an event listener for when a player clicks the Guess button. In the callback function, add a parameter for the event: e.
//Because you’re working with a form, you want to prevent the default behavior of clicking a button, the form submitting, and then reloading the 
//page. To prevent this reloading behavior, add this line of code at the top of the callback function: e.preventDefault();.
//Create and name a variable to capture the value of the input. Log out the value of the variable capturing the input. Then, empty the value 
//of the input. You should see the letter you enter into the input field in the console when the Guess button is clicked. 
guessLetterButton.addEventListener("click", function (e) {
	e.preventDefault();
	//Inside the event handler function for the Guess button, empty the text of the message element.
	message.innerText = "";

	const guess = letterInput.value;
	console.log(guess);
	// Let's make sure that it is a single letter
	const goodGuess = validateInput(guess);

	if (goodGuess) {
	makeGuess(guess);
	}
	letterInput.value = "";
});
//Create and name a function that accepts the input value as a parameter. This function’s purpose is to validate the player’s input.
//Inside the function, create a variable for the accepted letter sequence: const acceptedLetter = /[a-zA-Z]/. Now your code uses a regular expression 
//to ensure the player inputs a letter!Still inside the function, use a conditional block to check for different scenarios. First, check if the input 
//is empty. Then, check if the player has entered more than one letter. Finally, check if they’ve entered a character that doesn’t match the regular 
//expression pattern. Hint: You’ll need the .match() method here. Each condition should have a message directing the player on what to input. 
//If all the other conditions aren’t met, the input is a letter, which is what you’re looking for! Return the input.
const validateInput = function (input) {
	const acceptedLetter = /[a-zA-Z]/;
	if (input.length === 0) {
		//check if input is empty
		message.innerText = "Please enter a letter.";
	} else if (input.length > 1) {
		//check if you typed more than one letter
		message.innerText = "Please enter a single letter.";
	} else if (!input.match(acceptedLetter)) {
		//did you type a number, a special letter, or a non letter?
		message.innerText = "Please enter a letter from A to Z.";
	} else {
		return input;
	}
};
//top of the code, create another global variable called guessedLetters with an 
///empty array. This array will contain all the letters the player guesses. 

//Below the function that checks input, create a new function called
//makeGuess that accepts a letter as the parameter. 
//JavaScript is case sensitive. We recommend converting your letter parameter to uppercase
//If the player already guessed the same letter, update the message to inform
//the player they’ve already guessed that letter and try again. If they haven’t
//guessed that letter before, add the letter to the guessedLetters array.
//Log out the guessedLetters array to the console
const makeGuess = function (guess) {
	guess = guess.toUpperCase();
	if (guessedLetters.includes(guess)) {
		message.innerText = "You already guessed that letter, silly. Try again.";
	} else {
		guessedLetters.push(guess);
		console.log(guessedLetters);

		showGuessedLetters();
		updatedWordInProgress(guessedLetters);
	}
};
//Create and name a function to update the page with the letters the player guesses.
//Empty the innerHTML of the unordered list where the player’s guessed letters will display.
//Create a new list item for each letter inside your guessedLetters array (i.e., the global variable) and add it to the unordered list.
//Call the function inside the else statement of the makeGuess function so the letter displays when it hasn’t been guessed before.
const showGuessedLetters = function () {
	guessedLettersElement.innerHTML = "";
	for (const letter of guessedLetters) {
		const li = document.createElement("li");
		li.innerText = letter;
		guessedLettersElement.append(li);
	}
};
//Create and name a function to update the word in progress that accepts the guessedLetters array as a parameter. This function will replace the 
//circle symbols with the correct letters guessed. Create a variable called wordUpper to change the word variable to uppercase. On the following 
//line, create a variable to split the word string into an array so that the letter can appear in the guessedLetters array: const wordArray 
//= wordUpper.split("");. Then, log out wordArray to see what this does! Check if the wordArray contains any letters from the guessedLetters array. 
//If it does contain any of the letters, update the circle symbol with the correct letter. Hint: You’ll want to create a new array with the updated 
//characters and then use join() to update the empty paragraph where the word in progress will appear.
//Call your new shiny new function at the bottom of the else statement inside the makeGuess function and pass it guessedLetters as an argument.
const updatedWordInProgress = function (guessedLetters) {
	const wordUpper = word.toUpperCase();
	const wordArray = wordUpper.split("");
	const revealWord = [];
	for (const letter of wordArray) {
		if (guessedLetters.includes(letter)) {
			revealWord.push(letter.toUpperCase());
		} else {
			revealWord.push("●");
		}
	}
	wordInProgress.innerText = revealWord.join("");
	checkIfWin();
};
//Create and name a function to check if the player successfully guessed the word and won the game. Begin by verifying if their word in progress 
//matches the word they should guess.If the player has won, add the “win” class to the empty paragraph where messages appear when they guess the 
//letter. Also, update the paragraph’s contents to: <p class="highlight">You guessed correct the word! Congrats!</p>.
//At the bottom of the function that updates the word in progress, call this function to check if the player has won.
const checkIfWin = function () {
	if (word.toUpperCase() === wordInProgress.innerText) {
		message.classList.add("win");
		message.innerHTML = `<p class="highlight">You guessed the correct word! Congrats!</p>`;
	}
};
