"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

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

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Grow Your Business in Agra with Digital Thikana"
      description="Professional Digital Marketing to bring more calls, more leads, and more customers to your doorstep."
      buttons={[
        {
          text: "Call Now",
          href: "tel:09927615468",
        },
        {
          text: "Request a Quote",
          href: "/contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/professional-digital-marketing-office-at-1774671595176-e3febad8.png?_wi=1"
    />
  </div>

  <div id="testimonials-home" data-section="testimonials-home">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Rajesh Kumar",
          role: "Local Business Owner",
          testimonial: "Digital Thikana boosted our inquiries significantly in just 3 months!",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/friendly-local-business-owner-profession-1774671595703-00de7bf8.png?_wi=1",
        },
        {
          id: "2",
          name: "Sunita Verma",
          role: "Boutique Owner",
          testimonial: "Excellent service and deep understanding of the local Agra market.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/confident-local-entrepreneur-professiona-1774671594698-829c9331.png?_wi=1",
        },
        {
          id: "3",
          name: "Amit Sharma",
          role: "Restaurant Manager",
          testimonial: "Our table bookings increased thanks to their local SEO strategy.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/young-professional-portrait-high-quality-1774671595715-e2a9f3a3.png?_wi=1",
        },
        {
          id: "4",
          name: "Vijay Gupta",
          role: "Retailer",
          testimonial: "Professional, reliable, and results-oriented. Highly recommend.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/satisfied-client-professional-portrait-o-1774671596486-60813d99.png?_wi=1",
        },
        {
          id: "5",
          name: "Priya Singh",
          role: "Educator",
          testimonial: "An incredible team that truly cares about local business growth.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/friendly-local-business-owner-profession-1774671595703-00de7bf8.png?_wi=2",
        },
      ]}
      title="What Our Clients Say"
      description="Results speak for themselves."
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Impact in Numbers"
      description="Quantifiable success for our clients."
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Leads Generated",
          description: "High-quality leads for local partners.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/seo-search-bar-icon-magnifying-glass-on--1774671595051-69febaa8.png?_wi=1",
        },
        {
          id: "m2",
          value: "4.9",
          title: "Avg Rating",
          description: "Verified client satisfaction score.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/modern-social-media-marketing-icon-clean-1774671595386-f01866a0.png",
        },
      ]}
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Marketing Insights"
      description="Latest trends for business growth."
      blogs={[
        {
          id: "b1",
          category: "Growth",
          title: "How Local SEO Wins Markets",
          excerpt: "Learn why local visibility is essential for Agra businesses.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/seo-search-bar-icon-magnifying-glass-on--1774671595051-69febaa8.png?_wi=2",
          authorName: "Admin",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/young-professional-portrait-high-quality-1774671595715-e2a9f3a3.png",
          date: "Feb 2025",
        },
      ]}
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Meet the Experts"
      description="Our dedicated team of professionals."
      team={[
        {
          id: "t1",
          name: "Rahul Verma",
          role: "Lead Strategist",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/young-professional-portrait-high-quality-1774671595715-e2a9f3a3.png?_wi=2",
        },
        {
          id: "t2",
          name: "Anjali Sharma",
          role: "Social Media Lead",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/confident-local-entrepreneur-professiona-1774671594698-829c9331.png?_wi=2",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BYgiqRjjhk1YsJwsQaaaNWAuFg/professional-digital-marketing-office-at-1774671595176-e3febad8.png?_wi=2"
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
