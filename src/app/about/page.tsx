"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterMedia from '@/components/sections/footer/FooterMedia';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Award } from "lucide-react";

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

  <div id="about-inner" data-section="about-inner">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Digital Thikana: Your Local Partner in Agra"
      description="Based in Durga Nagar, Tajganj, we specialize in helping local businesses grow through proven digital strategies."
      subdescription="With a 4.9 rating and 36+ verified reviews, we bring experience and results to your doorstep."
      icon={Award}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/professional-digital-marketing-office-at-1774671595176-e3febad8.png?_wi=4"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Leadership"
      description="The visionaries behind our agency."
      team={[
        {
          id: "lead1",
          name: "Vikram Singh",
          role: "Founder",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/satisfied-client-professional-portrait-o-1774671596486-60813d99.png?_wi=2",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/professional-digital-marketing-office-at-1774671595176-e3febad8.png?_wi=5"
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
