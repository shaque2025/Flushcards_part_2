# Web Development Project 3 - *Flashcards_Part_2*

Submitted by: **Syeda Haque**

# 🌿 The Ultimate Plant Parent: Flashcards Part 2

How good of a plant parent are you? Test your botanical knowledge with this interactive flashcard application! This project is an evolution of Part 1, adding game-like logic, user input validation, and deck management features.

## 🚀 Features

* **Sequential Navigation**: Move through the deck of 10+ cards in order using back and forward arrows.
* **Interactive Guessing**: Type your answer into the guess box to check your knowledge before flipping the card.
* **Visual Feedback**: The input field highlights **green** for correct answers and **red** for incorrect ones.
* **Streak Tracking**: Keeps track of your **Current Streak** and your **Longest Streak** during a single session.
* **Shuffle Deck**: Randomize the order of the cards at any time with the click of a button.
* **Mastery System**: Mark cards as "Mastered" to remove them from the current deck and focus on the ones you still need to learn.

## 🛠️ Technologies Used

* **React**: For UI and state management.
* **Vite**: For a fast development environment.
* **CSS3**: For custom styling, layout uplifting, and responsive card designs.

## 📖 How to Use

1. **Click** the card to see the question or answer.
2. **Type** your guess in the box and hit "Submit Guess" to see if you are right.
3. Use the **Arrows** to navigate.
4. If you know a card perfectly, click **Mark as Mastered** to remove it from the rotation!

Time spent: **4** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The user can enter their guess into an input box *before* seeing the flipside of the card**
  - Application features a clearly labeled input box with a submit button where users can type in a guess
  - Clicking on the submit button with an **incorrect** answer shows visual feedback that it is wrong 
  -  Clicking on the submit button with a **correct** answer shows visual feedback that it is correct
- [x] **The user can navigate through an ordered list of cardss**
  - A forward/next button displayed on the card navigates to the next card in a set sequence when clicked
  - A previous/back button displayed on the card returns to the previous card in the set sequence when clicked
  - Both the next and back buttons should have some visual indication that the user is at the beginning or end of the list (for example, graying out and no longer being available to click), not allowing for wrap-around navigation

The following **optional** features are implemented:


- [x] Users can use a shuffle button to randomize the order of the cards
  - Cards should remain in the same sequence (**NOT** randomized) unless the shuffle button is clicked 
  - Cards should change to a random sequence once the shuffle button is clicked
- [x] A user’s answer may be counted as correct even when it is slightly different from the target answer
  - Answers are considered correct even if they only partially match the answer on the card 
  - Examples: ignoring uppercase/lowercase discrepancies, ignoring punctuation discrepancies, matching only for a particular part of the answer rather than the whole answer
- [x] A counter displays the user’s current and longest streak of correct responses
  - The current counter increments when a user guesses an answer correctly
  - The current counter resets to 0 when a user guesses an answer incorrectly
  - A separate counter tracks the longest streak, updating if the value of the current streak counter exceeds the value of the longest streak counter 
- [x] A user can mark a card that they have mastered and have it removed from the pool of displayed cards
  - The user can mark a card to indicate that it has been mastered
  - Mastered cards are removed from the pool of displayed cards and added to a list of mastered cards


The following **additional** features are implemented:

* [x] List anything else that you added to improve the site's functionality!

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='walkthrough.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />


GIF created with LICEcap

## 🧠 Challenges Encountered

While developing **The Ultimate Plant Parent Part 2**, I encountered several technical challenges that required creative problem-solving:

* **State Synchronization**: Managing multiple states—`isFlipped`, `userGuess`, and `feedback`—simultaneously was tricky. I had to ensure that when a user navigated to a new card, all previous inputs and flip states were reset to provide a clean user experience.

* **Layout Stability with Dynamic Images**: High-resolution images initially caused the flashcards to expand or distort unpredictably. I resolved this by implementing strict CSS constraints using `max-height` and `object-fit: contain` to keep the UI consistent regardless of the image size.

* **Impure Functions in Render**: Implementing the **Shuffle** feature initially triggered React errors because `Math.random()` is considered an impure function. I fixed this by moving the randomization logic into a functional state update, ensuring the shuffle only happens during an event and not during the component render phase.

* **Git Migration**: Transitioning from Part 1 to Part 2 required disconnecting the local folder from the previous GitHub repository. I had to manually clear the `.git` configuration and re-initialize a fresh repository to ensure the new features were tracked correctly as a separate project.

* **Vertical Alignment**: Using `100vh` layouts often pushed content too far down on different screen sizes. I adjusted the flexbox properties to `flex-start` and tuned the margins to "uplift" the content, ensuring the app remains usable and visually balanced on most browsers.

## License

    Copyright [yyyy] [name of copyright owner]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
