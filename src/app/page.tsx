"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import SplitAboutMetric from "@/components/sections/about/SplitAboutMetric";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import ContactInline from "@/components/sections/contact/ContactInline";
import FooterSocial from "@/components/sections/footer/FooterSocial";
import { Coffee, Sparkles, Heart, HelpCircle, Instagram, Facebook, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="mediumSizeExtraLargeSpacing"
      background="grid"
      cardStyle="gradient-radial"
      primaryButtonStyle="outline"
      secondaryButtonStyle="minimal"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Brew Haven"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895641387-spshhhgd.jpg"
          logoAlt="Brew Haven Coffee Shop"
          navItems={[
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" },
            { name: "Hours", id: "footer" }
          ]}
          button={{
            text: "Order Now",
            href: "#products"
          }}
          className="rounded-lg"
          navItemClassName="text-base font-medium"
          buttonClassName="px-6 py-2"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Your Morning Ritual Starts Here"
          description="Discover expertly crafted specialty coffee, warm hospitality, and the perfect space to connect. Every cup tells a story of quality and passion."
          tag="Premium Coffee Experience"
          tagIcon={Coffee}
          kpis={[
            { value: "15+ Years", label: "Serving Our Community" },
            { value: "50+ Countries", label: "Single Origin Beans" },
            { value: "2,000+", label: "Happy Customers Daily" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895642929-t7zgix05.jpg"
          imageAlt="Premium espresso coffee drink with latte art"
          imagePosition="right"
          buttons={[
            { text: "View Menu", href: "#products" },
            { text: "Visit Us", href: "#contact" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAboutMetric
          title="Crafted for Coffee Lovers"
          description={[
            "Brew Haven started as a passion for exceptional coffee. We source the finest beans from sustainable farms across the globe, partnering directly with farmers who share our commitment to quality and sustainability.",
            "Every drink we craft is an expression of our dedication to excellence, using traditional brewing methods combined with modern innovation."
          ]}
          metrics={[
            { label: "Roasted Fresh Weekly", value: "100%" },
            { label: "Organic & Sustainable", value: "All Beans" }
          ]}
          useInvertedBackground="noInvert"
          showBorder={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Our Signature Menu"
          description="Explore our carefully curated selection of specialty coffees and premium beverages crafted by our expert baristas."
          tag="Featured Drinks"
          tagIcon={Sparkles}
          products={[
            {
              id: "1",
              name: "Signature Cappuccino",
              price: "$5.50",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895645832-5h2gkrfg.jpg",
              imageAlt: "Cappuccino with latte art"
            },
            {
              id: "2",
              name: "Single Origin Espresso",
              price: "$4.00",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895648204-5bfoj3xt.jpg",
              imageAlt: "Premium espresso shot"
            },
            {
              id: "3",
              name: "Iced Cold Brew",
              price: "$6.00",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895650358-kc14y2xv.jpg",
              imageAlt: "Refreshing iced cold brew coffee"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Loved by Coffee Enthusiasts"
          description="Hear what our regular customers and coffee lovers have to say about their Brew Haven experience."
          tag="Customer Stories"
          tagIcon={Heart}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell, Marketing Director",
              date: "Date: 15 November 2024",
              title: "My daily sanctuary",
              quote: "I visit Brew Haven every morning before work. The atmosphere is perfect, the coffee is exceptional, and the baristas remember my name. It's become my favorite part of my day.",
              tag: "Regular Customer",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895653161-46np5ij0.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895666733-0pko5noh.jpg"
            },
            {
              id: "2",
              name: "James Chen, Freelance Designer",
              date: "Date: 20 October 2024",
              title: "Best workspace ever",
              quote: "As a freelancer, I spend hours here working on projects. The WiFi is reliable, the coffee keeps me focused, and the ambiance is inspiring. This place is gold.",
              tag: "Remote Worker",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895656931-bp7xvthz.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895666733-0pko5noh.jpg"
            },
            {
              id: "3",
              name: "Emily Rodriguez, Coffee Connoisseur",
              date: "Date: 5 October 2024",
              title: "True coffee artistry",
              quote: "The single-origin selections and brewing knowledge here are unmatched. I've learned so much about coffee from the team. Finally found a place that takes coffee as seriously as I do.",
              tag: "Coffee Enthusiast",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895659508-d2o5t2i7.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895666733-0pko5noh.jpg"
            },
            {
              id: "4",
              name: "David Park, Business Owner",
              date: "Date: 12 September 2024",
              title: "Perfect for meetings",
              quote: "I host client meetings at Brew Haven regularly. The professional atmosphere, excellent service, and outstanding coffee create the perfect setting for business conversations.",
              tag: "Business Client",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895662124-snlyab9y.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895666733-0pko5noh.jpg"
            },
            {
              id: "5",
              name: "Lisa Thompson, Student",
              date: "Date: 25 August 2024",
              title: "Study haven during exams",
              quote: "During exam season, this place becomes my study hub. Good vibes, great coffee, and quiet corners make it the perfect spot to prepare. Highly recommend!",
              tag: "Student",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895663949-zzwg4ydr.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895666733-0pko5noh.jpg"
            },
            {
              id: "6",
              name: "Michael Anderson, Food Blogger",
              date: "Date: 10 August 2024",
              title: "Instagrammable perfection",
              quote: "Every visit gives me amazing content for my blog. The presentation of drinks is beautiful, the lighting is perfect, and the team is always patient with my photo shoots!",
              tag: "Content Creator",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895665198-59k23eme.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895666733-0pko5noh.jpg"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Common Questions"
          description="Find answers to frequently asked questions about our coffee, shop, and services."
          tag="Help & Support"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "Where do you source your coffee beans?",
              content: "We partner directly with sustainable farms across Ethiopia, Colombia, Costa Rica, and Vietnam. Each bean is selected for quality, flavor profile, and ethical sourcing practices."
            },
            {
              id: "2",
              title: "Do you offer dairy-free options?",
              content: "Yes! We provide oat milk, almond milk, and coconut milk as alternatives for all our drinks. We also have soy milk available. All are included at no extra charge."
            },
            {
              id: "3",
              title: "Can I order online for pickup?",
              content: "We accept orders through our mobile app and website for pickup within 10-15 minutes. This is perfect if you're on the go or want to skip the line."
            },
            {
              id: "4",
              title: "What are your operating hours?",
              content: "Monday to Friday: 6:30 AM - 8:00 PM, Saturday: 8:00 AM - 9:00 PM, Sunday: 8:00 AM - 6:00 PM. We're closed on major holidays."
            },
            {
              id: "5",
              title: "Do you have a loyalty program?",
              content: "Absolutely! Our Brew Rewards program gives you 1 point per dollar spent. Every 10 points earns you a free small drink. Sign up at the register or in our app."
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895644466-o2syyqlc.jpg"
          imageAlt="Coffee beans and farm origins"
          mediaPosition="left"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactInline
          text="Stay Updated With New Blends"
          animationType="background-highlight"
          inputPlaceholder="Enter your email for weekly updates"
          buttonText="Subscribe"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Brew Haven"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765895641387-spshhhgd.jpg"
          logoWidth={120}
          logoHeight={40}
          columns={[
            {
              title: "Coffee",
              items: [
                { label: "Espresso Drinks", href: "#products" },
                { label: "Cold Brew", href: "#products" },
                { label: "Specialty Blends", href: "#products" }
              ]
            },
            {
              title: "Shop",
              items: [
                { label: "Location", href: "#contact" },
                { label: "Hours", href: "#footer" },
                { label: "Contact Us", href: "#contact" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "#about" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" }
          ]}
          copyrightText="© Brew Haven Coffee Shop 2025. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}