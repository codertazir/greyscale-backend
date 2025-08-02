const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const nodemailer = require('nodemailer');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Allow requests from anywhere (GitHub Pages frontend)
app.use(cors());

app.use(express.json());
app.use(express.static(__dirname));

// Create email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify code endpoint
app.post('/verify', (req, res) => {
  const userCode = req.body.code;

  if (userCode === process.env.SECRET_CODE) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: 'g',
      text: ''
    };

    transporter.sendMail(mailOptions, (error) => {
      if (error) {
        console.error(error);
        return res.json({ success: false, message: 'Code matched, but email failed ❌' });
      }
      return res.json({ success: true, message: 'Access Granted ✅' });
    });
  } else {
    return res.json({ success: false, message: 'Access Denied ❌' });
  }
});

// Initiate Greyscale button endpoint
app.post('/init-gs', (req, res) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO,
    subject: 'gs',
    text: ''
  };

  transporter.sendMail(mailOptions, (error) => {
    if (error) {
      console.error(error);
      return res.json({ success: false, message: 'Email failed ❌' });
    }
    return res.json({ success: true, message: 'Greyscale Initiated ✅' });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
