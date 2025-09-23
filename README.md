# Smart Budget App

# Feasibility Study

## Project: Budget Tracker Web App

### 1. Technical Feasibility
- Built using React.js and Bootstrap.
- Uses local storage for data.
- No complex server requirements.

### 2. Economic Feasibility
- Open-source libraries reduce cost.
- No paid software required.

### 3. Operational Feasibility
- Users can easily track expenses.
- Simple UI and forms.


# Requirements

## Functional Requirements

1. Users can input income sources and amounts.
2. Users can record expense name, category, and amount.
3. Show total income, total expenses, and remaining balance.
4. Expenses can be grouped by categories (e.g., Food, Transport, Entertainment).
5. Users can remove or update income and expense entries.
6. The app should work on desktop and mobile devices.

## Non-Functional Requirements

1. Clean and simple UI with clear labels.
2. Data should remain after page refresh (using local storage).
3. App should load quickly and respond instantly to user actions.


# System Design

## Architecture
- Frontend: React.js
- Styling: Bootstrap
- Storage: Browser local storage

## Components
1. **AddBudgetModal** - Form to add new budgets.
2. **AddExpenseModal** - Form to add expenses.
3. **BudgetCard** - Shows budget, expenses, and remaining amount.

## Data Flow
- User submits form → Context API updates state → Local storage updated → UI re-renders.

## UI Sketch

