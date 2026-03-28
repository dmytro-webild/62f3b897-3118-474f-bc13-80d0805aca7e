"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import { Code, Mail, Search, TrendingUp, Volume2 } from "lucide-react";

export default function LandingPage() {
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
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Digital Thikana"
    />
  </div>

  <div id="services-inner" data-section="services-inner">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Volume2,
          title: "Social Media Marketing",
          description: "Engage your local audience and build brand presence effectively.",
        },
        {
          icon: Search,
          title: "SEO",
          description: "Rank higher in local searches and get found by local customers.",
        },
        {
          icon: Code,
          title: "Website Development",
          description: "High-performing, responsive websites built to convert visitors.",
        },
        {
          icon: TrendingUp,
          title: "Online Promotion",
          description: "Targeted ad campaigns that generate measurable results.",
        },
        {
          icon: Mail,
          title: "Email Campaigns",
          description: "Automated email solutions to keep your brand top-of-mind.",
        },
      ]}
      title="Our Digital Services"
      description="Tailored solutions for local businesses."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Service Plans"
      description="Affordable packages for growth."
      plans={[
        {
          id: "p1",
          tag: "Essential",
          price: "₹9,999",
          period: "/mo",
          description: "Start with local SEO basics.",
          button: {
            text: "Select",
            href: "/contact",
          },
          featuresTitle: "Includes:",
          features: [
            "GMB Setup",
            "On-page SEO",
            "Weekly Updates",
          ],
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/professional-digital-marketing-office-at-1774671595176-e3febad8.png?_wi=3"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "SEO",
              href: "/services",
            },
            {
              label: "Web Dev",
              href: "/services",
            },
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
