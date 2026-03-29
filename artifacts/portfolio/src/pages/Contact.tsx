import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { contactConfig } from "../content_option";

interface FormState {
  name: string;
  email: string;
  message: string;
  loading: boolean;
  show: boolean;
  alertmessage: string;
  variant: "success" | "danger" | "";
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState((prev) => ({ ...prev, loading: true, show: false }));

    emailjs
      .send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        {
          user_name: state.name,
          from_name: state.email,
          to_name: contactConfig.YOUR_EMAIL,
          message: state.message,
        },
        contactConfig.YOUR_USER_ID
      )
      .then(() => {
        setState({
          name: "",
          email: "",
          message: "",
          loading: false,
          alertmessage: "تم إرسال رسالتك بنجاح!",
          variant: "success",
          show: true,
        });
      })
      .catch(() => {
        setState((prev) => ({
          ...prev,
          loading: false,
          alertmessage: "حدث خطأ أثناء الإرسال، حاول مرة أخرى.",
          variant: "danger",
          show: true,
        }));
      });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
                Say Hello!
              </p>
              <a
                href={`mailto:${contactConfig.YOUR_EMAIL}`}
                style={{ fontSize: "1.1rem", display: "block", marginBottom: "0.5rem" }}
              >
                {contactConfig.YOUR_EMAIL}
              </a>
              <a
                href={`tel:${contactConfig.YOUR_FONE}`}
                style={{ fontSize: "1.1rem", display: "block" }}
              >
                {contactConfig.YOUR_FONE}
              </a>
            </div>
          </div>

          <div className="col-lg-7">
            {state.show && (
              <div className={`co_alert ${state.variant}`}>
                {state.alertmessage}
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                className="contact__Input"
                value={state.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                className="contact__Input"
                value={state.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message *"
                className="contact__Input"
                value={state.message}
                onChange={handleChange}
                required
                style={{ minHeight: "150px", resize: "vertical" }}
              />
              <button
                type="submit"
                className="ac_btn"
                disabled={state.loading}
                style={{ marginTop: "1rem" }}
              >
                {state.loading ? "Sending..." : "Send Message"}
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
