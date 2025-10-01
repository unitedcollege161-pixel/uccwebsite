"use client";

import React, { useState } from "react";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";

function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Input handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    validateField(e.target.name, e.target.value);
  };

  // Field validation
  const validateField = (name: string, value: string) => {
    let error = "";
    switch (name) {
      case "firstName":
        error = value.trim() === "" ? "First name is required." : "";
        break;
      case "lastName":
        error = value.trim() === "" ? "Last name is required." : "";
        break;
      case "email":
        error = /\S+@\S+\.\S+/.test(value) ? "" : "Enter a valid email.";
        break;
      case "subject":
        error = value.trim() === "" ? "Subject is required." : "";
        break;
      case "message":
        error =
          value.trim().length < 10
            ? "Message should be at least 10 characters."
            : "";
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const isFormValid =
    Object.values(errors).every((e) => e === "") &&
    Object.values(formData).every((v) => v.trim() !== "");

  // Submit handler
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isFormValid) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    setLoading(true);
    toast.loading("Sending your message...");

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formData,
        process.env.NEXT_PUBLIC_EMAILJS_USER_ID
      )
      .then(() => {
        toast.dismiss();
        toast.success("Message sent successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          subject: "",
          message: "",
        });
        setErrors({
          firstName: "",
          lastName: "",
          email: "",
          subject: "",
          message: "",
        });
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        toast.dismiss();
        toast.error("Something went wrong. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className="flex justify-center bg-slate-50 px-4">
      <div className="max-w-4xl w-full text-center">

        <div className="mt-10 bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="input-style w-full"
                  required
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="input-style w-full"
                  required
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                className="input-style w-full"
                required
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="input-style w-full"
                required
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
              )}
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Message (min 10 characters)"
                value={formData.message}
                onChange={handleChange}
                className="input-style w-full h-28 resize-none"
                required
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={!isFormValid || loading}
              className={`w-full py-3 rounded-lg font-semibold transition ${
                isFormValid && !loading
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-400 text-white cursor-not-allowed"
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
