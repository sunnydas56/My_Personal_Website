
import React from 'react';
import './Contact.css';
import { motion } from 'framer-motion';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const submission = `Name: ${name}\nEmail: ${email}\nMessage: ${message}\n\n`;

    // In a real application, you would send this to a backend server
    // to append to the message.txt file. For this demonstration,
    // we'll log it to the console.
    console.log("New contact form submission:\n" + submission);

    alert("Thank you for your message! It has been logged.");
    e.target.reset();
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <motion.section 
      id="contact" 
      className="contact-section"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="contact-background-pattern"></div>
      <div className="container contact-content">
        <motion.h2 variants={itemVariants} className="section-title">Get In Touch</motion.h2>
        <motion.p variants={itemVariants} className="section-subtitle">
          Have a question or want to work together? Leave your details and I'll get back to you.
        </motion.p>
        
        <motion.form variants={itemVariants} className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" id="name" name="name" className="form-input" placeholder=" " required />
            <label htmlFor="name" className="form-label">Your Name</label>
          </div>
          <div className="form-group">
            <input type="email" id="email" name="email" className="form-input" placeholder=" " required />
            <label htmlFor="email" className="form-label">Your Email</label>
          </div>
          <div className="form-group">
            <textarea id="message" name="message" className="form-input" placeholder=" " required></textarea>
            <label htmlFor="message" className="form-label">Your Message</label>
          </div>
          <motion.button 
            type="submit" 
            className="btn btn-primary"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgb(100, 255, 218)" }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </motion.section>
  );
}

export default Contact;
