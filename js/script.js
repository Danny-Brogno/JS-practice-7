const calcTip = bill => bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
let bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
let tips = [];
let totals = [];

function calculateTipsAndTotals() {
  let elem = 0;
  for (let i = 0; i < bills.length; i++) {
    let currentBill = bills[i]; // -> returns single element of EXISTING arrray (22, 295, 176, 440, 37, 105, 10, 1100, 86, 52)
    elem = calcTip(currentBill); // -> holds the calculated tip ->  4.4, 44.25, 26.4, 88. 7.4, 15.75, 2, 220, 12.9, 7.8
    tips.push(elem); // -> PUSHES the tips into the tip[] array
    let addTipToBill = currentBill + elem; // -> Create a new variable addTipToBill that puts the 2 elements together: "26.40", "339.25", "202.40", "528.00", "44.40", "120.75", "12.00", "1320.00", "98.90", "59.80"
    let billsAndTIps = addTipToBill.toFixed(2); // -> Create a viariable that gets just the first 2 decimals of the result 
    totals.push(parseFloat(billsAndTIps)); // -> PUSHES the new total into the total[] array. parseFloat() transforms the string into number (in billsAndTIps is still a string)
    console.log(`Processing Bill £ ${currentBill}: Tip is £ ${elem.toFixed(2)}, Total is £ ${addTipToBill.toFixed(2)}`);
  }
  console.log(bills, tips, totals);
}

function calcAverage(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    let sum = arr[i];
    let average = sum / arr.length;
    console.log(`The average of ${sum} is ${average}`);
  }
  console.log("--------------------------------------------------------------");
}

// ----------------------------

/* INIT */
function init () {
  calculateTipsAndTotals();
  calcAverage(bills);
  calcAverage(tips);
  calcAverage(totals);
};

$(document).ready(init);