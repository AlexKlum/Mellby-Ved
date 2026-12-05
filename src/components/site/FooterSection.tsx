import { Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo } from '../../content/siteContent';

const footerContent = {
    heading: 'Kontakta oss',
    copyright: 'Mellby Ved. Alla rättigheter förbehållna.'
};

export default function FooterSection() {
    return (
        <footer className="bg-brand-brown text-contrast-white py-16 shadow-inner">
            <div className="max-w-content-lg mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-serif font-bold mb-8 tracking-tight">{footerContent.heading}</h2>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-24">
                        <div className="flex flex-col items-center gap-2 mt-5">
                            <div className="bg-white/10 p-4 rounded-2xl mb-2 shadow-md">
                                <MapPin size={24} />
                            </div>
                            <h4 className="font-bold">Adress</h4>
                            <p className="text-white/80 text-base md:text-sm text-center">
                                {contactInfo.addressLines[0]}
                                <br />
                                {contactInfo.addressLines[1]}
                            </p>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="bg-white/10 p-4 rounded-2xl mb-2 shadow-md">
                                <Phone size={24} />
                            </div>
                            <h4 className="font-bold">Telefon</h4>
                            <a href={contactInfo.phoneHref} className="text-white/80 text-base md:text-sm hover:text-contrast-white transition-colors">
                                {contactInfo.phoneDisplay}
                            </a>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="bg-white/10 p-4 rounded-2xl mb-2 shadow-md">
                                <Mail size={24} />
                            </div>
                            <h4 className="font-bold">E-post</h4>
                            <a href={`mailto:${contactInfo.mail}`} className="text-white/80 text-base md:text-sm hover:text-contrast-white transition-colors">
                                {contactInfo.mail}
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 text-center text-white/80 text-base md:text-sm">
                    <p>
                        © {new Date().getFullYear()} {footerContent.copyright}
                    </p>
                </div>
            </div>
        </footer>
    );
}
