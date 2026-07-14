"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { CONTACT_INFO } from "@/constants";

interface FormState {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  course?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email format is invalid.";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone)) {
      tempErrors.phone = "Invalid phone number format.";
    }

    if (!formData.course.trim()) {
      tempErrors.course = "Course / Research area is required.";
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitSuccess(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", phone: "", course: "", message: "" });
      } else {
        setSubmitSuccess(false);
      }
    } catch (err) {
      setSubmitSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const googleMapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.967784833215!2d77.61803777592472!3d12.97390771482937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1680d22320b9%3A0x6bba84b904d9c490!2sPremium%20Plaza!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin";

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-3 py-1 rounded bg-white border border-slate-200 text-primary-navy font-bold tracking-widest text-xs uppercase mb-4 shadow-sm">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary-navy mb-6">
            Start Your Consultation
          </h2>
          <p className="text-base text-text-secondary leading-relaxed font-medium">
            Ready to elevate your PhD research or master&apos;s project? Submit your inquiry, and our panel specialists will reach out to you within 24 hours.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-7xl mx-auto items-stretch">
          
          {/* Left Column: Form Card */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white border border-slate-100 p-8 sm:p-10 rounded-2xl flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-extrabold text-primary-navy text-left mb-8 border-b border-slate-100 pb-6">
                  Send a Message
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="name" className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-primary-navy focus:outline-none focus:border-pastel-cyan focus:ring-4 focus:ring-pastel-cyan/10 transition-all"
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span className="text-xs text-rose-500 mt-1 font-semibold">{errors.name}</span>}
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="email" className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-primary-navy focus:outline-none focus:border-pastel-cyan focus:ring-4 focus:ring-pastel-cyan/10 transition-all"
                      placeholder="e.g. name@university.edu"
                    />
                    {errors.email && <span className="text-xs text-rose-500 mt-1 font-semibold">{errors.email}</span>}
                  </div>

                  <div className="flex flex-col gap-2 text-left">
                    <label htmlFor="phone" className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-primary-navy focus:outline-none focus:border-pastel-cyan focus:ring-4 focus:ring-pastel-cyan/10 transition-all"
                      placeholder="e.g. +91 98765 43210"
                    />
                    {errors.phone && <span className="text-xs text-rose-500 mt-1 font-semibold">{errors.phone}</span>}
                  </div>
                </div>

                {/* Course/Research Area */}
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="course" className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                    Course / Research Topic
                  </label>
                  <input
                    type="text"
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-primary-navy focus:outline-none focus:border-pastel-cyan focus:ring-4 focus:ring-pastel-cyan/10 transition-all"
                    placeholder="e.g. PhD in IoT Security / M.Tech AI Project"
                  />
                  {errors.course && <span className="text-xs text-rose-500 mt-1 font-semibold">{errors.course}</span>}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2 text-left">
                  <label htmlFor="message" className="text-[11px] font-bold uppercase tracking-widest text-text-secondary">
                    Message Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-primary-navy focus:outline-none focus:border-pastel-cyan focus:ring-4 focus:ring-pastel-cyan/10 transition-all resize-none"
                    placeholder="Describe your research requirements or paper details..."
                  />
                  {errors.message && <span className="text-xs text-rose-500 mt-1 font-semibold">{errors.message}</span>}
                </div>

                {/* Submit button */}
                <div className="pt-4 text-left">
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full sm:w-auto flex gap-2 items-center justify-center bg-primary-navy text-white hover:bg-primary-navy-light px-8 py-4 rounded-lg font-bold"
                    isLoading={isSubmitting}
                  >
                    <Send size={18} />
                    Submit Inquiry
                  </Button>
                </div>

                {/* Feedback */}
                {submitSuccess === true && (
                  <div className="p-4 bg-pastel-green/20 border border-pastel-green text-primary-navy text-sm font-semibold rounded-lg text-left mt-4">
                    Inquiry submitted successfully! Our expert panel will contact you shortly.
                  </div>
                )}
                {submitSuccess === false && (
                  <div className="p-4 bg-rose-500/10 border border-rose-500 text-rose-600 text-sm font-semibold rounded-lg text-left mt-4">
                    Failed to submit request. Please check your network connection and try again.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Right Column: Address Details & Google Map */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
            <div className="bg-pastel-blue/30 border border-pastel-blue/50 p-8 rounded-2xl flex flex-col gap-8 text-left shadow-sm">
              <h3 className="text-xl font-extrabold text-primary-navy mb-2 border-b border-primary-navy/10 pb-4">
                Corporate Office
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 text-primary-navy shadow-sm">
                    <MapPin size={20} />
                  </div>
                  <div className="pt-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Address</h4>
                    <p className="text-sm text-primary-navy font-bold mt-1 leading-relaxed">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 text-primary-navy shadow-sm">
                    <Phone size={20} />
                  </div>
                  <div className="pt-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Phone</h4>
                    <p className="text-sm text-primary-navy font-bold mt-1">
                      <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`} className="hover:text-primary-navy-light transition-colors">
                        {CONTACT_INFO.phone}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 text-primary-navy shadow-sm">
                    <Mail size={20} />
                  </div>
                  <div className="pt-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-secondary">Email</h4>
                    <p className="text-sm text-primary-navy font-bold mt-1">
                      <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary-navy-light transition-colors">
                        {CONTACT_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`} className="flex-1">
                  <Button variant="outline" className="w-full flex gap-2 items-center justify-center font-bold border-primary-navy text-primary-navy hover:bg-primary-navy hover:text-white bg-white rounded-lg">
                    <Phone size={16} />
                    Call Now
                  </Button>
                </a>
                
                <a
                  href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, "")}?text=Hi,%20I'm%20interested%20in%20academic%20consultancy%20guidance`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="secondary" className="w-full bg-[#25D366] border-[#25D366] text-white hover:bg-[#128C7E] flex gap-2 items-center justify-center font-bold rounded-lg shadow-md shadow-[#25D366]/20">
                    <MessageCircle size={16} />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="flex-1 min-h-[250px] rounded-2xl overflow-hidden shadow-md relative border border-slate-200">
              <iframe
                title="Google Map Location"
                src={googleMapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full filter saturate-50 opacity-90 hover:opacity-100 hover:saturate-100 transition-all duration-300"
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};
export default Contact;
