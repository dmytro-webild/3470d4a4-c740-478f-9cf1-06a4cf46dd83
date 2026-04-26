"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Clock, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Blue Fox"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Authentic Georgian Flavors in Old Tbilisi"
      description="Experience the charm of Blue Fox, where tradition meets contemporary elegance in the heart of Georgia's historic center."
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-uses-smartphone-christmas-online-shopping_169016-16942.jpg?_wi=1",
          imageAlt: "Restaurant Terrace",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-traditional-food-khinkali-dushbere-gurze-served-with-turshu_114579-741.jpg?_wi=1",
          imageAlt: "Traditional Khinkali",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/decanter-glass-with-red-wine-table-arrangement_23-2149746492.jpg",
          imageAlt: "Restaurant Interior",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/table-set-dinning-table_1339-3407.jpg",
          imageAlt: "Cocktails",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/raw-dumplings-wooden-board-with-flour_114579-20899.jpg",
          imageAlt: "Old Town View",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/nuts-dry-fruits-platter_114579-2117.jpg",
          imageAlt: "Fine Dining",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="A Culinary Gem in Old Tbilisi"
      description="Located on Shavteli Street, Blue Fox offers a sanctuary of flavors and atmosphere. From our famous khinkali to an extensive wine list, every detail is crafted to celebrate Georgian culture."
      imageSrc="http://img.b2bpic.net/free-photo/antique-ceiling-lamp_1203-804.jpg"
      imageAlt="Blue Fox Restaurant Interior"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          tag: "Dining",
          title: "Dine-In & Takeaway",
          subtitle: "Full service",
          description: "Enjoy our restaurant garden terrace or grab your favorites to go.",
          imageSrc: "http://img.b2bpic.net/free-photo/rustic-patio-with-deck-furniture-vegetation_23-2150698362.jpg",
          imageAlt: "Rustic patio with deck furniture and vegetation",
        },
        {
          tag: "Quality",
          title: "Authentic Cuisine",
          subtitle: "Local ingredients",
          description: "Handmade khinkali and traditional Georgian specialties.",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-uses-smartphone-christmas-online-shopping_169016-16942.jpg?_wi=2",
          imageAlt: "Rustic patio with deck furniture and vegetation",
        },
        {
          tag: "Atmosphere",
          title: "Old Tbilisi Charm",
          subtitle: "Great for groups",
          description: "Live music and carefully selected local wines for every occasion.",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-traditional-food-khinkali-dushbere-gurze-served-with-turshu_114579-741.jpg?_wi=2",
          imageAlt: "Rustic patio with deck furniture and vegetation",
        },
      ]}
      title="Why Choose Us?"
      description="Our commitment to quality service and authentic experience."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "m1",
          name: "Classic Khinkali",
          price: "12.00",
          variant: "Georgian Favorite",
          imageSrc: "http://img.b2bpic.net/free-photo/croissant-boiled-egg-orange-juice-breakfast-tray-balcony_176474-2602.jpg",
        },
        {
          id: "m2",
          name: "Wine Selection",
          price: "25.00",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/virtual-love-cute-girl-red-dress-distance-date-with-wine-candles-sending-kisses_140725-164249.jpg",
        },
        {
          id: "m3",
          name: "Georgian Mezze",
          price: "18.00",
          variant: "Sharing",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-wooden-dining-room-with-modern-lighting-generated-by-ai_188544-29879.jpg",
        },
        {
          id: "m4",
          name: "Signature Cocktail",
          price: "15.00",
          variant: "Drink",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-cocktails-wooden-table-with-leafs-generative-ai_188544-12374.jpg",
        },
        {
          id: "m5",
          name: "House Dessert",
          price: "10.00",
          variant: "Sweet",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-hand-pouring-wine-into-carafe_23-2149706763.jpg",
        },
        {
          id: "m6",
          name: "Craft Coffee",
          price: "8.00",
          variant: "Brewed",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-mushrooms-with-cheese-table_140725-9702.jpg",
        },
      ]}
      title="Menu Highlights"
      description="Discover our most celebrated dishes and beverages."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "n1",
          value: "4.5",
          title: "User Rating",
          description: "Based on 564 reviews",
          icon: Star,
        },
        {
          id: "n2",
          value: "100%",
          title: "Authenticity",
          description: "Traditional recipes used",
          icon: Award,
        },
        {
          id: "n3",
          value: "12+",
          title: "Years serving",
          description: "Old Tbilisi heritage",
          icon: Clock,
        },
      ]}
      title="Blue Fox by the Numbers"
      description="Join thousands of satisfied guests who visit us every year."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Simpson Antony",
          role: "Traveler",
          testimonial: "Best khinkali during our Georgia trip. Great cocktails and service.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-female-with-hair-bun-having-joyful-look-smiling-cheerfully-happy-with-some-positive-news_273609-9042.jpg",
        },
        {
          id: "2",
          name: "S.K.",
          role: "Food Enthusiast",
          testimonial: "A must-visit gem with a beautiful garden terrace in Old Tbilisi.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-burger-fast-food-cheat-meal-woman-burger-restaurant_169016-67527.jpg",
        },
        {
          id: "3",
          name: "Elena M.",
          role: "Local Guide",
          testimonial: "The atmosphere is unmatched in this part of the city.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-asian-woman-business-owner-glasses-sitting-cafe-with-notebook-smiling-camera_1258-199055.jpg",
        },
        {
          id: "4",
          name: "David L.",
          role: "Visitor",
          testimonial: "Fantastic wine list and friendly staff.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-luxury-restaurant_23-2150598415.jpg",
        },
        {
          id: "5",
          name: "Maria K.",
          role: "Diner",
          testimonial: "Loved the music and the outdoor seating.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-having-lunch-luxury-restaurant_23-2150598413.jpg",
        },
      ]}
      title="Voices of Our Guests"
      description="What our visitors say about their time at Blue Fox."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "What are your operating hours?",
          content: "We are open daily until 01:00 AM.",
        },
        {
          id: "f2",
          title: "Do you offer delivery?",
          content: "We currently do not offer delivery, but takeaway is available.",
        },
        {
          id: "f3",
          title: "Is the terrace always open?",
          content: "The garden terrace is open weather permitting.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common inquiries to help you plan your visit."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Visit us at 14 Ioane Shavteli St, Tbilisi. Call us at +995 591 98 65 98."
      buttons={[
        {
          text: "Get Directions",
          href: "https://maps.google.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Blue Fox"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "+995 591 98 65 98",
              href: "tel:+995591986598",
            },
            {
              label: "Directions",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Blue Fox. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
