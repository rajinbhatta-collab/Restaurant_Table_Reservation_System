# Tablely Restaurant Reservation System

## Project Description

Tablely is a simple restaurant table reservation website. It allows customers to explore restaurant choices, view food and drink menus, and submit a table booking for their preferred restaurant, date, time, and number of people. It is designed as a beginner-level web development project using HTML, CSS, and JavaScript.

## Features

- **Home page:** Introduction to Tablely, information about the website, and restaurant choices.
- **Restaurant selection:** Choose from five restaurant options:
  - Himalayan Momo House
  - Classic Oven Pizza
  - Spice Garden Kitchen
  - The Burger Corner
  - Noodle Street Cafe
- **Food menu:** View food and drink items, pictures, categories, and prices in Nepalese rupees.
- **Table booking form:** Enter your name, email, phone number, restaurant, booking date and time, number of people, and any special requests.
- **Booking list:** View bookings saved in the current browser.
- **Contact page:** View the restaurant's contact information and opening hours.
- **Basic form checks:** Required fields are checked by the browser, and past dates are disabled in the booking date field.

## Technologies Used

- **HTML5** – creates the pages and forms.
- **CSS3** – controls the page layout, colours, backgrounds, tables, and responsive styling.
- **JavaScript** – handles the booking form and displays saved bookings.
- **Browser Local Storage** – saves booking details in the browser on the device being used.

## Project Structure

```text
Restaurant_Reservation_System/
├── index.html
├── menu.html
├── booking.html
├── contact.html
├── style.css
├── script.js
├── README.md
└── image/
    ├── chowmin.jpg
    ├── coldcoffee.jpg
    ├── momo.jpg
    ├── mangojuice.jpg
    ├── Pizza.jpg
    ├── cocacola.jpg
    ├── burger.jpg
    ├── french fries.jpg
    ├── ChocolateMilkshake.jpg
    ├── biryani.jpg
    └── lemonjuice.jpg
```

## How to Run the Project

1. Download or clone this project repository.
2. Extract the ZIP file if you downloaded it as a ZIP archive.
3. Open the `Restaurant_Reservation_System` folder.
4. Open `index.html` in a web browser such as Google Chrome or Microsoft Edge.

### Optional: Run with Visual Studio Code

1. Open the `Restaurant_Reservation_System` folder in Visual Studio Code.
2. If you have the **Live Server** extension installed, right-click `index.html`.
3. Select **Open with Live Server**.
4. The website will open in your default browser.

No database, server, or additional package installation is required.

## How Booking Data Is Stored

When a customer submits the booking form, JavaScript saves the booking details in the browser's Local Storage. The saved bookings are displayed in the **My Bookings** section of the booking page.

**Important:** This is a front-end demonstration project. Booking details are stored only in the browser used to make the booking. They are not sent to a restaurant, shared between devices, or stored in an online database. Clearing the browser's site data may remove the saved bookings.

## Project Note

This project is intended for learning and demonstration. The contact details and restaurant information shown on the website are sample project content and should be updated before using the website for a real restaurant.
