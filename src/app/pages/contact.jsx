'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import SectionLabel from '@/components/SectionLabel';
import { healthcareUnits, iimsData } from '@/data/iimsData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    unit: healthcareUnits[0]?.title || '24x7 Emergency Service',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <SectionLabel>GET IN TOUCH</SectionLabel>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">
              Contact {iimsData.shortName}
            </h1>
            <p className="text-sm sm:text-base text-body leading-relaxed">
              Reach out for consultations, diagnostic inquiries, or department guidance.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-alt p-6 space-y-4 text-sm text-body">
            <div className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-accent shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink">Phone</p>
                <p className="mt-0.5">{iimsData.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-accent shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink">Email</p>
                <p className="mt-0.5">{iimsData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink">Location</p>
                <p className="mt-0.5">{iimsData.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-accent shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink">Hours</p>
                <p className="mt-0.5">{iimsData.hours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-2xs">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-secondary mx-auto" />
                <h2 className="text-xl font-bold text-ink">Inquiry Received</h2>
                <p className="text-sm text-body max-w-md mx-auto">
                  Thank you, {formData.name || 'Visitor'}. Our team will follow up regarding{' '}
                  <span className="font-semibold text-primary">{formData.unit}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      unit: healthcareUnits[0]?.title || '24x7 Emergency Service',
                      message: '',
                    });
                  }}
                  className="mt-2 inline-flex items-center justify-center rounded-lg border border-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary hover:bg-secondary-soft"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-line bg-surface-alt/50 px-4 py-2.5 text-sm text-body focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="w-full rounded-lg border border-line bg-surface-alt/50 px-4 py-2.5 text-sm text-body focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Healthcare Unit / Department
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full rounded-lg border border-line bg-surface-alt/50 px-4 py-2.5 text-sm text-body focus:border-primary focus:outline-none"
                  >
                    {healthcareUnits.map((u) => (
                      <option key={u.slug} value={u.title}>
                        {u.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we assist you?"
                    className="w-full rounded-lg border border-line bg-surface-alt/50 px-4 py-2.5 text-sm text-body focus:border-primary focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-accent-dark transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}