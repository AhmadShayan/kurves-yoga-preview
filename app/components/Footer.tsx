import { business } from "../data";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sage-400 to-sage-700 flex items-center justify-center">
                <span className="font-display text-cream text-xl font-semibold">K</span>
              </div>
              <div>
                <div className="font-display text-2xl text-cream">Kurves</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-cream/60">
                  Yoga & Fitness
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-cream/70 max-w-xs">
              A sanctuary for yoga and mindful fitness in Model Town, Lahore.
              Every body is welcome.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
              Visit
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              {business.address}
              <br />
              {business.hoursSummary}
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
              Connect
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <a href={`tel:${business.phoneIntl}`} className="block hover:text-cream">
                {business.phone}
              </a>
              <a
                href={`https://wa.me/${business.phoneIntl}`}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-cream"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-cream/50">
          <div>&copy; {new Date().getFullYear()} Kurves Yoga & Fitness. All rights reserved.</div>
          <div>
            Site preview designed by{" "}
            <a href="https://ahmasoft.com" className="underline hover:text-cream">
              Ahmasoft
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
