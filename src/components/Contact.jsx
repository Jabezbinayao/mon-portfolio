import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Send } from 'lucide-react';
import { contactData } from '../data/content';
import Icon from './Icon';

const iconNameById = {
  name: 'user',
  email: 'email',
  phone: 'phone',
  address: 'location',
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const emailItem = contactData.details.find((d) => d.id === 'email');
  const emailAddress = emailItem ? emailItem.value : 'jabez.binayao@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
    const mailBody = encodeURIComponent(bodyLines);
    window.location.href = `mailto:${emailAddress}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t-2 border-[#2D3142] bg-[#2D3142] py-16 text-white sm:py-24"
    >
      <div aria-hidden="true" className="halftone-bg-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border-2 border-white bg-[#1A5FD7] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white shadow-[3px_3px_0_#F26327]">
            {contactData.sectionTag}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {contactData.heading}
          </h2>
          <p className="mt-3 text-base text-[#BFC0C0] sm:text-lg">
            {contactData.subheading}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-10 grid gap-8 lg:grid-cols-12"
        >
          {/* Contact Details Cards */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
            {contactData.details.map((item, idx) => {
              const iconName = iconNameById[item.id] || 'email';
              const isBlue = idx % 2 === 1;
              return (
                <div
                  key={item.id}
                  className={`pop-card flex flex-col justify-between rounded-2xl border-2 border-[#2D3142] bg-white p-5 text-[#2D3142] ${
                    isBlue ? 'shadow-[5px_5px_0_#1A5FD7]' : 'shadow-[5px_5px_0_#F26327]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Icon name={iconName} size={42} />

                      {item.id === 'email' && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 rounded-md border border-[#2D3142] bg-[#F8F9FA] px-2.5 py-1 font-mono text-xs font-bold text-[#2D3142] transition-colors hover:bg-[#F26327] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-[#2D3142]/70">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block break-words font-display text-base font-extrabold text-[#1A5FD7] underline decoration-2 underline-offset-4 hover:text-[#2D3142] sm:text-lg"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-base font-extrabold text-[#2D3142] sm:text-lg">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mailto Quick Compose Card */}
          <form
            onSubmit={handleMailtoSubmit}
            className="min-w-0 rounded-2xl border-2 border-[#2D3142] bg-white p-6 text-[#2D3142] shadow-[6px_6px_0_#F26327] lg:col-span-5"
          >
            <h3 className="font-display text-xl font-extrabold text-[#2D3142]">
              Send a Quick Message
            </h3>
            <p className="mt-1 text-xs text-[#2D3142]/75 sm:text-sm">
              Opens your default email app addressed to {emailAddress}.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#2D3142]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-lg border-2 border-[#2D3142] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#2D3142] placeholder:text-[#2D3142]/45 focus:border-[#1A5FD7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#2D3142]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration Inquiry"
                  className="mt-1.5 w-full rounded-lg border-2 border-[#2D3142] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#2D3142] placeholder:text-[#2D3142]/45 focus:border-[#1A5FD7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#2D3142]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Rimond, I'd love to chat about..."
                  className="mt-1.5 w-full resize-none rounded-lg border-2 border-[#2D3142] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#2D3142] placeholder:text-[#2D3142]/45 focus:border-[#1A5FD7] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="pop-btn inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#2D3142] bg-[#F26327] px-5 py-3 text-base font-extrabold text-[#2D3142] shadow-[4px_4px_0_#2D3142] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FD7]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
