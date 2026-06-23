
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

function roundANumber() {
  Clear_Result();

  let num = document.getElementById("Input_text").value;
  if (num.trim() === "") {
    showToast("Please enter your number first", "red");
    return;
  }

  let roundthenumber = Math.round(num);

  let html = "<h1 class='text-primarytheme mb-0'>" + roundthenumber + "</h1>";
  showOuput(html);
}

function ceil_Number() {
  Clear_Result();

  let num = document.getElementById("Input_text").value;
 if (!num) {
    showToast("Please enter your number first", "red");
    return;
  }

  let ceilthenumber = Math.ceil(num);

  let html = "<h1 class='text-primarytheme mb-0'>" + ceilthenumber + "</h1>";
  showOuput(html);
}

function floor_Number() {
  Clear_Result()

  let num = document.getElementById("Input_text").value;
   if (!num) {
    showToast("Please enter your number first", "red");
    return;
  }

  let floorthenumber = Math.floor(num);

  let html = "<h1 class='text-primarytheme mb-0'>" + floorthenumber + "</h1>";
  showOuput(html);
}

function Generate_random_Number() {
  Clear_Result();

  let generatethenumber = Math.random(); //length=16 to 18
  console.log(generatethenumber);

  let html =
    "<h1 class='text-primarytheme mb-0'>" + generatethenumber + "</h1>";
  showOuput(html);
}

function dice_number() {
  document.getElementById("output").innerHTML = "";

  let generatethenumber = Math.random();

  generatethenumber = (generatethenumber) * 6 + 1;

  let dice_floor = Math.floor(generatethenumber);

  let html =
    "<h1 class='text-primarytheme mb-0'>" +
    dice_floor +
    "</h1><span>Generating a random number from 1 to 6</span>";
  showOuput(html);
}

function random_string() {
  Clear_Result();

  let randomString = "";
  let possibleString =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdfeghijklmnopqrstuvwxyz0123456789'~!@#$%^&*-_=+/?.,";  //total 80 characters
  let len = +prompt("enter minimum password length");
    if (!len) {
    showToast("Please enter minimum password length first", "red");
    return;
  }
  for (let i = 0; i < len; i++) {
    let randomnumber = Math.random();

    randomString += possibleString.charAt(Math.floor(randomnumber * possibleString.length));
  }

  let html =
    "<h1 class='text-primarytheme mb-0'>" +
    randomString +
    "</h1><span>Generating a strong password of Length: </span>"+ "<span class='text-danger fw-bold'>" + len + "</span>";
  showOuput(html);
}

function converting_string() {
  Clear_Result();

  let num = document.getElementById("Input_text").value;
    if (!num) {
    showToast("Please enter a value first", "red");
    return;
  }
  console.log(num);
  console.log("type before conversion:" ,typeof (num));

  num = Number(num);
  console.log(num);
  console.log("type after conversion:" ,typeof (num));
  formattednum = num.toFixed(2);   //round-off upto 2numbers after decimal
  console.log('formattednum :>> ', formattednum); 

  let html = "<h1 class='text-primarytheme mb-0'>" + num + "</h1><span>converted to number</span>";
  showOuput(html);
}

function controlling_length() {
 Clear_Result();

  let num = document.getElementById("Input_text").value;
   if (!num) {
    showToast("Please enter a value first", "red");
    return;
  }
  console.log(num);
  console.log("type before conversion:" ,typeof (num));

  num = Number(num);
  console.log(num);
  console.log("type after conversion:" ,typeof (num));
  let no_of_decimal_range = +prompt("please enter a range");
    if (!no_of_decimal_range) {
    showToast("Please enter valid value first", "red");
    return;
  }
  num = num.toFixed(no_of_decimal_range);

  let html =
    "<h1 class='text-primarytheme mb-0'>" +
    num +
    "</h1><span>Your Number is Rounded-off upto </span>" + no_of_decimal_range + " Places";
  showOuput(html);
}

function Calculate_GST() {
  Clear_Result();

  let cost = document.getElementById("Input_text").value;
  if (!cost) {
    showToast("Please enter a value first", "red");
    return;
  }
  console.log(cost);
  console.log(typeof (cost));
  cost = Number(cost);
  let tax_rate = +prompt("Enter tax rate");
    if (!tax_rate) {
    showToast("Please enter a value first", "red");
    return;
  }
  let GST = cost * (tax_rate / 100);
  let total_amount = cost + GST;

  total_amount = Math.round(total_amount);

  let html =
    "<h6 class='text-primarytheme mb-1'><span> Your Bill =</span>" +
    cost +
    "</h6>" +
    "<h6 class='text-primarytheme mb-1'><span> GST =</span>" +
    "<span class='text-danger'>" + GST + "</span>" + 
    "</h6>" +
    "<h6 class='text-primarytheme mb-0'><span>Your total Bill including Tax =</span>" +
    "<span class='text-success'>" + total_amount + "</span>" +
    "</h6>";
  showOuput(html);
}
