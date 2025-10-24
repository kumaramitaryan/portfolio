# Contact Form Setup Guide

## EmailJS Setup (Recommended)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Create Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail recommended)
4. Follow the setup instructions
5. Note down your **Service ID**

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Subject:** New Contact Form Message from {{from_name}}

**Content:**
```
Hello Amit,

You have received a new message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This message was sent from your portfolio website.
```

4. Note down your **Template ID**

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key**

### Step 5: Update Your Code
Replace these values in `script.js`:

```javascript
// Line 199: Replace YOUR_PUBLIC_KEY
emailjs.init("YOUR_ACTUAL_PUBLIC_KEY");

// Line 219: Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
```

### Step 6: Test
1. Open your portfolio in browser
2. Fill out the contact form
3. Submit and check your email!

## Alternative Options

### Option 2: Netlify Forms (If hosting on Netlify)
1. Add `netlify` attribute to your form
2. Deploy to Netlify
3. Forms automatically work

### Option 3: Formspree
1. Go to [https://formspree.io/](https://formspree.io/)
2. Create account
3. Get form endpoint
4. Update form action

### Option 4: Backend API
Create a simple Node.js backend with Nodemailer (more complex)

## Current Status
✅ EmailJS integration code added
⏳ Needs EmailJS account setup
⏳ Needs configuration values

## Free Limits
- EmailJS: 200 emails/month (free)
- Formspree: 50 submissions/month (free)
- Netlify Forms: 100 submissions/month (free)
