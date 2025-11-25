import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-[var(--color-primary-black)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[var(--color-white)] mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-[var(--color-primary-orange)] mx-auto mb-6"></div>
          <p className="text-[var(--color-neutral-400)] max-w-2xl mx-auto">
            Ready to capture your moments? Let's discuss your project and create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[var(--color-neutral-900)] p-6 rounded-lg border border-[var(--color-neutral-800)]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[var(--color-primary-orange)]/10 rounded-lg">
                  <Phone className="w-6 h-6 text-[var(--color-primary-orange)]" />
                </div>
                <div>
                  <h4 className="text-[var(--color-white)] mb-2">Phone</h4>
                  <p className="text-[var(--color-neutral-400)]">(602) 555-0123</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-neutral-900)] p-6 rounded-lg border border-[var(--color-neutral-800)]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[var(--color-primary-orange)]/10 rounded-lg">
                  <Mail className="w-6 h-6 text-[var(--color-primary-orange)]" />
                </div>
                <div>
                  <h4 className="text-[var(--color-white)] mb-2">Email</h4>
                  <p className="text-[var(--color-neutral-400)]">contact@jinfinitemedia.com</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-neutral-900)] p-6 rounded-lg border border-[var(--color-neutral-800)]">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[var(--color-primary-orange)]/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-[var(--color-primary-orange)]" />
                </div>
                <div>
                  <h4 className="text-[var(--color-white)] mb-2">Location</h4>
                  <p className="text-[var(--color-neutral-400)]">Phoenix, Arizona</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-neutral-900)] p-6 rounded-lg border border-[var(--color-neutral-800)]">
              <h4 className="text-[var(--color-white)] mb-4">Business Hours</h4>
              <div className="space-y-2 text-[var(--color-neutral-400)]">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>9am - 6pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10am - 4pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>By Appointment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-[var(--color-neutral-900)] p-8 rounded-lg border border-[var(--color-neutral-800)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-[var(--color-neutral-300)] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--color-neutral-800)] border border-[var(--color-neutral-700)] rounded-md text-[var(--color-white)] focus:outline-none focus:border-[var(--color-primary-orange)] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[var(--color-neutral-300)] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--color-neutral-800)] border border-[var(--color-neutral-700)] rounded-md text-[var(--color-white)] focus:outline-none focus:border-[var(--color-primary-orange)] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-[var(--color-neutral-300)] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--color-neutral-800)] border border-[var(--color-neutral-700)] rounded-md text-[var(--color-white)] focus:outline-none focus:border-[var(--color-primary-orange)] transition-colors"
                    placeholder="(602) 555-0123"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-[var(--color-neutral-300)] mb-2">
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--color-neutral-800)] border border-[var(--color-neutral-700)] rounded-md text-[var(--color-white)] focus:outline-none focus:border-[var(--color-primary-orange)] transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="portrait">Portrait Sessions</option>
                    <option value="event">Event Coverage</option>
                    <option value="commercial">Commercial Photography</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-[var(--color-neutral-300)] mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-[var(--color-neutral-800)] border border-[var(--color-neutral-700)] rounded-md text-[var(--color-white)] focus:outline-none focus:border-[var(--color-primary-orange)] transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500 rounded-md">
                  <p className="text-green-500">
                    Thank you for your message! We'll get back to you soon.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[var(--color-primary-orange)] text-[var(--color-white)] px-8 py-3 rounded-md hover:bg-[var(--color-primary-orange-dark)] transition-colors flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
