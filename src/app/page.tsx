"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="medium"
        background="aurora"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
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
          name: "Coffee",
          id: "coffee",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="Jasper's Coffee"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="Jasper's Coffee Cafe"
      description="Authentic Texas hospitality, one cup at a time. Proudly serving the community of Jasper with freshly roasted beans and passion."
      buttons={[
        {
          text: "Our Coffee",
          href: "#coffee",
        },
        {
          text: "Visit Us",
          href: "#about",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/close-up-process-making-espresso-professional-coffee-machine_169016-18058.jpg"
      mediaAnimation="blur-reveal"
      frameStyle="card"
      imageAlt="cozy coffee shop interior"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "The Heart of Texas Coffee",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/many-hot-freshly-baked-coffee-beans-fall-from-best-professional-large-coffee-roaster_346278-554.jpg",
          alt: "barista pouring latte art",
        },
      ]}
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Ethical",
          title: "Sourced Responsibly",
          items: [
            "Fair trade beans",
            "Small farm partnerships",
            "Sustainable practices",
          ],
        },
        {
          id: "f2",
          label: "Fresh",
          title: "Roasted Locally",
          items: [
            "Roasted in Texas",
            "Small batches",
            "Peak flavor profile",
          ],
        },
        {
          id: "f3",
          label: "Local",
          title: "Community Focus",
          items: [
            "Local events",
            "Support local artists",
            "Texas vibes",
          ],
        },
      ]}
      title="Why Jasper's?"
      description="More than just a caffeine fix. We curate experiences."
    />
  </div>

  <div id="coffee" data-section="coffee">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Cappuccino",
          price: "$4.50",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-preparation-concept-still-life_23-2150354580.jpg",
          imageAlt: "cappuccino with foam",
        },
        {
          id: "p2",
          name: "Iced Vanilla Latte",
          price: "$5.25",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-glass-cups_23-2149646422.jpg",
          imageAlt: "iced latte glass",
        },
        {
          id: "p3",
          name: "Double Espresso",
          price: "$3.00",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-glass-coffee-beans-dark-surface_181624-591.jpg",
          imageAlt: "espresso shot dark",
        },
        {
          id: "p4",
          name: "Mocha Bliss",
          price: "$5.75",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-coffee-with-cinnamon_140725-6401.jpg",
          imageAlt: "hot mocha chocolate coffee",
        },
        {
          id: "p5",
          name: "Americano",
          price: "$3.50",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-wooden-table_74190-7419.jpg",
          imageAlt: "americano coffee hot",
        },
        {
          id: "p6",
          name: "Flat White",
          price: "$4.75",
          imageSrc: "http://img.b2bpic.net/free-photo/refreshing-boozy-white-russian-cocktail-with-vodka-cream_123827-37453.jpg",
          imageAlt: "flat white coffee latte",
        },
      ]}
      title="Our Signature Brews"
      description="From single-origin roasts to decadent specialty drinks."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTen
      useInvertedBackground={false}
      title="Meet the Team"
      tag="Our Baristas"
      members={[
        {
          id: "t1",
          name: "Sarah Jasper",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-male-waiter-outside-cafe_329181-2058.jpg",
          imageAlt: "professional barista smiling",
        },
        {
          id: "t2",
          name: "Mike Rivera",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-asian-girl-barista-giving-order-client-holding-takeaway-coffee-cup-wearing-apron-working_1258-199319.jpg",
          imageAlt: "cheerful coffee shop barista",
        },
        {
          id: "t3",
          name: "Emily Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/friendly-smiling-asian-girl-barista-holds-hands-heart-looks-grateful-client-loves-her-guests_1258-199431.jpg",
          imageAlt: "happy coffee cafe worker",
        },
        {
          id: "t4",
          name: "David Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-shop-employee-with-apron_23-2148366592.jpg",
          imageAlt: "smiling coffee barista portrait",
        },
      ]}
      memberVariant="card"
      membersAnimation="slide-up"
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
          name: "John Doe",
          role: "Local",
          testimonial: "Best coffee in Texas hands down!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-caucasian-woman-working-office-holding-coffee-cups-smiling-with-happy-cool-smile-face-showing-teeth_839833-17423.jpg",
          imageAlt: "portrait smiling coffee customer",
        },
        {
          id: "2",
          name: "Jane Smith",
          role: "Student",
          testimonial: "My daily study spot, absolutely love it.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-redhead-female-barista-drinks-coffee_613910-10275.jpg",
          imageAlt: "portrait happy woman coffee shop",
        },
        {
          id: "3",
          name: "Bob Brown",
          role: "Teacher",
          testimonial: "The atmosphere is simply perfect.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-brunette-hair-businessman-sitting-coffee-shop-reading-newspaper-looking-concentrated-handsome-business-man-holding-open-newspaper-sitting-cafe_1391-594.jpg",
          imageAlt: "portrait businessman coffee shop",
        },
        {
          id: "4",
          name: "Alice Green",
          role: "Neighbor",
          testimonial: "Super friendly baristas, great vibe.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-holding-cup-tea-with-his-friend_23-2148693092.jpg",
          imageAlt: "young woman smiling coffee cafe",
        },
        {
          id: "5",
          name: "Charlie White",
          role: "Artist",
          testimonial: "The perfect place to relax and work.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-communicating-through-sign-language_23-2148590312.jpg",
          imageAlt: "happy senior drinking coffee",
        },
      ]}
      title="What Neighbors Say"
      description="Feedback from our wonderful Jasper community."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you offer vegan milk?",
          content: "Yes! Oat, almond, and soy alternatives available.",
        },
        {
          id: "q2",
          title: "Are you open on weekends?",
          content: "Yes, we are open Saturday and Sunday mornings.",
        },
        {
          id: "q3",
          title: "Do you roast your own beans?",
          content: "We work with local Texas roasters to bring you the best.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/smiling-young-barista-black-apron-holding-coffee-cup-standing-yellow-background_1258-73684.jpg"
      title="Common Questions"
      faqsAnimation="slide-up"
      description="Have questions about our beans, hours, or community events?"
      imageAlt="coffee shop menu chalkboard"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Jasper's Coffee Cafe"
      copyrightText="© 2025 Jasper's Coffee Cafe. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
