# Phone Bill Calculator

A modern, responsive web application to calculate and manage telecommunication expenses instantly. Built with HTML, CSS, and vanilla JavaScript, it features a beautiful glassmorphism design and interactive user experience.

## Features

- **Customer Management**: Capture and store customer details (Name, Phone, Email) before generating bills.
- **Dynamic Bill Calculation**: Calculate bills based on three different criteria:
  - **By Calls**: Calculate based on the total number of calls.
  - **By STD Duration**: Calculate based on STD call duration in minutes.
  - **By ISD Duration**: Calculate based on ISD call duration in minutes.
  - *Note: A fixed monthly charge of ₹250.00 is added automatically to all bills.*
- **Receipt Generation**: View a detailed, customized receipt for the calculated bill.
- **Billing History**: 
  - Save bills to the browser's LocalStorage.
  - View all past billing records.
  - Search and download specific billing history as a text file for a particular user.
  - Clear billing history when needed.
- **Modern UI/UX**: Features a dynamic animated background and glassmorphic UI components.

## Pricing Details

- **Monthly Fixed Charge**: ₹250.00
- **Cost per Call**: ₹5.00
- **STD Rate**: ₹0.30/min
- **ISD Rate**: ₹2.30/min

## Technologies Used

- **HTML5**: Structure of the application.
- **CSS3 (Vanilla)**: Styling, layout (Flexbox/Grid), animations, and glassmorphism effects.
- **JavaScript (ES6+)**: DOM manipulation, event handling, bill calculation logic, and localStorage management for history tracking.

## How to Use

1. **Open the App**: Open the `index.html` file in any modern web browser.
2. **Enter Customer Details**: Fill in the required fields (Full Name, Phone Number, Email) and click "Save Details".
3. **Calculate Bill**: Scroll to the calculation section, choose the basis for calculation (Calls, STD, or ISD), enter the appropriate value, and click "Calculate".
4. **View Receipt**: Review the generated billing receipt. You can click "Save to History" to keep a record of it.
5. **Manage History**: Scroll down to view the billing history. Use the search bar to find specific records by name or phone number and click "Download Text File" to save them locally.

## Project Structure

- `index.html`: Contains the main structure and layout of the application.
- `styles.css`: Contains all styling rules, including variables for colors, glassmorphism effects, responsive design, and animations.
- `script.js`: Contains all the interactive logic, including input validation, calculation formulas, receipt generation, and localStorage CRUD operations.