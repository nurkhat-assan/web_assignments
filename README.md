# BMI Calculator

## 1. Student Information

- **Name:** Nurkhat Assan
- **Group:** SE-2514

## 2. Project Description

This project is a simple BMI Calculator.

The user can enter weight in kilograms and height in centimeters. The application calculates BMI and shows the result with a category.

The application uses Node.js and Express.

## 3. Project Setup

First, I created a new Node.js project.

I used `npm init -y` to create the `package.json` file. Then I installed Express with `npm install express`.

I also created the project files:
- `server.js`
- `public/index.html`
- `public/style.css`

**Screenshot 1 — Project Structure**
![alt text](image.png)

## 4. Express Server

I created an Express server in `server.js`.

The server uses port 3000. I also added middleware to read data from HTML forms.

```javascript
const express = require('express');

const app = express();
const port = 3000;

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));
```

- `express()` creates the Express application.
- `express.urlencoded()` reads form data.
- `express.static("public")` makes the public folder available to the browser.

**Screenshot 2 — Express Server**
![alt text](image-1.png)

## 5. GET Route and HTML Form

I created a GET route for the main page.

```javascript
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});
```

This route opens the HTML page.

In `index.html`, I created two input fields:
- Weight in kilograms.
- Height in centimeters.

I also added a Calculate button. The form sends data to `/calculate-bmi` using the POST method.

**Screenshot 3 — HTML Form**
![alt text](image-2.png)

## 6. POST Route and BMI Calculation

I created a POST route called `/calculate-bmi`.

The route gets weight and height from the form.

First, the server checks the input values. They must be finite numbers and greater than zero.

Then, the server converts height from centimeters to meters and calculates BMI.

Formula:

**BMI = weight / (height × height)**

Example:

```javascript
const heightMeter = height / 100;
const bmi = weight / (heightMeter * heightMeter);
```

After the calculation, the application selects a BMI category.

**Screenshot 4 — BMI Calculation and Validation**
![alt text](image-3.png)

## 7. Displaying the Result

After the calculation, the server redirects the user to the main page.

It sends the BMI value and category in the URL.

In `index.html`, JavaScript reads these values and displays the result on the page.

If the input is invalid, the page shows an error message.

**Screenshot 5 — Result on the Web Page**
![alt text](image-4.png)

## 8. CSS Styling

I used CSS to make the page simple and easy to use.

I added styles for:
- The page layout.
- Input fields.
- The Calculate button.
- The BMI result.

Each BMI category has a different color:
- Underweight — blue.
- Normal weight — green.
- Overweight — orange.
- Obese — red.

I also added a media query for smaller screens.

## 9. Testing

I tested the application with different weight and height values.

I checked all four BMI categories. I also tested invalid values, such as zero.

The application showed the correct result or an error message.

**Screenshot 6 — Testing Results**
![alt text](image-6.png)
![alt text](image-5.png)
![alt text](image-7.png)

## 10. Summary

In this assignment, I created a simple BMI Calculator using Node.js and Express.

I learned how to create an Express server, use GET and POST routes, read form data, validate input, and calculate BMI.

I also learned how to connect HTML, CSS, and JavaScript with a Node.js application.

The project helped me understand basic server-side programming.