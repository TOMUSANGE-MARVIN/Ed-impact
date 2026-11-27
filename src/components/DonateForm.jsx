"use client";

import { useActionState, useState } from "react";
import { submitDonation } from "@/app/(frontend)/donate/actions";

const presets = {
  UGX: [50000, 100000, 250000, 500000],
  USD: [25, 50, 100, 250],
  GBP: [20, 50, 100, 250],
  EUR: [25, 50, 100, 250],
};

const format = (currency, amount) => `${currency} ${Number(amount).toLocaleString("en-US")}`;

const DonateForm = ({ email = "info@edimpactafrica.org" }) => {
  const [state, formAction, pending] = useActionState(submitDonation, null);
  const [currency, setCurrency] = useState("UGX");
  const [frequency, setFrequency] = useState("one-off");
  const [amount, setAmount] = useState(presets.UGX[1]);
  const [custom, setCustom] = useState("");

  const chosenAmount = custom || amount;

  if (state?.ok) {
    return (
      <div className='donate-form donate-form--success' role='status'>
        <div className='donate-form__success-icon'>
          <i className='fa-solid fa-heart' />
        </div>
        <h3>Thank You For Your Generosity</h3>
        <p>
          We&apos;ve received your pledge. A member of our team will be in touch shortly with the details to
          complete your gift. If you have any questions in the meantime, email us at{" "}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className='donate-form'>
      <div className='donate-form__group'>
        <h5>How often would you like to give?</h5>
        <div className='donate-form__chips'>
          {[
            ["one-off", "One-off"],
            ["monthly", "Monthly"],
          ].map(([value, label]) => (
            <button
              type='button'
              key={value}
              className={`donate-form__chip ${frequency === value ? "active" : ""}`}
              onClick={() => setFrequency(value)}
              aria-pressed={frequency === value}
            >
              {label}
            </button>
          ))}
        </div>
        <input type='hidden' name='frequency' value={frequency} />
      </div>

      <div className='donate-form__group'>
        <h5>Choose an amount</h5>
        <div className='donate-form__currency'>
          <label htmlFor='donateCurrency'>Currency</label>
          <select
            id='donateCurrency'
            name='currency'
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value);
              setAmount(presets[e.target.value][1]);
              setCustom("");
            }}
          >
            {Object.keys(presets).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className='donate-form__chips'>
          {presets[currency].map((value) => (
            <button
              type='button'
              key={value}
              className={`donate-form__chip ${!custom && amount === value ? "active" : ""}`}
              onClick={() => {
                setAmount(value);
                setCustom("");
              }}
              aria-pressed={!custom && amount === value}
            >
              {format(currency, value)}
            </button>
          ))}
        </div>
        <div className='donate-form__field'>
          <label htmlFor='donateCustom'>Or enter another amount ({currency})</label>
          <input
            id='donateCustom'
            type='number'
            min='1'
            inputMode='numeric'
            placeholder='Other amount'
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
          />
        </div>
        <input type='hidden' name='amount' value={chosenAmount} />
      </div>

      <div className='donate-form__group'>
        <h5>Your details</h5>
        <div className='row gutter-20'>
          <div className='col-12 col-md-6'>
            <div className='donate-form__field'>
              <label htmlFor='donateFirst'>First name *</label>
              <input id='donateFirst' name='firstName' type='text' required autoComplete='given-name' />
            </div>
          </div>
          <div className='col-12 col-md-6'>
            <div className='donate-form__field'>
              <label htmlFor='donateLast'>Last name *</label>
              <input id='donateLast' name='lastName' type='text' required autoComplete='family-name' />
            </div>
          </div>
          <div className='col-12 col-md-6'>
            <div className='donate-form__field'>
              <label htmlFor='donateEmail'>Email *</label>
              <input id='donateEmail' name='email' type='email' required autoComplete='email' />
            </div>
          </div>
          <div className='col-12 col-md-6'>
            <div className='donate-form__field'>
              <label htmlFor='donatePhone'>Phone</label>
              <input id='donatePhone' name='phone' type='tel' autoComplete='tel' />
            </div>
          </div>
          <div className='col-12'>
            <div className='donate-form__field'>
              <label htmlFor='donateOrg'>Organisation (optional)</label>
              <input id='donateOrg' name='organisation' type='text' autoComplete='organization' />
            </div>
          </div>
          <div className='col-12'>
            <div className='donate-form__field'>
              <label htmlFor='donateMessage'>Message (optional)</label>
              <textarea id='donateMessage' name='message' rows={4} placeholder='Anything you would like us to know?' />
            </div>
          </div>
        </div>
        {/* Honeypot for bots: hidden from people and screen readers */}
        <div className='donate-form__hp' aria-hidden='true'>
          <label htmlFor='donateWebsite'>Website</label>
          <input id='donateWebsite' name='website' type='text' tabIndex={-1} autoComplete='off' />
        </div>
      </div>

      {state?.error && (
        <p className='donate-form__error' role='alert'>
          {state.error}
        </p>
      )}

      <div className='donate-form__submit'>
        <button type='submit' className='btn--primary' disabled={pending}>
          {pending ? "Sending..." : `Donate ${chosenAmount ? format(currency, chosenAmount) : ""}`}{" "}
          <i className='fa-solid fa-heart' />
        </button>
        <p className='donate-form__note'>
          Submitting this form records your pledge. Our team will contact you with the details to complete your
          gift securely.
        </p>
      </div>
    </form>
  );
};

export default DonateForm;
