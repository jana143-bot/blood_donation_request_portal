const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Temporary in-memory storage for validated blood requests
const bloodRequests = [];

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Serve static assets from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Valid blood groups allowed
const VALID_BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
// Valid urgency levels
const VALID_URGENCY_LEVELS = ['Normal', 'Urgent', 'Critical'];

// GET Route: Render the form
app.get('/', (req, res) => {
  res.render('index', { errors: {}, values: {} });
});

// POST Route: Handle blood requests
app.post('/request-blood', (req, res) => {
  const {
    fullName,
    email,
    phone,
    bloodGroup,
    patientName,
    hospitalName,
    hospitalLocation,
    units,
    urgency,
    notes
  } = req.body;

  const errors = [];

  // 1. Full Name Validation
  if (!fullName || fullName.trim() === '') {
    errors.push('Full Name is required.');
  }

  // 2. Email Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || email.trim() === '') {
    errors.push('Email Address is required.');
  } else if (!emailRegex.test(email)) {
    errors.push('Please enter a valid Email Address.');
  }

  // 3. Phone Number Validation
  const phoneRegex = /^\d{10}$/;
  if (!phone || phone.trim() === '') {
    errors.push('Phone Number is required.');
  } else if (!phoneRegex.test(phone.trim())) {
    errors.push('Phone Number must contain exactly 10 digits.');
  }

  // 4. Blood Group Validation
  if (!bloodGroup || !VALID_BLOOD_GROUPS.includes(bloodGroup)) {
    errors.push('Please select a valid Blood Group.');
  }

  // 5. Patient Name Validation
  if (!patientName || patientName.trim() === '') {
    errors.push('Patient Name is required.');
  }

  // 6. Hospital Name Validation
  if (!hospitalName || hospitalName.trim() === '') {
    errors.push('Hospital Name is required.');
  }

  // 7. Hospital Location Validation
  if (!hospitalLocation || hospitalLocation.trim() === '') {
    errors.push('Hospital Location is required.');
  }

  // 8. Required Units Validation
  const unitsNum = parseInt(units, 10);
  if (!units || isNaN(unitsNum)) {
    errors.push('Required Units of Blood must be a valid number.');
  } else if (unitsNum <= 0) {
    errors.push('Required Units of Blood must be greater than zero.');
  }

  // 9. Urgency Level Validation
  if (!urgency || !VALID_URGENCY_LEVELS.includes(urgency)) {
    errors.push('Please select a valid Urgency Level.');
  }

  // If validation fails, render the error page with error list
  if (errors.length > 0) {
    return res.status(400).render('error', { 
      errors: errors, 
      formData: req.body 
    });
  }

  // If validation succeeds, structure the object
  const newRequest = {
    id: Date.now().toString(),
    fullName: fullName.trim(),
    email: email.trim(),
    phone: phone.trim(),
    bloodGroup,
    patientName: patientName.trim(),
    hospitalName: hospitalName.trim(),
    hospitalLocation: hospitalLocation.trim(),
    units: unitsNum,
    urgency,
    notes: notes ? notes.trim() : '',
    createdAt: new Date()
  };

  // Store in the temporary server-side storage
  bloodRequests.push(newRequest);

  console.log(`[Server] Stored request ID: ${newRequest.id}. Total requests: ${bloodRequests.length}`);

  // Render success.ejs
  res.render('success', { 
    requesterName: newRequest.fullName,
    bloodGroup: newRequest.bloodGroup,
    patientName: newRequest.patientName,
    hospitalName: newRequest.hospitalName,
    units: newRequest.units,
    urgency: newRequest.urgency
  });
});

// Fallback error route
app.use((req, res) => {
  res.status(404).render('error', {
    errors: ['Page not found.'],
    formData: {}
  });
});

app.listen(PORT, () => {
  console.log(`[Server] Blood Donation Request Portal running at http://localhost:${PORT}`);
});
