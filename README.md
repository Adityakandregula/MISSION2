# Cash-Flow Salary & Expense Tracker

A simple and interactive web application to manage salary, track expenses, and visualize financial data using Vanilla JavaScript.

## Project Overview
This project was built as part of the Week 2 mission focused on JavaScript logic, DOM manipulation, event listeners, and data persistence. The application allows users to enter their total salary, add expenses, view the remaining balance in real time, and visualize financial data through a pie chart.

## Objective
The main goal of this project is to create a functional finance dashboard where the user can:
- Enter total salary
- Add expense name and expense amount
- View the updated expense list
- See the remaining balance instantly
- Save data even after page refresh using localStorage

## Features

### Level 1 Features
- Input field for total salary
- Input field for expense name
- Input field for expense amount
- Display salary on screen
- Add expense to expense list
- Automatically calculate total expenses and remaining balance
- Prevent empty or invalid expense entries

### Level 2 Features
- Save salary and expenses in localStorage
- Reload saved data when the page opens
- Delete expense using trash button
- Update balance immediately after deleting expense
- Display a pie chart using Chart.js for remaining balance vs total expenses

## Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla)
- Chart.js
- Browser localStorage

## Project Structure
```text
Cash-Flow/
├── index.html
├── style.css
└── script.js
```

## How It Works
1. The user enters a salary and clicks the set salary button.
2. The salary is displayed in the summary section.
3. The user adds an expense name and amount.
4. The expense is added to the expense list.
5. The application calculates total expenses and remaining balance.
6. The pie chart updates automatically.
7. All data is saved in localStorage so it remains after refresh.

## Validation
The application checks user input before adding expenses. It prevents:
- Empty expense name
- Empty amount
- Negative or zero amount

## Data Persistence
This project uses localStorage to save:
- Salary
- Expense list
- Selected currency

When the page is refreshed, the application loads the stored data automatically.

## Visualization
A pie chart is created using Chart.js to show:
- Remaining Balance
- Total Expenses

This makes the project more interactive and easy to understand.

## Extra Implemented Feature
In addition to the mission requirements, this project also includes a currency selector with INR, USD, and EUR display conversion.

## Learning Outcome
This project helped in understanding:
- DOM manipulation
- Event listeners
- Form handling
- Dynamic UI updates
- localStorage
- JavaScript array operations
- Real-time calculations
- Data visualization using Chart.js

## Conclusion
Cash-Flow is a practical salary and expense tracking dashboard that demonstrates the core JavaScript concepts required to build interactive applications. It is simple, user-friendly, and fulfills both the beginner and intermediate mission requirements.
