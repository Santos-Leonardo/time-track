// Global variables

let initTime = {
    milli: null,
    sec: null,
    min: null,
    hours: null,
    dayWeek: null,
    dayMonth: null,
    month: null,
    year: null
};

let endTime = {
    milli: null,
    sec: null,
    min: null,
    hours: null,
    dayWeek: null,
    dayMonth: null,
    month: null,
    year: null
};

let desc = "";

let work = {
    date: null,
    initTime: null,
    endTime: null,
    workTime: null,
    desc: null
}

let workList = [];

const input = document.querySelector("#userTaskDesc"); 


// Open and close the description modal box and save the work
export function saveNewWork(timeEnd) {

    const descBox = document.querySelector(".descriptionBox");
    const darkFocus = document.querySelector(".darkFocus");
    const save = document.querySelector(".save");
    const close = descBox.querySelector(".close");
    const discardModal = document.querySelector(".discard");
    const discardBtn = document.querySelector(".discardBtn");
    const backToSavingBtn = document.querySelector("#backToSaving");

    // Open the modal box
    descBox.classList.add("active");
    darkFocus.classList.add("active");

    // Clese the modal box
    const closeModal = () => {

        save.removeEventListener("click", saveData);
        darkFocus.classList.remove("active");
        descBox.classList.remove("active");
    }

    // Gets the description of the work
    input.addEventListener("keyup", (e) => {
        desc = e.target.value;
        desc = desc.trim().toLowerCase();
    });
    
    // Calls the functions to save the work and close the modal box
    function saveData() {
        saveWork(timeEnd);
        closeModal();
        console.log(getTotalYearWork(2002));
    }

    function closeDiscardModal() {
        discardModal.classList.remove("active");
    }

    save.addEventListener("click", saveData);

    close.addEventListener("click", () => {
        discardModal.classList.add("active");
    }); 

    // Discards a work
    discardBtn.addEventListener("click", () => {
       
        closeDiscardModal();
        closeModal();
        cleanData();
    });  

    // Cancels the process of discading a work
    backToSavingBtn.addEventListener("click", closeDiscardModal);
}

// Saves the start time of a new work
export function saveInitTime(time) {

    initTime.milli = time.getTime();
    initTime.sec = time.getSeconds();
    initTime.min = time.getMinutes();
    initTime.hours = time.getHours();
    initTime.dayWeek = time.getDay() + 1;
    initTime.dayMonth = time.getDate();
    initTime.month = time.getMonth() + 1;
    initTime.year = time.getFullYear();
}

// Saves the finish time of a new work
const saveEndTime = (time) => {

    endTime.milli = time.getTime();
    endTime.sec = time.getSeconds();
    endTime.min = time.getMinutes();
    endTime.hours = time.getHours();
    endTime.dayWeek = time.getDay() + 1;
    endTime.dayMonth = time.getDate();
    endTime.month = time.getMonth() + 1;
    endTime.year = time.getFullYear();
}

// Calculates the difference in milliseconds between the start and finish time of a work and returns the time of the work in seconds
const ellapsedTime = (init, end) => {
    return Math.abs((end - init) / 1000); // "1000" to turn into seconds
}

// Turn the work time into hours and minutes
const getWorkTime = (time) => {

    let hour = Math.floor(time / 3600);             // Gets the hours
    let minutes = Math.floor((time % 3600) / 60);   // Gets the minutes

    if (minutes < 1) minutes = 1;

    return {hour, minutes};
}

// Resets all the data after each work save
const cleanData = () => {

    initTime = {
        milli: null,
        sec: null,
        min: null,
        hours: null,
        dayWeek: null,
        dayMonth: null,
        month: null,
        year: null
    };

    endTime = {
        milli: null,
        sec: null,
        min: null,
        hours: null,
        dayWeek: null,
        dayMonth: null,
        month: null,
        year: null
    };

    desc = "";

    work = {
        date: null,
        initTime: null,
        endTime: null,
        workTime: null,
        desc: null
    }

    input.value = "";
}

// Adds the new work to the work list after making the necessary calculations
const saveWork = (timerEnd) => {

    saveEndTime(timerEnd);
    let diff = ellapsedTime(endTime.milli, initTime.milli);
    let workTime = getWorkTime(diff);

    // Saves all the data in a new object
    work.date = `${initTime.dayMonth}-${initTime.month}-${initTime.year}`
    work.initTime = initTime;
    work.endTime = endTime;
    work.workTime = workTime;
    work.desc = desc;

    // Adds the work to the work list
    workList.push(work);
    cleanData();
}

// Returns the list of works in a given day
const getDayWorks = (day, month, year) => {

    let date = `${day}-${month}-${year}`;
    let dayWorks = workList.filter((work) => work.date === date);

    return dayWorks;
}

// Returns the list of works in a given month
const getMonthWorks = (month, year) => {

    let monthWorks = workList.filter((work) => ((work.initTime.month === month) && (work.initTime.year === year)));
    return monthWorks;
}

// Returns the list of works in a given month
const getYearWorks = (year) => {

    let monthWorks = workList.filter((work) => work.initTime.year === year);
    return monthWorks;
}

const calcTotalTime = (list) => {

    let hour = 0, min = 0;

    // Sum the time worked of all works
    list.forEach((work) => {

        hour += +work.workTime.hour;
        min += +work.workTime.minutes;
    });

    // Adjusts the time
    if (min >= 60) {
        
        let left = min % 60;
        let plus = Math.floor(min / 60);
        hour += plus;
        min = left;
    }

    return {hour, min};
}


// Returns the total amount of time worked in a given day
const getTotalDayWork = (day, month, year) => {

    let dayWorks = getDayWorks(day, month, year);
    return calcTotalTime(dayWorks);
}

const getTotalMonthWork = (month, year) => {

    let monthWorks = getMonthWorks(month, year);
    return calcTotalTime(monthWorks);    
}

const getTotalYearWork = (year) => {

    let yearWorks = getYearWorks(year);
    return calcTotalTime(yearWorks);
}

// TODO: calcular o total do dia (usar a mesma função para calcular mês e ano)

