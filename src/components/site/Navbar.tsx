import { navLinks } from '../../content/siteContent';

export default function Navbar() {
    return (
        <nav aria-label="Huvudnavigation" className="bg-brand-brown text-contrast-white py-4 sticky top-0 z-50 shadow-lg">
            <div className="max-w-content-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm md:text-base font-medium tracking-wider">
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className="rounded-full px-2 py-1 hover:text-brand-orange transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-brown"
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
