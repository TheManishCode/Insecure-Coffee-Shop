const express = require('express');
const router = express.Router();
const data = require('../data');

router.get('/', (req, res) => {
    data.getComments((err, comments) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.render('xss', { comments: comments });
    });
});

router.post('/comment', (req, res) => {
    const { content } = req.body;
    data.addComment(content, (err) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.redirect('/xss');
    });
});

module.exports = router;
