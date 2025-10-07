const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const compression = require('compression');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security and performance middleware
app.use(helmet());
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    title: 'TechSolutions Pro - Premium Business Solutions',
    page: 'home'
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us - TechSolutions Pro',
    page: 'about'
  });
});

app.get('/services', (req, res) => {
  res.render('services', {
    title: 'Our Services - TechSolutions Pro',
    page: 'services'
  });
});

app.get('/portfolio', (req, res) => {
  res.render('portfolio', {
    title: 'Portfolio - TechSolutions Pro',
    page: 'portfolio'
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us - TechSolutions Pro',
    page: 'contact'
  });
});

// Contact form handler
app.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).render('contact', {
        title: 'Contact Us - TechSolutions Pro',
        page: 'contact',
        error: 'All fields are required',
        formData: req.body
      });
    }

    // Email configuration (you'll need to set up environment variables)
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: email,
      to: process.env.CONTACT_EMAIL || 'contact@techsolutions.com',
      subject: `Contact Form: ${subject}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    };

    // Uncomment when email is configured
    // await transporter.sendMail(mailOptions);
    
    res.render('contact', {
      title: 'Contact Us - TechSolutions Pro',
      page: 'contact',
      success: 'Message sent successfully! We will get back to you soon.'
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).render('contact', {
      title: 'Contact Us - TechSolutions Pro',
      page: 'contact',
      error: 'An error occurred. Please try again later.'
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', {
    title: '404 - Page Not Found',
    page: '404'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;