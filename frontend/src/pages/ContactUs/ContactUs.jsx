import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import { submitContact } from '../../services/api';
import styles from './ContactUs.module.css';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((d) => ({ ...d, [name]: value }));
    setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      await submitContact(formData);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setSubmitError(err.response?.data?.error?.message || 'Failed to send. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>TWIG • Contact Us</title>
        <meta name="description" content="Get in touch with TWIG leadership." />
      </Helmet>

      <Banner
        title="Contact TWIG"
        subtitle="We’re here to help, reach out anytime."
      />

      <section className={styles.wrapper}>
        <div className="container">
          <div className={styles.grid}>

            {/* 1) Full-width Contact Form Card */}
            <div className={styles.formCard}>
              <h3>Get in Touch</h3>
              <h4>We’d love to hear from you! Whether you’re interested in joining TWIG, have questions about
our events, or simply want to connect, feel free to reach out through any of the channels
below:</h4>
              <form className={styles.form} onSubmit={handleSubmit}>
                {submitSuccess && (
                  <p className={styles.success} role="status">
                    Thanks for reaching out! We will be in touch soon.
                  </p>
                )}
                {submitError && (
                  <p className={styles.error} role="alert">{submitError}</p>
                )}
                <div className={styles.formGroup}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className={styles.submitButton} disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* 2) Address Card */}
            <div className={styles.card}>
              {/* <h3>Address</h3>
              <p>123 Tashkent St., Tashkent, Uzbekistan</p> */}
              <h3>Email</h3>
              <p>
                <a href="mailto:twiguzbekistan@gmail.com">twiguzbekistan@gmail.com</a>
              </p>
              {/* <h3>Phone</h3>
              <p>
                <a href="tel:+998711234567">+998 71 123 4567</a>
              </p> */}
            </div>

            {/* 3) Connect with Us Card */}
            <div className={styles.card}>
              <h3>Connect with Us</h3>
              <ul className={styles.social}>
                <li>
                  <a
                    href="https://facebook.com/TWIGUzbekistan"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/TWIGUzbekistan"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                {/* <li>
                  <a
                    href="https://linkedin.com/company/TWIGUzbekistan"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li> */}
              </ul>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
