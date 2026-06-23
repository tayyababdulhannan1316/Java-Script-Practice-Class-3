

let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

let CurrentDate = new Date();
document.getElementById("originalTextBox").innerHTML = CurrentDate;



function showToast(message, color = "green") {
  Toastify({
    text: message,
    duration: 3000,
    gravity: "top",
    position: "right",
    stopOnFocus: true,
    close: true,
    style: {
      background: color,
    },
  }).showToast();
}

function Clear_Result() {
  document.getElementById("output").innerHTML = "";
}


function Clear_input_field() {
  document.getElementById("Input_text").value = "";
}
const showOuput = (html) => {
  document.getElementById("output").innerHTML = html;
};

function tellTime() {
  let now = new Date();
  let theHours = now.getHours();
  let theMins = now.getMinutes();
  let theSec = now.getSeconds();

  document.getElementById("output").innerHTML +=
    "<p>You clicked the button @" +
    theHours +
    ":" +
    theMins +
    ":" +
    theSec +
    "</p>";
}
function tellTime1() {
  // let now = new Date();
  // let theHours = now.getHours();
  // let theMins = now.getMinutes();
  // let theSec= now.getSeconds();

  // document.getElementById("output").innerHTML += '<p>You clicked the button @' +theHours +":"+ theMins + ":"+ theSec +'</p>';
  tellTime();
}
function tellTime2() {
  // let now = new Date();
  // let theHours = now.getHours();
  // let theMins = now.getMinutes();
  // let theSec= now.getSeconds();

  // document.getElementById("output").innerHTML += '<p>You clicked the button @' +theHours +":"+ theMins + ":"+ theSec +'</p>';
  tellTime();
}
function tellTime3() {
  // let now = new Date();
  // let theHours = now.getHours();
  // let theMins = now.getMinutes();
  // let theSec= now.getSeconds();
  // document.getElementById("output").innerHTML += '<p>You clicked the button @' +theHours +":"+ theMins + ":"+ theSec +'</p>';
  tellTime();
}

function getDayName() {
  Clear_Result();

  let rightNow = new Date();

  let theday = rightNow.getDay();

  let TodayName = days[theday];

  let html = "<h5 class='text-primarytheme mb-0'>" + TodayName + "</h5>";
  showOuput(html);

  tellTime();
}

function calculatedaysPassed() {
  Clear_Result();

  let dob = document.getElementById("Input_text").value;
  if (!dob) {
    showToast("Please enter your dob first", "red");
    return;
  }

  let today = new Date();
  let bornDate = new Date(dob); //will create your dob date object
  console.log("bornDate :>> ", bornDate);

  let diff = today.getTime() - bornDate.getTime();

  let daysPassed = diff / (1000 * 60 * 60 * 24);
  // let yearPassed= diff/(1000*60*60*24*365);

  daysPassed = Math.floor(daysPassed);
  let html = "<p>" + daysPassed + " days passed since you born</p>";
  showOuput(html);
  tellTime();
}

function nextBirthday() {
  Clear_Result();

  let dob = document.getElementById("Input_text").value;
  if (!dob) {
    showToast("Please enter your dob first", "red");
    return;
  }

  let today = new Date();
  let nextBirthdayDate = new Date(dob);

  let diff = nextBirthdayDate.getTime() - today.getTime();

  let daysremainning = diff / (1000 * 60 * 60 * 24);
  // let yearPassed= diff/(1000*60*60*24*365);

  daysremainning = Math.floor(daysremainning);
  let html = "<p>Your next birtday in " + daysremainning + "days </p>";
  showOuput(html);
  tellTime();
}

function greetUserButton() {
  let userName = prompt("Enter your name");
  if (userName.trim() === "") {
    showToast("Please enter your name first", "red");
    return;
  }

  greetUser(userName); //call greetUser() function
}

function greetUser(userName) {
  Clear_Result();

  let now = new Date();
  let hours = now.getHours();
  let greet = "";

  if (hours >= "04" && hours < "12:00") {
    greet = "Morning!";
  } else if (hours >= "12" && hours < "16") {
    greet = "Afternoon!";
  } else if (hours >= "16" && hours < "20") {
    greet = "Evening!";
  } else {
    greet = "Night!";
  }

  showOuput("Good " + greet + " " + userName);
}

function calculate_tax_btn() {
  Clear_Result();

  let cost = +prompt("enter price");
  let tax_rate = +prompt("enter tax rate");
  if (!cost || !tax_rate) {
    showToast("Please enter your cost and taxt_rate first", "red");
    return;
  }
  let tax = Calculate_Tax(cost, tax_rate);
  let html = "Your GST:" + tax;
  showOuput(html);
}
function Calculate_Tax(cost, tax_rate) {
  let tax = cost * (tax_rate / 100);
  return tax;
}

function Calculate_total_btn() {
  Clear_Result();

  let cost = +prompt("enter price");
  if (!cost) {
    showToast("Please enter your cost first", "red");
    return;
  }
  let total = Calculate_Total(cost);
  let html = "Your Total Bill: " + Math.round(total);

  showOuput(html);
}
function Calculate_Total(price) {
  if (price < 1000) {
    let tax_rate = 9;
  } else {
    tax_rate = 18;
  }
  let tax = Calculate_Tax(price, tax_rate);
  let total = tax + price;
  return total;
}
