const express = require('express');
const router = express.Router();
const data = require('../data');

router.get('/', (req, res) => {
    res.render('sqli', { result: null, query: null });
});

router.post('/login-vulnerable', (req, res) => {
    const { username, password } = req.body;
    data.getVulnerableUser(username, password, (err, user, query) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.render('sqli', { 
            result: user ? `Welcome, ${user.username}!` : 'Login failed.',
            query: query,
            vulnerable: true
        });
    });
});

router.post('/login-secure', (req, res) => {
    const { username, password } = req.body;
    data.getSecureUser(username, password, (err, user, query) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.render('sqli', { 
            result: user ? `Welcome, ${user.username}!` : 'Login failed.',
            query: query,
            vulnerable: false
        });
    });
});

module.exports = router;
