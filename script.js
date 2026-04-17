// Global variables
let salary = 0;
let expenses = [];
let currency = 'INR';
const currencyRates = {
  INR: 1,
  USD: 0.012, // Approximate rates, in real app use API
  EUR: 0.011
};

// DOM elements
const salaryInput = document.getElementById('salaryInput');
const expenseNameInput = document.getElementById('expenseName');
const expenseAmountInput = document.getElementById('expenseAmount');
const addExpenseBtn = document.getElementById('addExpenseBtn');
const setSalaryBtn = document.getElementById('setSalaryBtn');
const currencySelect = document.getElementById('currencySelect');
const salaryDisplay = document.getElementById('salaryDisplay');
const expensesDisplay = document.getElementById('expensesDisplay');
const balanceDisplay = document.getElementById('balanceDisplay');
const expenseList = document.getElementById('expenseList');
const warningBox = document.getElementById('warningBox');

// Chart variables
let expenseChart;

// Load data from localStorage on page load
function loadData() {
  const savedSalary = localStorage.getItem('salary');
  const savedExpenses = localStorage.getItem('expenses');
  const savedCurrency = localStorage.getItem('currency');

  if (savedSalary) {
    salary = parseFloat(savedSalary);
  }
  if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);
  }
  if (savedCurrency) {
    currency = savedCurrency;
    currencySelect.value = currency;
  }
}

// Save data to localStorage
function saveData() {
  localStorage.setItem('salary', salary.toString());
  localStorage.setItem('expenses', JSON.stringify(expenses));
  localStorage.setItem('currency', currency);
}

// Format currency
function formatCurrency(amount) {
  const symbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : '€';
  return `${symbol}${amount.toFixed(2)}`;
}

// Update all displays
function updateDisplay() {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const balance = salary - totalExpenses;

  // Convert to selected currency
  const rate = currencyRates[currency];
  const displaySalary = salary * rate;
  const displayExpenses = totalExpenses * rate;
  const displayBalance = balance * rate;

  salaryDisplay.textContent = formatCurrency(displaySalary);
  expensesDisplay.textContent = formatCurrency(displayExpenses);
  balanceDisplay.textContent = formatCurrency(displayBalance);

  // Update balance color
  balanceDisplay.classList.remove('danger');
  if (balance < 0) {
    balanceDisplay.classList.add('danger');
  }

  // Show warning if balance < 10% of salary
  if (salary > 0 && balance / salary < 0.1) {
    warningBox.style.display = 'block';
  } else {
    warningBox.style.display = 'none';
  }

  // Update expense list
  expenseList.innerHTML = '';
  expenses.forEach((expense, index) => {
    const expenseItem = document.createElement('div');
    expenseItem.className = 'expense-item';

    const expenseLeft = document.createElement('div');
    expenseLeft.className = 'expense-left';

    const expenseName = document.createElement('div');
    expenseName.className = 'expense-name';
    expenseName.textContent = expense.name;

    const expenseAmount = document.createElement('div');
    expenseAmount.className = 'expense-amount';
    expenseAmount.textContent = formatCurrency(expense.amount * rate);

    expenseLeft.appendChild(expenseName);
    expenseLeft.appendChild(expenseAmount);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '🗑️';
    deleteBtn.onclick = () => deleteExpense(index);

    expenseItem.appendChild(expenseLeft);
    expenseItem.appendChild(deleteBtn);

    expenseList.appendChild(expenseItem);
  });

  // Update chart
  updateChart(displayBalance, displayExpenses);
}

// Update pie chart
function updateChart(balance, totalExpenses) {
  const ctx = document.getElementById('expenseChart').getContext('2d');

  if (expenseChart) {
    expenseChart.destroy();
  }

  expenseChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Remaining Balance', 'Total Expenses'],
      datasets: [{
        data: [balance > 0 ? balance : 0, totalExpenses],
        backgroundColor: ['#00d4ff', '#ff6b6b'],
        borderColor: ['#00b4e0', '#ff4757'],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: '#e0e0e0'
          }
        }
      }
    }
  });
}

// Set salary
function setSalary() {
  const newSalary = parseFloat(salaryInput.value);
  if (newSalary >= 0) {
    salary = newSalary / currencyRates[currency]; // Store in base INR
    salaryInput.value = '';
    saveData();
    updateDisplay();
  }
}

// Add expense
function addExpense() {
  const name = expenseNameInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);

  if (name === '' || isNaN(amount) || amount <= 0) {
    alert('Please enter a valid expense name and positive amount.');
    return;
  }

  expenses.push({
    name: name,
    amount: amount / currencyRates[currency] // Store in base INR
  });

  expenseNameInput.value = '';
  expenseAmountInput.value = '';

  saveData();
  updateDisplay();
}

// Delete expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  saveData();
  updateDisplay();
}

// Currency change
function changeCurrency() {
  currency = currencySelect.value;
  saveData();
  updateDisplay();
}

// Event listeners
setSalaryBtn.addEventListener('click', setSalary);
addExpenseBtn.addEventListener('click', addExpense);
currencySelect.addEventListener('change', changeCurrency);

// Allow Enter key for inputs
salaryInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') setSalary();
});

expenseAmountInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addExpense();
});

// Initialize
loadData();
updateDisplay();