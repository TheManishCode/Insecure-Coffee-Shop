const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const sqliRoutes = require('./routes/sqli');
const xssRoutes = require('./routes/xss');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/sqli', sqliRoutes);
app.use('/xss', xssRoutes);

// Home route
app.get('/', (req, res) => {
    res.render('index');
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
