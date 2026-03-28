"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import LegalSection from '@/components/legal/LegalSection';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

export default function ContactPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarStyleApple
            navItems={[
              { name: "Home", id: "/" },
              { name: "Services", id: "/services" },
              { name: "About", id: "/about" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Digital Thikana"
          />
        </div>

        <div id="contact-inner" data-section="contact-inner">
            <ContactCenter
            useInvertedBackground={false}
            background={{
              variant: "gradient-bars"
            }}
            tag="Get in Touch"
            title="Contact Us"
            description="Visit us at Durga Nagar, Tajganj, Agra or call us at 09927615468. Open 24 Hours."
          />
        </div>

        <div id="legal" data-section="legal">
            <LegalSection
            layout="section"
            title="Terms & Privacy"
            sections={[
              {
                heading: "Our Promise",                content: [{ heading: "Our Promise", content: "We value your privacy and data security." }]
              }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
            <FooterMedia
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/professional-digital-marketing-office-at-1774671595176-e3febad8.png"
            columns={[
              {
                title: "Company",                items: [
                  { label: "About Us", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ],
              },
              {
                title: "Services",                items: [
                  { label: "SEO", href: "/services" },
                  { label: "Web Dev", href: "/services" },
                ],
              },
            ]}
            copyrightText="© 2025 Digital Thikana | Agra"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
