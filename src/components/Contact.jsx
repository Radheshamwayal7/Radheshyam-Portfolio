
import {
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import "./Contact.css";

const CONTACT_EMAIL = "shamwayal7@gmail.com";

const contactLinks = [
  {
    label: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/radheshyam-wayal-203ab3416/",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/___sham.68/",
    icon: FaInstagram,
  },
  {
    label: "GitHub",
    href: "https://github.com/Radheshamwayal7",
    icon: FaGithub,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918806735406",
    icon: FaWhatsapp,
  },
];

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const body = `
Hello Radheshyam,

${message}

From: ${name}
Email: ${email}
`;

    const mailtoLink =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* SECTION HEADER */}
        <div className="contact-header">
          <span className="section-tag">GET IN TOUCH</span>

          <h2>
            Let's Work <span>Together.</span>
          </h2>

          <p>
            Have an opportunity, project idea or just want to
            connect? Feel free to reach out.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="contact-grid">

          {/* LEFT SIDE */}
          <div className="contact-info">

            <div className="contact-intro">
              <h3>Let's connect.</h3>

              <p>
                Open to internships, opportunities,
                collaborations and meaningful connections.
              </p>
            </div>

            {/* SOCIAL ICONS ONLY */}
            <div className="contact-social-icons">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.href}
                    key={item.label}
                    className="contact-social-icon"
                    aria-label={item.label}
                    title={item.label}
                    target={
                      item.label === "Email" ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                  >
                    <Icon size={21} />
                  </a>
                );
              })}
            </div>

            {/* LOCATION */}
            <div className="contact-location">
              <MapPin size={16} />
              <span>Pune, Maharashtra , India</span>
            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-form-card">

            <div className="contact-form-heading">
              <h3>Send Me a Message</h3>
              <p>I'll be happy to hear from you.</p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="contact-form"
            >

              <div className="contact-form-row">

                <div className="contact-field">
                  <label htmlFor="contact-name">
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">
                    Your Email
                  </label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />
                </div>

              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Send Message
                <Send size={16} />
              </button>

              <p className="contact-form-note">
                Your email application will open with your
                message ready to send.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
