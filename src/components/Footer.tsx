import { Sparkles, Mail, MapPin } from "lucide-react";

const footerLinks = {
  Product: ["Free Reading", "Premium Report", "Mobile App", "Pricing"],
  Resources: ["How It Works", "FAQ", "Blog", "Support"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Refund Policy"],
};

const Footer = () => (
  <footer className="relative border-t border-border/50 bg-muted/30">
    <div className="ornament-line" />

    <div className="container py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">

            <span className="font-display text-xl font-bold text-foreground">
              AI Destiny
            </span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
            Unlock your life's potential with AI-powered astrology, palm reading, and numerology insights.
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <a href="mailto:hello@aidestiny.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" /> hello@aidestiny.com
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Worldwide Access
            </div>
          </div>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-display font-semibold text-sm mb-4 text-foreground">{title}</h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="ornament-line mt-12 mb-8" />
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} AI Destiny Prediction. All rights reserved.
        </p>
        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <span>🔒 SSL Encrypted</span>
          <span>🛡️ GDPR Compliant</span>
          <span>✨ AI Powered</span>
        </div>
      </div>
    </div>
  </footer >
);

export default Footer;
