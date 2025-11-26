import * as Save from "./save.js";

export default function initControls() {

    // Variables
    const btns = document.querySelectorAll(".btn");
    let timer;
    let sec = 0;
    let min = 0;
    let hours = 0;


    // Fade In/Stop functions to the buttons

    const fadeInOutStart = (btn) => {

        // Hidde the start button
        btn.classList.add("disable");
        setTimeout(() => {
            btn.classList.remove("active");                    
        }, 300);

        btns.forEach((btn) => {

            // Show the others buttons
            if (!btn.classList.contains("start")) {

                setTimeout(() => {
                    btn.classList.remove("disable");
                    btn.classList.add("active");
                }, 500);
            }
        });
    }

    const fadeInOutStop = () => {

        btns.forEach((btn) => {

            if (btn.classList.contains("start")) {

                // Show the start button
                btn.classList.remove("disable");
                setTimeout(() => {
                    btn.classList.add("active");                    
                }, 500);

                // Hidde the others buttons
                btns.forEach((btn) => {
                    if (!btn.classList.contains("start")) {

                        btn.classList.add("disable");
                        setTimeout(() => {
                            btn.classList.remove("active");
                        }, 300);
                    }
                });
            }
        });
    }


    // Timers functions

    // Date and Time helper functions
    const getNowTime = () => {
        return new Date; 
    }    

    const buildTodayDate = () => {

        let now = getNowTime();
        let txt = `${now.getDate()} · ${now.getMonth() + 1} · ${now.getFullYear()}`;

        document.querySelector(".nowDate").innerText = txt;
    }


    // Increments the timer
    const initTime = () => {

        // Incrementation
        sec++;

        if (sec === 60) {
            min++;
            sec = 0;
        }

        if (min === 60) {
            hours++;
            min = 0;
        }
        

        // Just for a better visualization
        let txtSec = sec, txtMin = min, txtHR = hours;

        if (sec < 10) {
            txtSec = `0${sec}`;
        }

        if (min < 10) {
            txtMin = `0${min}`;
        }

        if (hours < 10) {
            txtHR = `0${hours}`;
        }
        

        // Show on the screen
        let txt = `${txtHR}:${txtMin}:${txtSec}`;
        document.querySelector(".time").innerText = txt;
    }

    // Inits the count
    const initCount = () => {
        timer = setInterval(initTime, 1000);
    }

    // Start clock
    const start = (btn) => {
        
        fadeInOutStart(btn);
        initCount();
        Save.saveInitTime(getNowTime());
    }

    // Pause and Resume clock
    const pause = (btn) => {

        let img = btn.querySelector("img");

        // Button as "Pause"
        if (btn.getAttribute("data-on") === "on") {
            
            clearInterval(timer);   // Pause counter

            // Change button to resume
            img.setAttribute("src", "assets/images/play.svg");
            img.setAttribute("title", "Retornar Contagem");
            btn.setAttribute("data-on", "off");
        }

        // Button as "Resume"
        else {

            initCount();            // Resume counter

            // Change button back to pause
            img.setAttribute("src", "assets/images/pause.svg");
            img.setAttribute("title", "Pausar Contagem");
            btn.setAttribute("data-on", "on");
        }
    }
    

    // Stop clock
    const stop = () => {
        
        Save.saveNewWork(getNowTime());

        // Reset display
        document.querySelector(".time").innerText = "00:00:00";
        fadeInOutStop();

        // Reset pause button
        const pause = document.querySelector(".pause");
        const img = pause.querySelector("img");

        img.setAttribute("src", "assets/images/pause.svg");
        img.setAttribute("title", "Pausar Contagem");
        pause.setAttribute("data-on", "on");

        // Reset time values
        clearInterval(timer);
        sec = 0;
        min = 0;
        hours = 0;                
    }


    // Initialization
    btns.forEach((btn) => {
        
        // Hover animation to all buttons
        btn.addEventListener("mouseover", () => {
            btn.querySelector("img").style.transform = "scale(1.0)";
        });

        btn.addEventListener("mouseleave", () => {
            btn.querySelector("img").style.transform = "scale(0.85)";
        });

        // Sets the click on each of the buttons
        btn.addEventListener("click", () => {

            if (btn.classList.contains("start")) { start(btn); }
            else if (btn.classList.contains("pause")) { pause(btn); }
            else { stop(); }
        });
    });

    // Today
    buildTodayDate();
}
