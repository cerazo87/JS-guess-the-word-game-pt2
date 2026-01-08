//-The unordered list where the player’s guessed letters will appear. -The button with the text “Guess!” in it.
//-The text input where the player will guess a letter. -The empty paragraph where the word in progress will appear.
//-The paragraph where the remaining guesses will display.-The empty paragraph where messages will appear when the player guesses a letter. 
// -The hidden button that will appear prompting the player to play again.
//-Create another global variable called word and give it the value of "magnolia". 
const guessedLettersElement = document.querySelector(".guessed-letters");
const guessLetterButton = document.querySelector(".guess");
const letterInput = document.querySelector(".letter");
const wordInProgress = document.querySelector(".word-in-progress");
const remainingGuessesElement = document.querySelector(".remaining");
const remainingGuessesSpan = document.querySelector(".remaining span");
const message = document.querySelector(".message");
const playAgainButton = document.querySelector(".play-again");

let word = "magnolia";
let guessedLetters = [];
let remainingGuesses = 8;



const getWord = async function () {
	const response = await fetch("https://gist.githubusercontent.com/skillcrush-curriculum/7061f1d4d3d5bfe47efbfbcfe42bf57e/raw/5ffc447694486e7dea686f34a6c085ae371b43fe/words.txt");
	const words = await response.text();
	const wordArray = words.split("\n");
	const randomIndex = Math.floor(Math.random() * wordArray.length);
	word = wordArray[randomIndex].trim();
	placeholder(word);
};

// Fire off the game
getWord();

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
	//console.log(guess);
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

		updateGuessesRemaining(guess);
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

// Create a global variable called remainingGuesses and set it to a value of 8. The value 8 is the maximum number of guesses the player can make. 
// You can decrease or increase this value to make the game harder or easier for the player! Hint: The value of the remainingGuesses variable 
// will change over time.

// Create and name a new function that will accept the guess input as a parameter. In the code, place this function before the function that checks 
// if the player won. In the function, grab the word and make it uppercase. Because the player’s guess is uppercase, making the word they’re guessing 
// uppercase will compare letters with the same casing. Find out if the word contains the guess. If it doesn’t include the letter from guess, let 
// the player know that the word doesn’t contain the letter and subtract 1 from their remainingGuesses. If it does contain a letter, let the player 
// know the letter is in the word. Still in the function and below the conditional statement, determine if the remainingGuesses is a value of 0. 
// If they have no guesses remaining, update the message to say the game is over and what the word is. If they have 1 guess, update the span inside 
// the paragraph where the remaining guesses will display to tell the player they have one guess remaining. If they have more than one guess, update 
// the same span element to tell them the number of guesses remaining. In the else clause of your makeGuess function, before the call to the function 
// that will update the word in progress, call your new function to update the remaining guesses and pass it the letter that the player guessed as an argument.
const updateGuessesRemaining = function (guess) {
	const upperWord = word.toUpperCase();
	if (!upperWord.includes(guess)) {
		message.innerText = `Sorry, the word has no ${guess}.`;
		remainingGuesses -= 1;
	} else {
		message.innerText = `Good guess, The word has the letter ${guess}.`;
	}

	if (remainingGuesses === 0) {
		message.innerHTML = `Game Over. The word is <span class="highlight">${word}</span>.`;
		startOver();
	} else if (remainingGuesses === 1) {
		remainingGuessesSpan.innerText = `${remainingGuesses} guess`;
	} else {
		remainingGuessesSpan.innerText = `${remainingGuesses} guesses`;
	}
};

const checkIfWin = function () {
	if (word.toUpperCase() === wordInProgress.innerText) {
		message.classList.add("win");
		message.innerHTML = `<p class="highlight">You guessed the correct word! Congrats!</p>`;

		startOver();
	}
};

// Near the top of your file, under the word, guessedLetters, and remainingGuesses global variables, add an async function called getWord() to fetch data from a file at this
// address: “https://gist.githubusercontent.com/skillcrush-curriculum/7061f1d4d3d5bfe47efbfbcfe42bf57e/raw/5ffc447694486e7dea686f34a6c085ae371b43fe/words.txt”.
// You know how to grab a random element from an array, now you’ll grab a random word. To select a random word, you’ll need first to transform the data you fetched into an array.
// Each word is separated by a newline (line break), so this is the delimiter you’ll use to create the array: const wordArray = words.split("\n");. Log out your wordArray to see
// the data. To grab a random word from the file, create a variable to pull a random index from the wordArray. Hint: You wrote similar code when you pulled a random image in a
// previous challenge. Still in the function, pull out a random word from the array and remove any extra whitespace around the word using the trim() method. Reassign the value of
// the existing word global variable to this new random word. This means you should also now declare the global word variable with let instead of const.
// Call the placeholder function you created previously at the bottom of the function. Pass it in the variable holding your random (and freshly trimmed) word!
// Call the New Function & Test the Game

// Take placeholder(word) from your code’s global space and place it at the bottom of getWord(). In the location the call to placeholder(word) used to be, call getWord() instead.
//
//
//
//
//
//
// At the bottom of the script.js file, create a function called startOver to hide: the Guess button.the paragraph where the remaining guesses will display.
// the unordered list where the guessed letters appear. 
// Use the startOver function to show the button to play again. Call the startOver function when the game is over whether the player wins or loses. Test the game to be 
// sure the Guess button, the paragraph with remaining guesses, and the guessed letters disappear when the player wins or loses. Also, check that the Play Again button appears 
// so that players give the game another try. The Play Again button won’t do anything quite yet, but you’ll get to that next!
const startOver = function () {
	guessLetterButton.classList.add("hide");
	playAgainButton.classList.remove("hide");
	remainingGuessesElement.classList.add("hide");
	guessedLettersElement.classList.add("hide");
};
// Add a click event listener for the Play Again button. Remove the class of “win” applied to the message element. Empty the message text and the unordered list where the guessed 
// letters appear. Set the remaining guess back to 8 or whichever number of guesses you decided on.  Set your guessedLetter global variable back to an empty array. Populate the 
// text of the span inside the paragraph where the remaining guesses display with the new amount of guesses. Show the Guess button, the paragraph with remaining guesses, and the 
// guessed letters once more. Hide the Play Again button. Call the getWord() async function that pulls the new word so the player can play again!
playAgainButton.addEventListener("click", function () {
	message.classList.remove("win");
	guessedLetters = [];
	remainingGuesses = 8;
	remainingGuessesSpan.innerText = `${remainingGuesses} guesses`;
	guessedLettersElement.innerHTML = "";
	message.innerText = "";

	getWord();


	guessLetterButton.classList.remove("hide");
	playAgainButton.classList.add("hide");
	remainingGuessesElement.classList.remove("hide");
	guessedLettersElement.classList.remove("hide");
});