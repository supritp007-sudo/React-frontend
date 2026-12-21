import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateFormField } from '../../utils/validation';

const AUTH_TABS = [
  { id: 'signin', label: 'Sign in' },
  { id: 'signup', label: 'Sign up' },
  { id: 'forgot', label: 'Forgot password' },
];

function useAuthForm(fieldNames, initialValues, onSuccess) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const refs = useRef({});

  function getRef(name) {
    if (!refs.current[name]) {
      refs.current[name] = { current: null };
    }
    return (el) => {
      refs.current[name].current = el;
    };
  }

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
    const nextTouched = {};
    let firstInvalidField = null;

    fieldNames.forEach((name) => {
      const fieldError = validateFormField(name, values[name], values);
      nextErrors[name] = fieldError;
      nextTouched[name] = true;
      if (fieldError && !firstInvalidField) {
        firstInvalidField = name;
      }
    });

    setErrors(nextErrors);
    setTouched(nextTouched);

    if (firstInvalidField) {
      refs.current[firstInvalidField]?.current?.focus();
      return;
    }

    onSuccess({
      setStatusMessage,
      reset: () => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
      },
    });
  }

  function getFieldClass(name) {
    if (errors[name]) return 'input-error';
    if (touched[name] && !errors[name] && values[name].trim() !== '') return 'input-valid';
    return undefined;
  }

  return {
    values,
    errors,
    statusMessage,
    getRef,
    handleChange,
    handleBlur,
    handleSubmit,
    getFieldClass,
  };
}

function Loginpage() {
  const [activeTab, setActiveTab] = useState('signin');
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const signInForm = useAuthForm(
    ['email', 'password'],
    { email: '', password: '' },
    ({ setStatusMessage }) => {
      setStatusMessage('Signed in successfully! Taking you to Home…');
      redirectTimerRef.current = setTimeout(() => {
        navigate('/');
      }, 700);
    }
  );

  const signUpForm = useAuthForm(
    ['fullName', 'email', 'password', 'confirmPassword'],
    { fullName: '', email: '', password: '', confirmPassword: '' },
    ({ setStatusMessage, reset }) => {
      reset();
      setStatusMessage('Account created! You can now sign in.');
    }
  );

  const forgotForm = useAuthForm(
    ['email'],
    { email: '' },
    ({ setStatusMessage, reset }) => {
      reset();
      setStatusMessage('Reset link sent! Check your email inbox.');
    }
  );

  return (
    <main className="auth-section">
      <section className="page-intro" aria-labelledby="login-heading">
        <p className="eyebrow">ACCOUNT</p>
        <h1 id="login-heading">Sign in to VoltCart.</h1>
        <p>Sign in to your account, create a new one, or reset your password.</p>
      </section>

      <section className="card-surface auth-card" aria-label="Account authentication">
        <div className="auth-tabs" role="group" aria-label="Authentication options">
          {AUTH_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sign In Panel */}
        <div id="auth-panel-signin" hidden={activeTab !== 'signin'}>
          <form id="login-form" className="form-stack" onSubmit={signInForm.handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="login-email">Email address</label>
              <input
                ref={signInForm.getRef('email')}
                id="login-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={signInForm.values.email}
                onChange={signInForm.handleChange}
                onBlur={signInForm.handleBlur}
                className={signInForm.getFieldClass('email')}
                aria-invalid={signInForm.errors.email ? 'true' : undefined}
                required
              />
              {signInForm.errors.email ? (
                <p className="field-error" role="alert">
                  {signInForm.errors.email}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="login-password">Password</label>
              <input
                ref={signInForm.getRef('password')}
                id="login-password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={signInForm.values.password}
                onChange={signInForm.handleChange}
                onBlur={signInForm.handleBlur}
                className={signInForm.getFieldClass('password')}
                aria-invalid={signInForm.errors.password ? 'true' : undefined}
                required
              />
              {signInForm.errors.password ? (
                <p className="field-error" role="alert">
                  {signInForm.errors.password}
                </p>
              ) : null}
            </div>

            <div className="form-options">
              <button
                type="button"
                className="auth-switch-link"
                onClick={() => setActiveTab('signup')}
              >
                Create an account (Sign up)
              </button>
              <button
                type="button"
                className="auth-switch-link"
                onClick={() => setActiveTab('forgot')}
              >
                Forgot password?
              </button>
            </div>

            <div>
              <button className="btn-primary btn-full" type="submit">
                Sign in ↗
              </button>
            </div>

            {signInForm.statusMessage ? (
              <p className="form-status" role="status">
                {signInForm.statusMessage}
              </p>
            ) : null}
          </form>
        </div>

        {/* Sign Up Panel */}
        <div id="auth-panel-signup" hidden={activeTab !== 'signup'}>
          <form id="signup-form" className="form-stack" onSubmit={signUpForm.handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="signup-name">Full name</label>
              <input
                ref={signUpForm.getRef('fullName')}
                id="signup-name"
                name="fullName"
                type="text"
                placeholder="Your full name"
                value={signUpForm.values.fullName}
                onChange={signUpForm.handleChange}
                onBlur={signUpForm.handleBlur}
                className={signUpForm.getFieldClass('fullName')}
                aria-invalid={signUpForm.errors.fullName ? 'true' : undefined}
                required
              />
              {signUpForm.errors.fullName ? (
                <p className="field-error" role="alert">
                  {signUpForm.errors.fullName}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="signup-email">Email address</label>
              <input
                ref={signUpForm.getRef('email')}
                id="signup-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={signUpForm.values.email}
                onChange={signUpForm.handleChange}
                onBlur={signUpForm.handleBlur}
                className={signUpForm.getFieldClass('email')}
                aria-invalid={signUpForm.errors.email ? 'true' : undefined}
                required
              />
              {signUpForm.errors.email ? (
                <p className="field-error" role="alert">
                  {signUpForm.errors.email}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="signup-password">Password</label>
              <input
                ref={signUpForm.getRef('password')}
                id="signup-password"
                name="password"
                type="password"
                placeholder="Min 6 chars with letters & numbers"
                value={signUpForm.values.password}
                onChange={signUpForm.handleChange}
                onBlur={signUpForm.handleBlur}
                className={signUpForm.getFieldClass('password')}
                aria-invalid={signUpForm.errors.password ? 'true' : undefined}
                required
              />
              {signUpForm.errors.password ? (
                <p className="field-error" role="alert">
                  {signUpForm.errors.password}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="signup-confirm">Confirm password</label>
              <input
                ref={signUpForm.getRef('confirmPassword')}
                id="signup-confirm"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                value={signUpForm.values.confirmPassword}
                onChange={signUpForm.handleChange}
                onBlur={signUpForm.handleBlur}
                className={signUpForm.getFieldClass('confirmPassword')}
                aria-invalid={signUpForm.errors.confirmPassword ? 'true' : undefined}
                required
              />
              {signUpForm.errors.confirmPassword ? (
                <p className="field-error" role="alert">
                  {signUpForm.errors.confirmPassword}
                </p>
              ) : null}
            </div>

            <div>
              <button className="btn-primary btn-full" type="submit">
                Sign up ↗
              </button>
            </div>

            {signUpForm.statusMessage ? (
              <p className="form-status" role="status">
                {signUpForm.statusMessage}
              </p>
            ) : null}
          </form>
        </div>

        {/* Forgot Password Panel */}
        <div id="auth-panel-forgot" hidden={activeTab !== 'forgot'}>
          <form id="forgot-form" className="form-stack" onSubmit={forgotForm.handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="forgot-email">Email address</label>
              <input
                ref={forgotForm.getRef('email')}
                id="forgot-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={forgotForm.values.email}
                onChange={forgotForm.handleChange}
                onBlur={forgotForm.handleBlur}
                className={forgotForm.getFieldClass('email')}
                aria-invalid={forgotForm.errors.email ? 'true' : undefined}
                required
              />
              {forgotForm.errors.email ? (
                <p className="field-error" role="alert">
                  {forgotForm.errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <button className="btn-primary btn-full" type="submit">
                Reset password ↗
              </button>
            </div>

            {forgotForm.statusMessage ? (
              <p className="form-status" role="status">
                {forgotForm.statusMessage}
              </p>
            ) : null}
          </form>
        </div>
      </section>
    </main>
  );
}

export default Loginpage;
