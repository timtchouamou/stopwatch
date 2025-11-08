// Small stopwatch/timer app built in JavaScript that updates every animation frame.


// 1- Selection of HTML elements
// NB: The . means they are class selectors in CSS.
const timerMilliseconds = document.querySelector(' .timer__milliseconds')
const timerSeconds = document.querySelector(' .timer__seconds')
const timerMinutes = document.querySelector(' .timer__minutes')

// 2- Declaration of timer variables : This starts the timer loop.
let cancelId; // stores the ID returned by requestAnimationFrame, used later to stop the animation.
let startTime; // records the time when the timer starts.
let savedTime = 0; // keeps track of total elapsed time before the timer was stopped, so that when you resume, time continues correctly.


// 3-Starting the timer
function startTimer() {
    startTime = Date.now() // returns the current time in milliseconds since Jan 1, 1970.
   cancelId = requestAnimationFrame(updateTimer) // repeatedly calls updateTimer() about 60 times per second, syncing updates with the browser’s refresh rate.
}

//4- Stopping the timer
function stopTimer() {
    savedTime = savedTime + Date.now() - startTime // It adds the time since startTime to savedTime, so you can resume later.
    
    cancelAnimationFrame(cancelId) // It cancels further animation updates using cancelAnimationFrame(cancelId).
}


//5-Resetting the timer
function resetTimer() {
    timerMilliseconds.innerHTML = "000" // The displayed values are reset to zero.
    timerSeconds.innerHTML = "00" // The displayed values are reset to zero.
    timerMinutes.innerHTML ="0" // The displayed values are reset to zero.
savedTime = 0; //is cleared.
startTime = Date.now(); // is set again (ready for the next start).
}



// 6-Updating the timer (called every frame)

function updateTimer() {

    // Calculates how much time has passed since the timer started,
    //  including any previously saved time.

    // let millisElapsed = (Date.now() - startTime)
    let millisElapsed = savedTime + Date.now() - startTime
    let secondsElapsed = millisElapsed / 1000;
    let minutesElapsed = secondsElapsed / 60

      // Then formats each value:
     // ..................................
    let minutesText = Math.floor(minutesElapsed) //removes decimals.
    if (minutesText.toString.length === 1) {
        minutesText = '0' + minutesText
    }

    let secondsText = Math.floor(secondsElapsed % 60) // //removes decimals.
     if (secondsText.toString.length === 1) {
        secondsText = '0' + secondsText
    }

    let millisText = millisElapsed % 1000
    if (millisText.toString().length < 3) {
        millisText = millisText.toString().padStart(3, '0') // padStart(3, '0') ensures milliseconds always show 3 digits (e.g., 007, 123).
    }
    //...........................................
   

   // Finally, update the display:
    timerMilliseconds.innerHTML = millisText
    timerSeconds.innerHTML = secondsText
    timerMinutes.innerHTML = minutesText
    cancelId = requestAnimationFrame(updateTimer)
}

// Data.now() is the time in milliseconds from 1970, and we 
// use it to track time in programming