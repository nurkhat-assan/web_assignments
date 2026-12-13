const express = require('express');

const app = express();
const port = 3000;

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0) {
        return res.redirect("/?error=invalid");
    }

    const heightMeter = height / 100;
    const bmi = weight / (heightMeter * heightMeter);

    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 24.9) {
        category = "Normal weight";
    } else if (bmi < 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    res.redirect("/?bmi=" + bmi.toFixed(2) + "&category=" + category);
});

app.listen(port, () => {
    console.log("Server running on port " + port)
});




