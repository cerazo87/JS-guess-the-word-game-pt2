//-The unordered list where the player’s guessed letters will appear. -The button with the text “Guess!” in it.
//-The text input where the player will guess a letter. -The empty paragraph where the word in progress will appear.
//-The paragraph where the remaining guesses will display. -The span inside the paragraph where the remaining guesses will display.
//-The empty paragraph where messages will appear when the player guesses a letter. -The hidden button that will appear prompting the player to play again.
//-Create another global variable called word and give it the value of "magnolia". 
const guessedLetters = document.querySelector(".guessed-letters");
const guessLetterButton = document.querySelector(".guess");
const letterInput = document.querySelector("#input");
const wordInProgress = document.querySelector(".word-in-progress");
const remainingGuesses = document.querySelector(".remaining");
const message = document.querySelector(".message");
const playAgainButton = document.querySelector(".play-again-hide");
const word = "magnolia";
//Create and name a function to update the paragraph’s innerText for the “word-in-progress” element with circle symbols (●) to represent each 
//letter in the word. The function will loop over a string — currently “magnolia” — and push one placeholder for each letter in the word to 
//an array. The items in the array will be joined together and become the inner text for the word in progress.

// Function: update the .word-in-progress paragraph to show a ● placeholder for each letter
const placeholder = function(word) {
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
  const guess = letterInput.value;
  console.log(guess);
  letterInput.value = "";
});
