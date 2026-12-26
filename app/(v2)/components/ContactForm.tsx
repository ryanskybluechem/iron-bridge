const ArrowLg = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14">
    <path
      d="M2 7h10M8 3l4 4-4 4"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * The free-review form. Posts to FormSubmit, which relays the submission
 * as email to the address in the action URL and returns the visitor to
 * /contact/thanks. FormSubmit sends a one-time activation email to that
 * address on the first real submission; until someone clicks the link in
 * it, nothing is delivered.
 */
export default function ContactForm() {
  return (
            <form
              className="cta-form"
              action="https://formsubmit.co/dyoung@ironbridgesolution.com"
              method="POST"
            >
              <input type="hidden" name="_subject" value="New free review request from ironbridgesolution.com" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value="https://www.ironbridgesolution.com/contact/thanks"
              />
              {/* honeypot: bots fill it, people never see it */}
              <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
              <div className="cta-form-head">
                <span className="cta-form-tag">Free initial review</span>
                <span className="cta-form-meta">We reply within two business days</span>
              </div>
              <div className="form-row">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" type="text" name="Name" placeholder="Jane Doe" autoComplete="name" required />
              </div>
              <div className="form-row">
                <label htmlFor="contact-email">Business email</label>
                <input id="contact-email" type="email" name="Email" placeholder="jane@business.com" autoComplete="email" required />
              </div>
              <div className="form-row">
                <label htmlFor="contact-income">Projected income this year</label>
                <select id="contact-income" name="Projected income" defaultValue="" required>
                  <option value="" disabled>
                    Select a range
                  </option>
                  <option>Under $500K</option>
                  <option>$500K to $1M</option>
                  <option>$1M to $5M</option>
                  <option>$5M+</option>
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="contact-driver">What is driving the tax bill</label>
                <textarea id="contact-driver" name="Driving the tax bill" rows={3} placeholder="Entities, property, a sale, or you are not sure yet" />
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                Request your free review
                <ArrowLg />
              </button>
              <div className="form-fineprint">
                By submitting, you agree to be contacted about your inquiry. We
                do not sell contact data.
              </div>
            </form>
  );
}
