let table = document.querySelector("table tbody");
let input = document.querySelector("input");
let balance = 0;
let history = [];

let showBalance = () => {
  let span = document.querySelector("span");
  span.innerText = balance;
};

let withdraw = () => {
  let amount = +input.value;

  if (amount <= balance) {
    let newTranscation = {
      beforBalance: balance,
      amount: amount,
      afterBalance: balance - amount,
      type: "withdraw",
    };
    history.push(newTranscation);
    balance = balance - amount;
    showBalance();
    showHistory();
  } else {
    alert("You are Poor");
  }
};
let deposit = () => {
  let amount = +input.value;
  let newTranscation = {
    beforBalance: balance,
    amount: amount,
    afterBalance: balance + amount,
    type: "deposit",
  };
  history.push(newTranscation);
  showHistory();
  balance += amount;
  showBalance();
  input.value = "";
};

let showHistory = () => {
  table.innerHTML = "";
  history.forEach((el, index) => {
    let row = `
    <tr>
    <th>${index + 1}</th>
    <th>${el.afterBalance}</th>
    <th>${el.amount}</th>
    <th>${el.type}</th>
    <th>${el.afterBalance}</th>
    </tr> 
    `;
    table.innerHTML += row;
  });
};
