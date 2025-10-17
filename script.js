function Expense(desc, amount, category) {
  this.desc = desc;
  this.amount = amount;
  this.category = category;
}

var expenses = [];

function addExpense() {
  try {
    var descInput = document.getElementById("desc").value;
    var amountInput = document.getElementById("amount").value;
    var categoryInput = document.getElementById("category").value;

    if (descInput === "" || categoryInput === "" || isNaN(amountInput) || amountInput === "") {
      throw "Please fill all fields correctly!";
    }

    var expense = new Expense(descInput, parseFloat(amountInput), categoryInput);
    expenses.push(expense);

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";

    displayExpenses();
  } catch (error) {
    alert("Error: " + error);
  }
}

function displayExpenses() {
  var tbody = document.querySelector("#expenseTable tbody");
  tbody.innerHTML = "";
  var total = 0;
  var selectedCategory = document.getElementById("filterCategory").value;

  for (var i = 0; i < expenses.length; i++) {
    var exp = expenses[i];

    if (selectedCategory !== "All" && exp.category !== selectedCategory) {
      continue;
    }

    var row = document.createElement("tr");

    var descCell = document.createElement("td");
    descCell.textContent = exp.desc;

    var amountCell = document.createElement("td");
    amountCell.textContent = "Rs " + exp.amount.toFixed(2);

    var catCell = document.createElement("td");
    catCell.textContent = exp.category;

    var actionCell = document.createElement("td");
    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "action-btn";
    delBtn.onclick = (function(index) {
      return function() {
        deleteExpense(index);
      };
    })(i);
    actionCell.appendChild(delBtn);

    row.appendChild(descCell);
    row.appendChild(amountCell);
    row.appendChild(catCell);
    row.appendChild(actionCell);

    tbody.appendChild(row);

    total += exp.amount;
  }

  document.getElementById("totalExpenses").textContent = "Total Expenses: Rs. " + total.toFixed(2);
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  displayExpenses();
}

function filterExpenses() {
  displayExpenses();
}

function resetAll() {
  expenses = [];
  displayExpenses();
}
