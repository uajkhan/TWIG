import React, { useState } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import PricingModal from '../../components/PricingModal/PricingModal';
import styles from './Membership.module.css';

export default function Membership() {
  const YEAR_MIN = 1975;
  const YEAR_MAX = 2100;

  const [data, setData] = useState({
    membershipType: 'new',
    firstName: '',
    lastName: '',
    passport: '',
    countryOrigin: '',
    motherTongue: '',
    englishSkill: '',
    birthday: '',
    phone: '',
    telegram: '',
    email: '',
    arrivalYear: '',
    departureYear: '',
    reason: '',
    agreeRules: false,
    agreePublish: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  // ✅ Updated: soft sanitize while typing, clamp only on blur/submit
  const sanitizeYear = (raw, { soft = false } = {}) => {
    const digits = String(raw).replace(/\D/g, '').slice(0, 4);

    if (soft) {
      // Allow partial values like "2", "20", "202" while user is typing
      return digits;
    }

    if (!digits) return '';
    const n = Number(digits);
    if (Number.isNaN(n)) return '';

    // Only clamp when we have all 4 digits
    if (digits.length === 4) {
      if (n < YEAR_MIN) return String(YEAR_MIN);
      if (n > YEAR_MAX) return String(YEAR_MAX);
    }
    return digits;
  };

  const isFourDigits = (v) => /^[0-9]{4}$/.test(v);

  const validateForm = (form) => {
    const v = form ?? data;
    const ve = {};
    if (!v.firstName) ve.firstName = 'First name is required.';
    if (!v.lastName) ve.lastName = 'Last name is required.';
    if (!v.passport) ve.passport = 'Passport/nationalities are required.';
    if (!v.countryOrigin) ve.countryOrigin = 'Country of origin is required.';
    if (!v.motherTongue) ve.motherTongue = 'Mother tongue is required.';
    if (!v.englishSkill) ve.englishSkill = 'Please select your English level.';
    if (!v.phone) ve.phone = 'Mobile phone number is required.';
    if (!v.telegram) ve.telegram = 'Telegram username is required.';
    if (!v.email) ve.email = 'Email is required.';
    if (!v.reason) ve.reason = 'Please tell us what brings you to Tashkent.';

    if (
      !isFourDigits(v.arrivalYear) ||
      +v.arrivalYear < YEAR_MIN ||
      +v.arrivalYear > YEAR_MAX
    ) {
      ve.arrivalYear = `Enter a valid year.`;
    }

    if (
      !isFourDigits(v.departureYear) ||
      +v.departureYear < YEAR_MIN ||
      +v.departureYear > YEAR_MAX
    ) {
      ve.departureYear = `Enter a valid year.`;
    }

    if (
      isFourDigits(v.arrivalYear) &&
      isFourDigits(v.departureYear) &&
      +v.arrivalYear > +v.departureYear
    ) {
      ve.departureYear = 'Departure year must be the same as or after arrival year.';
    }

    if (!v.agreePublish) ve.agreePublish = 'Please acknowledge the photo policy.';
    if (!v.agreeRules) ve.agreeRules = 'Please accept the Bylaws and Code of Conduct.';
    return ve;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const next = { ...data };

    if (type === 'checkbox') {
      next[name] = checked;
    } else if (name === 'arrivalYear' || name === 'departureYear') {
      // ✅ soft sanitize while typing (no clamping)
      next[name] = sanitizeYear(value, { soft: true });
    } else {
      next[name] = value;
    }

    setData(next);
    setErrors(validateForm(next));
  };

  const handleBlur = (e) => {
    const { name } = e.target;

    // ✅ On blur, clamp to bounds
    if (name === 'arrivalYear' || name === 'departureYear') {
      const clamped = sanitizeYear(data[name]); // hard mode (default)
      if (clamped !== data[name]) {
        const next = { ...data, [name]: clamped };
        setData(next);
        setErrors(validateForm(next));
      } else {
        setErrors(validateForm());
      }
    } else {
      setErrors(validateForm());
    }

    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError('');

    // Clamp both years before validating/submitting
    const clamped = {
      ...data,
      arrivalYear: sanitizeYear(data.arrivalYear),
      departureYear: sanitizeYear(data.departureYear),
    };

    const validationErrors = validateForm(clamped);
    setData(clamped);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    setIsSubmitting(true);
    const PROXY_URL = 'https://twig.twiguzbekistan.workers.dev';
    try {
      const { data: result } = await axios.post(PROXY_URL, clamped, {
        headers: { 'Content-Type': 'application/json' },
      });
      if (result.result === 'success') {
        setSubmittedSuccessfully(true);
        setData({
          membershipType: 'new',
          firstName: '',
          lastName: '',
          passport: '',
          countryOrigin: '',
          motherTongue: '',
          englishSkill: '',
          birthday: '',
          phone: '',
          telegram: '',
          email: '',
          arrivalYear: '',
          departureYear: '',
          reason: '',
          agreeRules: false,
          agreePublish: false,
        });
        setErrors({});
        setTouched({});
        setSubmitted(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setServerError('Error submitting the form. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting data:', err);
      setServerError('There was an error submitting your form.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const startAnother = () => {
    setSubmittedSuccessfully(false);
    setServerError('');
  };

  return (
    <div className={styles.pageScope}>
      <Helmet>
        <title>TWIG • Membership</title>
      </Helmet>

      <Banner
        title="Membership"
        subtitle="Join TWIG today and become part of our vibrant community."
      />

      <section className={styles.wrapper}>
        <div className="container">
          <div className={styles.card}>
            {submittedSuccessfully ? (
              <div className={styles.thankWrap}>
                <div className={styles.thankCard}>
                  <div className={styles.thankIcon} aria-hidden="true">✅</div>
                  <h2 className={styles.thankTitle}>Thank you for your application!</h2>
                  <p className={styles.thankBody}>
                    Thank you for submitting your application. The board will review it and get back to you once a decision has been reached.
                  </p>
                  <div className={styles.thankActions}>
                    <button className={styles.submitButton} onClick={startAnother}>
                      OK
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.intro}>
                  <p>
                    We’d love to welcome you to the <strong>Tashkent Women’s International Group (TWIG)</strong>, a vibrant community
                    of international women supporting one another and making the most of life in Uzbekistan.
                    <br />
                    <br />
                    Membership is on a yearly basis, giving you access to a full year of events, activities, and connections with inspiring
                    women from around the world.
                    <br />
                  </p>

                  <h2>Why Join TWIG</h2>
                  <ul>
                    <li>Connect with a diverse, supportive group of women from around the world.</li>
                    <li>Make new friends through social events, interest groups, and cultural experiences.</li>
                    <li>Access helpful resources for navigating life in Tashkent.</li>
                    <li>Give back to the local community through charity initiatives.</li>
                  </ul>

                  <h2>How to Join</h2>
                  <ol>
                    <li>Fill out our Membership Form below.</li>
                    <li>Wait for our email/telegram invite.</li>
                    <li>Pay the annual fee in-person at the first General meeting.</li>
                    <li>Start attending events and connecting with the TWIG community!</li>
                  </ol>

                  <button type="button" className={styles.pricingButton} onClick={() => setShowPricing(true)}>
                    Pricing
                  </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.formRow}>
                    <label className={styles.formGroupHalf}>
                      <input
                        type="radio"
                        name="membershipType"
                        value="new"
                        checked={data.membershipType === 'new'}
                        onChange={() => {
                          const next = { ...data, membershipType: 'new' };
                          setData(next);
                          setErrors(validateForm(next));
                        }}
                        onBlur={handleBlur}
                        required
                      />
                      I am a NEW member
                    </label>
                    <label className={styles.formGroupHalf}>
                      <input
                        type="radio"
                        name="membershipType"
                        value="renew"
                        checked={data.membershipType === 'renew'}
                        onChange={() => {
                          const next = { ...data, membershipType: 'renew' };
                          setData(next);
                          setErrors(validateForm(next));
                        }}
                        onBlur={handleBlur}
                      />
                      I am a RETURNING member
                    </label>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroupHalf}>
                      <label htmlFor="firstName">First name</label>
                      <input id="firstName" name="firstName" value={data.firstName} onChange={handleChange} onBlur={handleBlur} required />
                      {(submitted || touched.firstName) && errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
                    </div>
                    <div className={styles.formGroupHalf}>
                      <label htmlFor="lastName">Last name</label>
                      <input id="lastName" name="lastName" value={data.lastName} onChange={handleChange} onBlur={handleBlur} required />
                      {(submitted || touched.lastName) && errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="passport">Please list all the nationalities/passports you hold.</label>
                    <input id="passport" name="passport" value={data.passport} onChange={handleChange} onBlur={handleBlur} required />
                    {(submitted || touched.passport) && errors.passport && <span className={styles.error}>{errors.passport}</span>}
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroupHalf}>
                      <label htmlFor="countryOrigin">Country of origin</label>
                      <input id="countryOrigin" name="countryOrigin" value={data.countryOrigin} onChange={handleChange} onBlur={handleBlur} required />
                      {(submitted || touched.countryOrigin) && errors.countryOrigin && <span className={styles.error}>{errors.countryOrigin}</span>}
                    </div>
                    <div className={styles.formGroupHalf}>
                      <label htmlFor="motherTongue">Mother tongue</label>
                      <input id="motherTongue" name="motherTongue" value={data.motherTongue} onChange={handleChange} onBlur={handleBlur} required />
                      {(submitted || touched.motherTongue) && errors.motherTongue && <span className={styles.error}>{errors.motherTongue}</span>}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="englishSkill">English language skills</label>
                    <select id="englishSkill" name="englishSkill" value={data.englishSkill} onChange={handleChange} onBlur={handleBlur} required>
                      <option value="">Select…</option>
                      <option>Native English speaker</option>
                      <option>Fluent</option>
                      <option>Intermediate</option>
                      <option>Novice</option>
                    </select>
                    {(submitted || touched.englishSkill) && errors.englishSkill && <span className={styles.error}>{errors.englishSkill}</span>}
                  </div>

                  <div className={styles.formGroup}>

                    <div className={styles.formGroup}>
  <label htmlFor="birthday">Birthday (optional)</label>
  <input
    id="birthday"
    name="birthday"
    type="text"                // ✅ allows manual input
    placeholder="YYYY-MM-DD"   // ✅ guide user
    value={data.birthday}
    onChange={handleChange}
    onBlur={handleBlur}
  />
</div>

                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Mobile phone number</label>
                    <input id="phone" name="phone" type="tel" placeholder="+998 - 9" value={data.phone} onChange={handleChange} onBlur={handleBlur} required />
                    {(submitted || touched.phone) && errors.phone && <span className={styles.error}>{errors.phone}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="telegram">Telegram user name</label>
                    <input id="telegram" name="telegram" placeholder="@username" value={data.telegram} onChange={handleChange} onBlur={handleBlur} required />
                    {(submitted || touched.telegram) && errors.telegram && <span className={styles.error}>{errors.telegram}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email address</label>
                    <input id="email" name="email" type="email" placeholder="you@example.com" value={data.email} onChange={handleChange} onBlur={handleBlur} required />
                    {(submitted || touched.email) && errors.email && <span className={styles.error}>{errors.email}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label>Living in Tashkent</label>
                    <div className={styles.formRow}>
                      <div className={styles.formGroupHalf}>
                        <label htmlFor="arrivalYear">Year of arrival</label>
                        <input
                          id="arrivalYear"
                          name="arrivalYear"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{4}"
                          placeholder="YYYY"
                          value={data.arrivalYear}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                        />
                        {(submitted || touched.arrivalYear) && errors.arrivalYear && (
                          <span className={styles.error}>{errors.arrivalYear}</span>
                        )}
                      </div>
                      <div className={styles.formGroupHalf}>
                        <label htmlFor="departureYear">Expected year of departure</label>
                        <input
                          id="departureYear"
                          name="departureYear"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]{4}"
                          placeholder="YYYY"
                          value={data.departureYear}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                        />
                        {(submitted || touched.departureYear) && errors.departureYear && (
                          <span className={styles.error}>{errors.departureYear}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="reason">What brings you to Tashkent?</label>
                    <textarea id="reason" name="reason" rows="3" value={data.reason} onChange={handleChange} onBlur={handleBlur} required />
                    {(submitted || touched.reason) && errors.reason && <span className={styles.error}>{errors.reason}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label>
                      <input type="checkbox" name="agreePublish" checked={data.agreePublish} onChange={handleChange} onBlur={handleBlur} required />{' '}
                      I understand that TWIG may take photographs at events for use on social media, the website, and other group communications.
                    </label>
                    {(submitted || touched.agreePublish) && errors.agreePublish && <span className={styles.error}>{errors.agreePublish}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label>
                      <input type="checkbox" name="agreeRules" checked={data.agreeRules} onChange={handleChange} onBlur={handleBlur} required />{' '}
                      I agree to <a href="https://docs.google.com/document/d/1N9aYhJJMs3cp1C9KXTRT6dfLlXLKovsoKwH9iCe-Otc/edit?usp=sharing" target="_blank" rel="noopener noreferrer">TWIG Bylaws</a> and <a href="https://docs.google.com/document/d/10DRmBMTgwOcfU5i33P8OxGX_7lU7DYODHy7LAf1b4bU/edit?usp=sharing" target="_blank" rel="noopener noreferrer">Code of Conduct</a>.
                    </label>
                    {(submitted || touched.agreeRules) && errors.agreeRules && <span className={styles.error}>{errors.agreeRules}</span>}
                  </div>

                  {serverError && <p className={styles.error} style={{ marginTop: -8 }}>{serverError}</p>}
                  <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'SUBMIT'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <PricingModal isOpen={showPricing} onClose={() => setShowPricing(false)} />
    </div>
  );
}
