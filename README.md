# M00957658 — After School Lessons (Vue Frontend)

**Module:** CST3144 Full Stack Development  
**Academic Year:** 2026–27  
**Student ID:** M00957658

## Project Overview

After School Lessons is a Vue 3 and TypeScript web application that allows parents and students to browse, search, select and purchase after-school lessons.

The frontend communicates with an Express.js REST API connected to MongoDB Atlas. Lesson and teacher information is retrieved dynamically from the backend.

## Project Links

| Resource | URL |
|---|---|
| Frontend GitHub Repository | https://github.com/TeNMaC/after-school-VUE |
| Live Frontend Website | https://tenmac.github.io/after-school-VUE/ |
| Backend GitHub Repository | https://github.com/TeNMaC/after-school-express |
| Live Backend API | https://m00957658-after-school-express.onrender.com/lessons |

## Technologies Used

- Vue 3 with Composition API
- TypeScript
- Vite
- HTML and CSS
- JavaScript Fetch API and Promises
- GitHub Actions
- GitHub Pages
- Node.js and Express.js REST API
- MongoDB Atlas

## Application Features

### Lesson Catalogue

- Displays ten after-school lessons.
- Shows subject, location, price, remaining spaces and images.
- Retrieves lesson information from the backend.
- Prevents adding lessons when no spaces remain.

### Sorting and Searching

- Sorts lessons by subject, location, price and available spaces.
- Supports ascending and descending sorting.
- Searches lessons through the backend REST API.
- Allows filtering lessons by teacher.

### Shopping Cart

- Adds lessons to the shopping cart.
- Updates the displayed availability when lessons are selected.
- Supports removing lessons and emptying the cart.
- Calculates item subtotals and the total price.
- Restores displayed spaces when items are removed.

### Checkout

- Collects customer name and phone number.
- 
- Validates customer names using letters and spaces.
- Validates phone numbers using digits only.
- Submits customer orders using POST /orders.
- Updates lesson availability using PUT /lessons/:id.
- Displays order confirmation messages.

## Running Locally

Install dependencies:

npm ci

Start the development server:

npm run dev

Build the production application:

npm run build

## Deployment

The frontend is hosted on GitHub Pages:
https://tenmac.github.io/after-school-VUE/

The backend REST API is hosted on Render:
https://m00957658-after-school-express.onrender.com

## Coursework Information

Module: CST3144 Full Stack Development
Student ID: M00957658
Academic Year: 2026–27
