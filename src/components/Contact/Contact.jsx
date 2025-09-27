import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import css from './Contact.module.scss';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
  e.preventDefault();
 // console.log('Form submission started'); // Log start
  //console.log('Form data:', formData);    // Log form data

  setIsSubmitting(true);
  setSubmitStatus(null);

  emailjs.send(
    'service_2ghs8js',      // Your EmailJS service ID
    'template_5xhahro',     // Your EmailJS template ID
    {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    },
    '5dXPy8I0VY0ygFEGm'     // Your EmailJS public key
  )
    .then((result) => {
      //console.log('EmailJS success:', result); // Log success response
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      console.error('EmailJS error:', error); // Log error response
      setSubmitStatus('error');
    })
    .finally(() => {
     // console.log('Form submission finished'); // Log completion
      setIsSubmitting(false);
    });
};


  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.25 }}
      className={`paddings ${css.wrapper}`}
    >
      <a className="anchor" id="contact"></a>
      <div className={`innerWidth flexCenter ${css.container}`}>
        {/* Heading */}
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="primaryText yPaddings"
        >
          Get In Touch
        </motion.span>

        <div className={css.contactContent}>
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={css.contactInfo}
          >
            <h2 className={css.sectionTitle}>Let's Connect</h2>
            <div className={css.infoGrid}>
              <div className={css.infoItem}>
                <h3>Email</h3>
                <p>hiran.private.2x@gmail.com</p>
              </div>
              <div className={css.infoItem}>
                <h3>Phone</h3>
                <p>+94 (71) 674 8676</p>
              </div>
              <div className={css.infoItem}>
                <h3>Location</h3>
                <p>Colombo,Sri Lanka</p>
              </div>
              <div className={css.infoItem}>
                <h3>Availability</h3>
                <p>Monday - Friday, 9AM - 6PM</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={css.contactForm}
          >
            <h2 className={css.sectionTitle}>Send a Message</h2>
            <form onSubmit={handleSubmit} className={css.form}>
              <div className={css.formGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={css.input}
                  disabled={isSubmitting}
                />
              </div>
              <div className={css.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={css.input}
                  disabled={isSubmitting}
                />
              </div>
              <div className={css.formGroup}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={css.textarea}
                  disabled={isSubmitting}
                />
              </div>
              <motion.button
                type="submit"
                className={css.submitBtn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>

            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={css.successMessage}
              >
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={css.errorMessage}
              >
                Oops! Something went wrong. Please try again.
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;