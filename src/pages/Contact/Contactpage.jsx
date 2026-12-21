import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { validateFormField } from '../../utils/validation';

const CONTACT_FIELDS = ['fullName', 'email', 'subject', 'message'];

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function Contactpage() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  };

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setStatusMessage('');

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateFormField(name, value, nextValues),
      }));
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateFormField(name, value, values),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    let firstInvalidField = null;

    CONTACT_FIELDS.forEach((name) => {
      const fieldError = validateFormField(name, values[name], values);
      nextErrors[name] = fieldError;
      if (fieldError && !firstInvalidField) {
        firstInvalidField = name;
      }
    });

    setErrors(nextErrors);
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });

    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    setStatusMessage('Message received! Our support team will reply within 1 business day.');
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
  }

  function getFieldClass(name) {
    if (errors[name]) return 'input-error';
    if (touched[name] && !errors[name] && values[name].trim() !== '') return 'input-valid';
    return undefined;
  }

  return (
    <main className="layout-split">
      <section className="page-intro" aria-labelledby="contact-heading">
        <p className="eyebrow">WE’RE HERE FOR YOU</p>
        <h1 id="contact-heading">Let’s talk tech.</h1>
        <p>Questions about an order or looking for your next favorite gadget? We’re happy to help.</p>
      </section>

      <section className="card-surface" aria-labelledby="contact-form-heading">
        <h2 id="contact-form-heading">Send us a message</h2>

        <form className="form-stack" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="contact-name">Full name</label>
            <input
              ref={fieldRefs.fullName}
              id="contact-name"
              name="fullName"
              type="text"
              placeholder="Your name"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getFieldClass('fullName')}
              aria-invalid={errors.fullName ? 'true' : undefined}
              required
            />
            {errors.fullName ? (
              <p className="field-error" role="alert">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              ref={fieldRefs.email}
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getFieldClass('email')}
              aria-invalid={errors.email ? 'true' : undefined}
              required
            />
            {errors.email ? (
              <p className="field-error" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              ref={fieldRefs.subject}
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="How can we help?"
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getFieldClass('subject')}
              aria-invalid={errors.subject ? 'true' : undefined}
              required
            />
            {errors.subject ? (
              <p className="field-error" role="alert">
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              ref={fieldRefs.message}
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell us a little more"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getFieldClass('message')}
              aria-invalid={errors.message ? 'true' : undefined}
              required
            />
            {errors.message ? (
              <p className="field-error" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div>
            <button className="btn-primary" type="submit">
              Send message ↗
            </button>
          </div>

          {statusMessage ? (
            <p className="form-status" role="status">
              {statusMessage}
            </p>
          ) : null}
        </form>
      </section>

      <aside className="card-blush" aria-labelledby="support-info-heading">
        <h2 id="support-info-heading">Real people. Real help.</h2>

        <dl>
          <dt>EMAIL</dt>
          <dd>
            <a href="mailto:support@voltcart.com">support@voltcart.com</a>
          </dd>

          <dt>SUPPORT HOURS</dt>
          <dd>Mon–Fri, 9am–5pm</dd>

          <dt>OFFICE</dt>
          <dd>
            <address>
              VoltCart HQ
              <br />
              New York, NY
            </address>
          </dd>
        </dl>

        <Link className="text-link-accent" to="/faq">
          Visit our FAQ ↗
        </Link>
      </aside>
    </main>
  );
}

export default Contactpage;
