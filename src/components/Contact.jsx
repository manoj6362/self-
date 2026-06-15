import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import SectionHeader from './ui/SectionHeader';
import portfolioData from '../data/portfolioData';

export default function Contact() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const { email, phone, location, linkedin, github } = portfolioData.personal;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Replace with your actual EmailJS credentials
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
    
    // Simulating API call for now since credentials aren't set
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      formRef.current.reset();
      
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding bg-[var(--color-dark-bg)] relative">
      <div className="container-custom">
        <SectionHeader title="Get In Touch" subtitle="Let's build something amazing together" />

        <div className="flex flex-col lg:flex-row gap-12 mt-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3"
          >
            <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-6">Contact Information</h3>
            <p className="text-[var(--color-dark-muted)] mb-8">
              I'm always open to discussing product design work or partnership opportunities.
            </p>
            
            <div className="space-y-6">
              <a href={`mailto:${email}`} className="flex items-center gap-4 group hover:text-[var(--color-primary)] transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-secondary)] group-hover:scale-110 transition-transform">
                  <FiMail size={20} />
                </div>
                <div>
                  <h4 className="text-sm text-[var(--color-dark-muted)] font-medium">Email</h4>
                  <p className="font-semibold">{email}</p>
                </div>
              </a>
              
              <a href={`tel:${phone}`} className="flex items-center gap-4 group hover:text-[var(--color-primary)] transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-secondary)] group-hover:scale-110 transition-transform">
                  <FiPhone size={20} />
                </div>
                <div>
                  <h4 className="text-sm text-[var(--color-dark-muted)] font-medium">Phone</h4>
                  <p className="font-semibold">{phone}</p>
                </div>
              </a>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-secondary)]">
                  <FiMapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm text-[var(--color-dark-muted)] font-medium">Location</h4>
                  <p className="font-semibold">{location}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[var(--color-dark-border)]">
              <h4 className="font-bold mb-4">Connect with me</h4>
              <div className="flex gap-4">
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:-translate-y-1 hover:text-[#0077b5] hover:shadow-[0_0_15px_rgba(0,119,181,0.5)] transition-all">
                  <FiLinkedin size={18} />
                </a>
                <a href={github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:-translate-y-1 hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all">
                  <FiGithub size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass-strong p-8 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-[var(--color-dark-muted)]">Your Name</label>
                  <input type="text" id="name" name="user_name" required className="form-input" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-[var(--color-dark-muted)]">Your Email</label>
                  <input type="email" id="email" name="user_email" required className="form-input" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium mb-2 text-[var(--color-dark-muted)]">Subject</label>
                <input type="text" id="subject" name="subject" required className="form-input" placeholder="Job Opportunity" />
              </div>
              
              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-[var(--color-dark-muted)]">Message</label>
                <textarea id="message" name="message" required rows="5" className="form-input resize-none" placeholder="Hello Manoj..."></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary w-full md:w-auto justify-center"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <FiSend /> Send Message
                  </span>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="mt-4 p-4 rounded-lg bg-[rgba(0,184,148,0.1)] border border-[rgba(0,184,148,0.3)] text-[var(--color-success)] text-sm font-medium">
                  Thank you! Your message has been sent successfully. I'll get back to you soon.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
