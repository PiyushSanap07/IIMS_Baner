import SectionLabel from '@/components/SectionLabel';
import { iimsData } from '@/data/iimsData';

export default function ContactPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <SectionLabel>CONNECT WITH US</SectionLabel>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">
            Contact <span className="text-accent">Us</span>
          </h1>
          <p className="text-sm text-body leading-relaxed">
            Have a question about Diagnostics, Pathology, Telemedicine, CSSD, Biomedical services, or Pharmacy? Send a message below.
          </p>

          <div className="rounded-2xl border border-line bg-surface-alt p-5 space-y-2 text-sm">
            <p className="font-bold text-ink">{iimsData.name}</p>
            <p className="text-body">{iimsData.address}</p>
            <p className="text-primary font-semibold">{iimsData.phone}</p>
            <p className="text-primary font-semibold">{iimsData.email}</p>
          </div>

          <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface-alt">
            <img
              src={iimsData.contactImage}
              alt={iimsData.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-extrabold text-ink mb-5">Get in Touch</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full rounded-xl border border-line bg-surface-alt px-4 py-3 text-sm text-ink focus:border-primary focus:bg-surface outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 00000 00000"
                  className="w-full rounded-xl border border-line bg-surface-alt px-4 py-3 text-sm text-ink focus:border-primary focus:bg-surface outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Facility / Department
                </label>
                <select
                  defaultValue=""
                  className="w-full rounded-xl border border-line bg-surface-alt px-4 py-3 text-sm text-ink focus:border-primary focus:bg-surface outline-none"
                >
                  <option value="">General Inquiry</option>
                  <option value="diagnostics">Diagnostics</option>
                  <option value="pathology-histopathology">Pathology &amp; Histopathology</option>
                  <option value="radiology">Radiology</option>
                  <option value="telemedicine">Telemedicine</option>
                  <option value="cssd">CSSD</option>
                  <option value="ambulance-services">Ambulance Services</option>
                  <option value="biomedical-department">Biomedical Department</option>
                  <option value="pharmacy">Pharmacy</option>
                  <option value="cafeteria">Cafeteria</option>
                  <option value="library-teaching-rooms">Library &amp; Teaching Rooms</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                className="w-full rounded-xl border border-line bg-surface-alt px-4 py-3 text-sm text-ink focus:border-primary focus:bg-surface outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto rounded-lg bg-accent px-8 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-accent-dark transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}