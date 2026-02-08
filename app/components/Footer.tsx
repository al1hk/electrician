"use client"
import SectionShell from "./SectionShell";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#f7efe4] py-10">
      <SectionShell>
        <div className="grid grid-cols-[1.2fr_0.9fr_0.9fr_0.9fr] gap-10 border-t border-[#2b1717]/15 pt-8">
          <div>
            <div className="text-[14px] font-semibold tracking-[0.16em] text-[#2b1717]">
              FIXORA.
            </div>
            <div className="mt-4 text-[12px] leading-5 text-[#2b1717]/70">
              info@fixora.com
              <br />
              +(990) 326 435 343
            </div>
          </div>

          <div>
            <div className="text-[12px] font-semibold text-[#2b1717]">Company</div>
            <div className="mt-3 space-y-2 text-[11px] text-[#2b1717]/70">
              <a className="block hover:text-[#2b1717]" href="#home">
                About Fixora
              </a>
              <a className="block hover:text-[#2b1717]" href="#services">
                Service Areas
              </a>
              <a className="block hover:text-[#2b1717]" href="#solutions">
                How it Works
              </a>
            </div>
          </div>

          <div>
            <div className="text-[12px] font-semibold text-[#2b1717]">Service</div>
            <div className="mt-3 space-y-2 text-[11px] text-[#2b1717]/70">
              <a className="block hover:text-[#2b1717]" href="#services">
                Repair & Maintenance
              </a>
              <a className="block hover:text-[#2b1717]" href="#services">
                Gardening & Landscaping
              </a>
              <a className="block hover:text-[#2b1717]" href="#services">
                Painting & Renovation
              </a>
            </div>
          </div>

          <div>
            <div className="text-[12px] font-semibold text-[#2b1717]">Quick Links</div>
            <div className="mt-3 space-y-2 text-[11px] text-[#2b1717]/70">
              <a className="block hover:text-[#2b1717]" href="#contact">
                Book a Service
              </a>
              <a className="block hover:text-[#2b1717]" href="#services">
                Pricing Plans
              </a>
              <a className="block hover:text-[#2b1717]" href="#services">
                Service FAQs
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#2b1717]/15 pt-6 text-[10px] text-[#2b1717]/55">
          <div>© All right reserved. Pix Studio - 2025</div>
          <div className="flex items-center gap-4">
            <a href="#">Privacy and policy</a>
            <a href="#">Terms & Condition</a>
          </div>
        </div>
      </SectionShell>
    </footer>
  );
}
