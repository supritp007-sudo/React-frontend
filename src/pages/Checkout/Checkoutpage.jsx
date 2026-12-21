import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCardNumber, validateFormField } from '../../utils/validation';

const CHECKOUT_FIELDS = ['email', 'fullName', 'address', 'city', 'postalCode', 'cardDetails'];

const INITIAL_VALUES = {
  email: '',
  fullName: '',
  address: '',
  city: '',
  postalCode: '',
  cardDetails: '',
};

function formatMoney(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

function Checkoutpage() {
  const { cart, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const fieldRefs = {
    email: useRef(null),
    fullName: useRef(null),
    address: useRef(null),
    city: useRef(null),
    postalCode: useRef(null),
    cardDetails: useRef(null),
  };

  function handleChange(event) {
    const { name } = event.target;
    const value = name === 'cardDetails' ? formatCardNumber(event.target.value) : event.target.value;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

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

    CHECKOUT_FIELDS.forEach((name) => {
      const fieldError = validateFormField(name, values[name], values);
      nextErrors[name] = fieldError;
      if (fieldError && !firstInvalidField) {
        firstInvalidField = name;
      }
    });

    setErrors(nextErrors);
    setTouched({
      email: true,
      fullName: true,
      address: true,
      city: true,
      postalCode: true,
      cardDetails: true,
    });

    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    clearCart();
    navigate('/order-confirmation');
  }

  function getFieldClass(name) {
    if (errors[name]) return 'input-error';
    if (touched[name] && !errors[name] && values[name].trim() !== '') return 'input-valid';
    return undefined;
  }

  return (
    <main className="layout-split">
      <section className="page-intro" aria-labelledby="checkout-heading">
        <p className="eyebrow">ALMOST YOURS</p>
        <h1 id="checkout-heading">Checkout.</h1>
        <p>Secure checkout for the good stuff.</p>
      </section>

      <section className="card-surface" aria-label="Checkout form">
        <form id="checkout-form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>01 Shipping details</legend>

            <div className="form-field">
              <label htmlFor="checkout-email">Email</label>
              <input
                ref={fieldRefs.email}
                id="checkout-email"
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
              <label htmlFor="checkout-name">Full name</label>
              <input
                ref={fieldRefs.fullName}
                id="checkout-name"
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
              <label htmlFor="checkout-address">Address</label>
              <input
                ref={fieldRefs.address}
                id="checkout-address"
                name="address"
                type="text"
                placeholder="Street address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getFieldClass('address')}
                aria-invalid={errors.address ? 'true' : undefined}
                required
              />
              {errors.address ? (
                <p className="field-error" role="alert">
                  {errors.address}
                </p>
              ) : null}
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="checkout-city">City</label>
                <input
                  ref={fieldRefs.city}
                  id="checkout-city"
                  name="city"
                  type="text"
                  placeholder="City"
                  value={values.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={getFieldClass('city')}
                  aria-invalid={errors.city ? 'true' : undefined}
                  required
                />
                {errors.city ? (
                  <p className="field-error" role="alert">
                    {errors.city}
                  </p>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-postal">Postal code</label>
                <input
                  ref={fieldRefs.postalCode}
                  id="checkout-postal"
                  name="postalCode"
                  type="text"
                  placeholder="ZIP / postal code"
                  value={values.postalCode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={getFieldClass('postalCode')}
                  aria-invalid={errors.postalCode ? 'true' : undefined}
                  required
                />
                {errors.postalCode ? (
                  <p className="field-error" role="alert">
                    {errors.postalCode}
                  </p>
                ) : null}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>02 Payment</legend>

            <div className="form-field">
              <label htmlFor="checkout-card">Card details</label>
              <input
                ref={fieldRefs.cardDetails}
                id="checkout-card"
                name="cardDetails"
                type="text"
                inputMode="numeric"
                placeholder="Card number"
                value={values.cardDetails}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getFieldClass('cardDetails')}
                aria-invalid={errors.cardDetails ? 'true' : undefined}
                required
              />
              {errors.cardDetails ? (
                <p className="field-error" role="alert">
                  {errors.cardDetails}
                </p>
              ) : null}
            </div>
          </fieldset>
        </form>
      </section>

      <aside className="card-blush" aria-labelledby="your-order-heading">
        <h2 id="your-order-heading">Your order</h2>

        <dl className="summary-list">
          {cart.length > 0 ? (
            cart.map((item, index) => (
              <div key={`${item.id}-${index}`} style={{ display: 'contents' }}>
                <dt>
                  {item.name} × {item.qty}
                </dt>
                <dd>{formatMoney(item.price * item.qty)}</dd>
              </div>
            ))
          ) : (
            <div style={{ display: 'contents' }}>
              <dt>No items in cart</dt>
              <dd>$0.00</dd>
            </div>
          )}

          <dt>Shipping</dt>
          <dd>{shipping === 0 ? 'Free' : formatMoney(shipping)}</dd>

          <dt>Total</dt>
          <dd>{formatMoney(total)}</dd>
        </dl>

        <button className="btn-primary" type="submit" form="checkout-form">
          Confirm order ↗
        </button>

        <p className="checkout-legal-note">
          By placing your order, you agree to our <Link to="/terms">terms</Link> and{' '}
          <Link to="/privacy">privacy policy</Link>.
        </p>
      </aside>
    </main>
  );
}

export default Checkoutpage;
