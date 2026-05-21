import Link from "next/link";
import { Lock, ShieldCheck, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--background)] pt-20 pb-10 border-t border-[var(--border-color)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="#home" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-lg flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <Globe size={18} />
              </div>
              <span className="text-2xl font-black text-[var(--heading-color)] tracking-tight">
                RealPlanet<span className="text-[var(--primary)]">AI</span>.
              </span>
            </Link>
            <p className="text-[var(--foreground)] text-lg mb-6 max-w-sm">
              Automate work. Amplify growth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex items-center justify-center text-[var(--foreground)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex items-center justify-center text-[var(--foreground)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-[var(--heading-color)] mb-6 uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-4 text-[var(--foreground)]">
              <li><Link href="#services" className="hover:text-[var(--primary)] transition-colors">Services</Link></li>
              <li><Link href="#case-studies" className="hover:text-[var(--primary)] transition-colors">Case Studies</Link></li>
              <li><Link href="#pricing" className="hover:text-[var(--primary)] transition-colors">Pricing</Link></li>
              <li><Link href="#contact" className="hover:text-[var(--primary)] transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[var(--heading-color)] mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4 text-[var(--foreground)]">
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--foreground)] text-sm">
            &copy; {new Date().getFullYear()} RealPlanet AI. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[var(--foreground)] text-xs font-semibold px-3 py-1.5 rounded-md bg-[var(--card-bg)] border border-[var(--border-color)]">
              <Lock size={14} className="text-[var(--accent)]" /> 256-bit SSL Secure
            </div>
            <div className="flex items-center gap-1.5 text-[var(--foreground)] text-xs font-semibold px-3 py-1.5 rounded-md bg-[var(--card-bg)] border border-[var(--border-color)]">
              <ShieldCheck size={14} className="text-[var(--primary)]" /> Privacy Protected
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
