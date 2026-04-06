"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { business } from "../data";

export default function Contact() {
  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    business.googleMapsQuery,
  )}&output=embed`;

  return (
    <section id="contact" className="relative py-28 bg-gradient-to-b from-sand to-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
                Visit the Studio
              </div>
              <h2 className="mt-4 font-display text-5xl lg:text-6xl font-medium text-sage-900 leading-[1.05]">
                Your mat is waiting.
              </h2>
              <p className="mt-5 text-sage-800/80 text-lg leading-relaxed">
                Drop by for a free intro class, or call to book your first
                session. We&apos;ll meet you exactly where you are.
              </p>

              <div className="mt-10 space-y-5">
                <InfoRow
                  icon={<MapPin size={20} />}
                  label="Address"
                  value={business.address}
                />
                <InfoRow
                  icon={<Phone size={20} />}
                  label="Call or WhatsApp"
                  value={business.phone}
                  href={`tel:${business.phoneIntl}`}
                />
                <InfoRow
                  icon={<Clock size={20} />}
                  label="Hours"
                  value={business.hoursSummary}
                />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`tel:${business.phoneIntl}`}
                className="inline-flex items-center gap-3 bg-sage-800 hover:bg-sage-900 text-cream px-7 py-4 rounded-full font-medium shadow-lg shadow-sage-900/20 transition"
              >
                <Phone size={18} />
                Call {business.phone}
              </a>
              <a
                href={`https://wa.me/${business.phoneIntl}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-rose hover:bg-rose/90 text-cream px-7 py-4 rounded-full font-medium shadow-lg shadow-rose/30 transition"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Right — map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-sage-100 min-h-[460px]"
          >
            <iframe
              src={mapsEmbed}
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kurves Yoga & Fitness on Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-sage-100 text-sage-700 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-sage-600">
          {label}
        </div>
        <div className="mt-1 text-lg text-sage-900 font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}
