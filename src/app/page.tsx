"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Bell, Briefcase, Edit2, Feather, Lightbulb, Monitor, Palette } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="large"
        background="aurora"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",          id: "#hero"},
        {
          name: "Servizi",          id: "#services"},
        {
          name: "Portfolio",          id: "#portfolio"},
        {
          name: "Chi Siamo",          id: "#about"},
        {
          name: "Contatti",          id: "#contact"},
      ]}
      brandName="Vivodesign"
      button={{
        text: "Richiedi un preventivo",        href: "#contact"}}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "glowing-orb"}}
      title="Design che valorizza il tuo business"
      description="Trasformiamo le tue idee in identità visive uniche, strumenti di comunicazione efficaci e un'immagine professionale che stimola la crescita."
      kpis={[
        {
          value: "100%",          label: "Qualità Garantita"},
        {
          value: "300+",          label: "Clienti Soddisfatti"},
        {
          value: "8+",          label: "Anni di Esperienza"},
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Richiedi un preventivo",          href: "#contact"},
      ]}
      imageSrc="https://img.b2bpic.net/premium-photo/sophisticated-minimalist-graphic-that-combines-elegant-typography-clean-lines-subtle-use-color-create-visually-appealing-timeless-design_1310094-118402.jpg?id=329999876"
      imageAlt="Modern graphic design studio workspace"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-happy-woman-work_23-2149304146.jpg",          alt: "Professionista soddisfatta"},
        {
          src: "https://img.b2bpic.net/free-photo/business-coworkers-shaking-hands-meeting-office-focus-is-businessman_637285-7009.jpg?id=26390769",          alt: "Cliente entusiasta"},
        {
          src: "http://img.b2bpic.net/free-photo/handsome-business-man-wearing-suit-looking-camera-smiling-broadly-with-happy-face-standing-white-background_141793-54115.jpg",          alt: "Partner strategico"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiley-modern-male_23-2148514900.jpg",          alt: "Collaboratore fidato"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businessman-office-2_1262-1488.jpg",          alt: "Direttore creativo"},
      ]}
      avatarText="Unisciti ai nostri clienti di successo!"
      marqueeItems={[
        {
          type: "text-icon",          text: "Branding",          icon: Feather,
        },
        {
          type: "text-icon",          text: "Graphic Design",          icon: Edit2,
        },
        {
          type: "text-icon",          text: "Web Design",          icon: Monitor,
        },
        {
          type: "text-icon",          text: "Marketing Digitale",          icon: Bell,
        },
        {
          type: "text-icon",          text: "Consulenza Creativa",          icon: Lightbulb,
        },
      ]}
      showMarqueeCard={true}
      marqueeSpeed={40}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Branding e Identità Visiva",          description: "Creiamo loghi, palette colori e linee guida complete per una brand identity coerente e memorabile.",          imageSrc: "https://img.b2bpic.net/free-vector/flat-design-business-card-template_52683-113547.jpg?id=42090991",          imageAlt: "Branding identity concept with minimalist logo"},
        {
          title: "Graphic Design ",          description: "Realizziamo materiali di comunicazione efficaci, dal design per stampa a quello digitale per ogni piattaforma.",          imageSrc: "https://img.b2bpic.net/premium-photo/creative-business-people-hands-color-palette-meeting-planning-brainstorming-design-strategy-office-hand-group-interior-designers-teamwork-project-plan-swatches-startup_590464-157779.jpg?id=43151739",          imageAlt: "Graphic design elements for print and digital media"},
        {
          title: "Social Media Design",          description: "Sviluppiamo grafiche accattivanti e coerenti per i tuoi canali social, aumentando l'engagement e la visibilità.",          imageSrc: "https://img.b2bpic.net/premium-photo/developer-showcasing-newly-developed-app-smartphone-highlighting-userfriendly-features_1291600-209.jpg?id=250269514",          imageAlt: "Social media content design with engaging graphics"},
        {
          title: "Materiali Pubblicitari",          description: "Progettiamo campagne pubblicitarie, brochure, flyer e banner che catturano l'attenzione e comunicano il tuo messaggio.",          imageSrc: "https://img.b2bpic.net/free-photo/online-news_1098-15419.jpg?id=5401846",          imageAlt: "Advertising materials design with creative layout"},
        {
          title: "Consulenza Creativa",          description: "Ti guidiamo con strategie e idee innovative per ottimizzare la tua comunicazione visiva e raggiungere i tuoi obiettivi.",          imageSrc: "https://img.b2bpic.net/free-photo/business-people-brainstorming-ideas-plan-work-report-with-data-charts-graphs-analyzing-research-information-create-successful-project-office-partnership-collaboration_482257-47596.jpg?id=30472738",          imageAlt: "Creative consulting session with clients"},
      ]}
      title="I Nostri Servizi"
      description="Offriamo una gamma completa di servizi di design strategici per elevare la tua presenza sul mercato."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Chi Siamo"
      title="Vivodesign
Creatività e strategia al tuo servizio"
      description="Siamo uno studio di design italiano con sede in Emilia-Romagna, specializzato nel creare soluzioni visive su misura per le aziende. Il nostro approccio è basato su professionalità, innovazione e una profonda comprensione delle esigenze dei nostri clienti."
      subdescription=" "
      icon={Lightbulb}
      imageSrc="https://img.b2bpic.net/free-photo/robot-hand-holding-lemon-bulb_53876-88558.jpg?id=4100610"
      imageAlt="Modern and clean design studio interior"
      mediaAnimation="opacity"
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",          name: "Brand Identity Minimal",          price: "Su Richiesta",          imageSrc: "https://img.b2bpic.net/premium-psd/sleek-black-brand-identity-stationery-mockup_463257-3126.jpg?id=425086909",          imageAlt: "Minimalist logo and branding design"},
        {
          id: "p2",          name: "Web Design Moderno",          price: "Su Richiesta",          imageSrc: "https://img.b2bpic.net/premium-psd/laptop-screen-website-mockup_538060-738.jpg?id=404297737",          imageAlt: "Modern website UI/UX design"},
        {
          id: "p3",          name: "Packaging Esclusivo",          price: "Su Richiesta",          imageSrc: "https://img.b2bpic.net/premium-photo/inclusive-packaging_605905-5425.jpg?id=67823125",          imageAlt: "Exclusive product packaging design"},
        {
          id: "p4",          name: "Social Media Campaign",          price: "Su Richiesta",          imageSrc: "https://img.b2bpic.net/free-psd/world-religion-day-social-media-campaign-posts_23-2152033412.jpg?id=423902698",          imageAlt: "Social media marketing campaign graphics"},
        {
          id: "p5",          name: "Brochure Aziendale",          price: "Su Richiesta",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ma952u",          imageAlt: "Professional corporate brochure design"},
        {
          id: "p6",          name: "Grafica Eventi",          price: "Su Richiesta",          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-black-lives-matter-concept_23-2148913879.jpg",          imageAlt: "Creative poster design for an event"},
      ]}
      title="Il Nostro Portfolio"
      description="Una selezione dei nostri progetti più recenti, che dimostrano la nostra versatilità e attenzione ai dettagli in ogni campo del design."
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",          icon: Palette,
          title: "Design su Misura",          value: "Unico"},
        {
          id: "m2",          icon: Lightbulb,
          title: "Focus sui Risultati",          value: "Strategico"},
        {
          id: "m3",          icon: Briefcase,
          title: "Esperienza con Aziende",          value: "Affidabile"},
      ]}
      title="Perché Scegliere Vivodesign"
      description="Il tuo partner strategico per un design che lascia il segno e genera valore per il tuo business."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="default"
      useInvertedBackground={true}
      animationType="slide-up"
      testimonials={[
        {
          id: "t1",          name: "Luca Rossi",          role: "CEO",          company: "Innovatech",          rating: 5,
          imageSrc: "https://img.b2bpic.net/free-photo/portrait-succesful-senior-entrrepeneur-conference-room_482257-4100.jpg?id=15988980",          videoAriaLabel: "Testimonial video from Luca Rossi"},
        {
          id: "t2",          name: "Giulia Bianchi",          role: "Marketing Director",          company: "Fashionista",          rating: 5,
          imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-outside_23-2149249223.jpg?id=22380305",          videoAriaLabel: "Testimonial video from Giulia Bianchi"},
        {
          id: "t3",          name: "Marco Verdi",          role: "Brand Manager",          company: "Food&Joy",          rating: 5,
          imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-bearded-man-sweater_171337-20065.jpg?id=8197058",          videoAriaLabel: "Testimonial video from Marco Verdi"},
        {
          id: "t4",          name: "Silvia Neri",          role: "Founder",          company: "EcoLuxe",          rating: 5,
          imageSrc: "https://img.b2bpic.net/free-photo/girl-with-smartphone-sitting-street-cafe_1153-3708.jpg?id=6420773",          videoAriaLabel: "Testimonial video from Silvia Neri"},
        {
          id: "t5",          name: "Andrea Gialli",          role: "Project Lead",          company: "DigitalCraft",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/dialogue-executives_1098-749.jpg",          videoAriaLabel: "Testimonial video from Andrea Gialli"},
      ]}
      kpiItems={[
        {
          value: "98%",          label: "Soddisfazione Clienti"},
        {
          value: "500+",          label: "Progetti Completati"},
        {
          value: "8+",          label: "Anni di Esperienza"},
      ]}
      title="Cosa Dicono i Nostri Clienti"
      description="Le storie di successo delle aziende che hanno scelto Vivodesign per elevare la loro immagine e raggiungere nuovi obiettivi."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient"}}
      tag="Contattaci"
      title="Porta la tua immagine al livello successivo"
      description="Siamo pronti ad ascoltare le tue idee e a creare un progetto di design su misura per il tuo business. Scrivici o compila il form."
      buttons={[
        {
          text: "Richiedi un preventivo",          href: "mailto:vivodesignstudios@gmail.com"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Vivodesign"
      leftLink={{
        text: "Privacy Policy",        href: "#"}}
      rightLink={{
        text: "Termini di Servizio",        href: "#"}}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
