import { useState } from "react";
import { contactConfig } from "../content_option";

interface FormData {
  email: string;
  name: string;
  message: string;
  loading: boolean;
  show: boolean;
  alertmessage: string;
  variant: "success" | "danger" | "";
}

export default function Contact() {
  const [formData, setFormdata] = useState<FormData>({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormdata((prev) => ({ ...prev, loading: true }));

    setTimeout(() => {
      setFormdata((prev) => ({
        ...prev,
        loading: false,
        alertmessage: "Message sent! Thank you for reaching out.",
        variant: "success",
        show: true,
      }));
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormdata((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="contact-header">
      <div className="container">
        <div className="row mb-5 mt-3 pt-md-3">
          <div className="col-lg-8">
            <h1 className="display-4 mb-4">Contact</h1>
            <hr className="t_border my-4" />
          </div>
        </div>

        <div className="row" style={{ gap: "2rem" }}>
          <div className="col-lg-5">
            <div className="sec_sp">
              <p style={{ textTransform: "uppercase", fontWeight: 700, letterSpacing: "2px", fontSize: "14px" }}>
                Say Hello !
              </p>
              <a
                href={`mailto:${contactConfig.YOUR_EMAIL}`}
                style={{ fontSize: "1.25rem", display: "block", marginBottom: "0.5rem" }}
              >
                {contactConfig.YOUR_EMAIL}
              </a>
              <a
                href={`tel:${contactConfig.YOUR_FONE}`}
                style={{ fontSize: "1.25rem", display: "block" }}
              >
                {contactConfig.YOUR_FONE}
              </a>
            </div>
          </div>

          <div className="col-lg-7">
            {formData.show && (
              <div className={`co_alert ${formData.variant}`} style={{ marginBottom: "1rem" }}>
                {formData.alertmessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name *"
                className="contact__Input"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                placeholder="Your Email *"
                className="contact__Input"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                placeholder="Your Message *"
                className="contact__Input"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                style={{ minHeight: "150px", resize: "vertical" }}
              />
              <button
                type="submit"
                className="ac_btn"
                disabled={formData.loading}
                style={{ marginTop: "1rem" }}
              >
                {formData.loading ? "Sending..." : "Send"}
                <div className="ring one"></div>
                <div className="ring two"></div>
                <div className="ring three"></div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
