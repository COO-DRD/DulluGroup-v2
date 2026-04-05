import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, Check } from 'lucide-react';
import MainNav from '../components/MainNav';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 2000));

    setSending(false);
    setSent(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <>
      <MainNav />
      <div className="min-h-screen py-20 px-6 pt-32">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h1 className="font-display text-[clamp(3rem,8vw,6rem)] text-bean pressed-ink mb-6">
              Contact Us
            </h1>
            <p className="font-body text-lg text-bean-2 max-w-2xl">
              Direct line to The Dullu Group. For inquiries about diagnostics, partnerships, 
              workshops, or general questions about Ubuntu OS.
            </p>
            <div className="h-[1px] bg-cognac mt-8" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Email */}
              <div className="bg-parchment-2 border border-bean rounded-sm p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cognac-light rounded-sm flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-cognac" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-bean mb-2">Email</h3>
                    <a
                      href="mailto:hello@dullugroup.co.ke"
                      className="font-body text-cognac hover:underline text-lg"
                    >
                      hello@dullugroup.co.ke
                    </a>
                    <p className="font-system text-[0.6rem] text-bean-muted mt-2">
                      Primary contact for all inquiries
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-parchment-2 border border-bean rounded-sm p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cognac-light rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-cognac" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-bean mb-2">Location</h3>
                    <p className="font-body text-bean-2">
                      Nairobi, Kenya
                    </p>
                    <p className="font-system text-[0.6rem] text-bean-muted mt-2">
                      East Africa Time (GMT+3)
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-cognac-light border border-cognac rounded-sm p-6">
                <h3 className="font-display text-lg text-bean mb-3">Response Time</h3>
                <p className="font-body text-sm text-bean-2 mb-4">
                  We respond to all inquiries within 48 hours during business days. 
                  For diagnostic bookings and urgent matters, expect a response within 24 hours.
                </p>
                <p className="font-system text-[0.6rem] text-bean-muted">
                  Business hours: Monday - Friday, 9:00 AM - 6:00 PM EAT
                </p>
              </div>

              {/* Specific Contacts */}
              <div className="space-y-4">
                <h3 className="font-display text-xl text-bean">Specific Inquiries</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Diagnostics & Consulting', email: 'studio@dullugroup.co.ke' },
                    { label: 'Partnerships', email: 'partnerships@dullugroup.co.ke' },
                    { label: 'Media & Press', email: 'media@dullugroup.co.ke' },
                    { label: 'Technical Support', email: 'support@dullugroup.co.ke' },
                  ].map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-system text-[0.65rem] text-bean-muted">
                        {item.label}
                      </span>
                      <a
                        href={`mailto:${item.email}`}
                        className="font-system text-[0.65rem] text-cognac hover:underline"
                      >
                        {item.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-parchment-2 border border-bean rounded-sm p-8">
                <h2 className="font-display text-2xl text-bean mb-6">Send a Message</h2>

                {!sent ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                        YOUR NAME
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full bg-parchment border border-bean px-4 py-3 text-bean font-body focus:outline-none focus:border-cognac transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="w-full bg-parchment border border-bean px-4 py-3 text-bean font-body focus:outline-none focus:border-cognac transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                        SUBJECT
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="w-full bg-parchment border border-bean px-4 py-3 text-bean font-body focus:outline-none focus:border-cognac transition-colors"
                      >
                        <option value="">Select a subject</option>
                        <option value="diagnostic">Diagnostic Inquiry</option>
                        <option value="workshop">Workshop/Training</option>
                        <option value="partnership">Partnership</option>
                        <option value="media">Media/Press</option>
                        <option value="general">General Inquiry</option>
                        <option value="support">Technical Support</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                        MESSAGE
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={6}
                        className="w-full bg-parchment border border-bean px-4 py-3 text-bean font-body focus:outline-none focus:border-cognac transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full bg-cognac text-parchment py-3 rounded-sm font-display text-lg hover:bg-bean transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {sending ? (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-parchment border-t-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="font-system text-[0.6rem] text-bean-muted text-center">
                      By submitting this form, you agree to our privacy policy and terms of service.
                    </p>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-cognac rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-parchment" />
                    </div>
                    <h3 className="font-display text-2xl text-bean mb-3">Message Sent</h3>
                    <p className="font-body text-bean-2">
                      Thank you for reaching out. We'll respond within 48 hours.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>

          {/* FAQ Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="font-body text-bean-2 mb-4">
              Looking for quick answers? Check our frequently asked questions.
            </p>
            <button className="font-display text-cognac hover:underline text-lg">
              View FAQ →
            </button>
          </motion.div>
        </div>
      </div>
    </>
  );
}