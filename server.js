const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let otpStore = {};
let votes = {};

// Send OTP
app.post('/send-otp', (req, res) => {
    const { mobile } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000);

    otpStore[mobile] = otp;
    console.log("OTP:", otp);

    res.json({ otp });
});

// Verify OTP
app.post('/verify-otp', (req, res) => {
    const { mobile, otp } = req.body;

    if (otpStore[mobile] == otp) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

// Vote
app.post('/vote', (req, res) => {
    const { voterId, party } = req.body;

    if (votes[voterId]) {
        return res.json({ message: "Already voted" });
    }

    votes[voterId] = party;
    res.json({ message: "Vote recorded for " + party });
});

// Results
app.get('/results', (req, res) => {
    let result = {};

    for (let v in votes) {
        let p = votes[v];
        result[p] = (result[p] || 0) + 1;
    }

    res.json(result);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});