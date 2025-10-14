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

# Testing

## Manual Testing

- Test all main features in the browser:
- Add, edit, and delete income and expenses.
- Check if totals update correctly after each action.
- Verify that data persists after page refresh (if using local storage).
- Test responsiveness on desktop and mobile.

# Deploy to Netlify

## Run a production build:

- npm run build
- Log in to Netlify
- Drag and drop the build folder into the Netlify dashboard.
- Your site will be live instantly, and you’ll get a custom URL.

# Maintenance Stage

The maintenance stage ensures the Smart Budget App stays reliable, secure, and up to date after deployment.

## Regular Updates

- Update dependencies and React packages to the latest stable versions.
- Review and fix any security vulnerabilities.
- Improve performance and code efficiency where needed.

## Bug Fixes

- Monitor user feedback and GitHub issues for reported bugs.
- Reproduce, debug, and resolve issues promptly.
- Test all fixes before pushing updates.

## Feature Enhancements

- Add new features based on user suggestions.
- Improve the user interface and user experience (UI/UX).
- Enhance data visualization or reporting features over time.
