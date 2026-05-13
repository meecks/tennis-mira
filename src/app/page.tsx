"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="relative">
      {/* Hero Section - Split Layout */}
      <section id="home" className="min-h-screen flex flex-col lg:flex-row">
        {/* Left Side - Navigation Panel */}
        <div className="w-full lg:w-[45%] xl:w-[40%] bg-white relative flex flex-col justify-between py-8 lg:py-12 px-6 lg:px-12 xl:px-16 min-h-[60vh] lg:min-h-screen">
          {/* Vertical Social Links - Desktop Only */}
          <div className="hidden lg:flex fixed left-0 top-0 h-full items-center z-50">
            <div className="flex flex-col gap-6 px-4 border-r border-[#0D3D2E]/10">
              <a
                href="#"
                className="vertical-text text-xs tracking-[0.3em] text-[#6B6B6B] hover:text-[#C9A962] transition-colors duration-300"
              >
                INSTAGRAM
              </a>
              <a
                href="#"
                className="vertical-text text-xs tracking-[0.3em] text-[#6B6B6B] hover:text-[#C9A962] transition-colors duration-300"
              >
                FACEBOOK
              </a>
            </div>
          </div>

          {/* Logo */}
          <div
            className={`flex justify-center lg:justify-start lg:ml-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"}`}
          >
            <div className="relative p-6 lg:p-8">
              {/* Decorative Frame */}
              <div className="absolute inset-0 border-2 border-[#0D3D2E]" />
              <div className="absolute -inset-1 border border-[#C9A962]/30" />

              <div className="text-center relative z-10">
                <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl text-[#0D3D2E] leading-tight">
                  Tennis
                  <br />
                  <span className="italic">Mira</span>
                </h1>
                <div className="mt-3 relative">
                  <span className="absolute inset-0 bg-[#C9A962]/20 -skew-x-6" />
                  <p className="relative text-xs tracking-[0.4em] text-[#0D3D2E] font-sans font-light py-1">
                    V E N E Z I A
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav
            className={`flex flex-col items-center gap-6 lg:gap-8 my-8 lg:my-0 transition-all duration-1000 delay-300 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <button
              type="button"
              onClick={() => scrollToSection("club")}
              className="nav-link text-[#1C1C1C]"
            >
              Il Club
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("campi")}
              className="nav-link text-[#1C1C1C]"
            >
              I Campi
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("accademia")}
              className="nav-link text-[#1C1C1C]"
            >
              Accademia
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("gallery")}
              className="nav-link text-[#1C1C1C]"
            >
              Galleria
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contatti")}
              className="nav-link text-[#1C1C1C]"
            >
              Contatti
            </button>
          </nav>

          {/* Footer */}
          <div
            className={`text-center transition-all duration-1000 delay-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          >
            <p className="text-xs tracking-widest text-[#6B6B6B] font-light">
              Est. 1987
            </p>
          </div>
        </div>

        {/* Right Side - Hero Image */}
        <div className="w-full lg:w-[55%] xl:w-[60%] relative min-h-[40vh] lg:min-h-screen">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1200&q=80')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D3D2E]/40 via-transparent to-transparent" />
          </div>

          {/* Overlay Content */}
          <div className="absolute bottom-8 lg:bottom-16 left-6 lg:left-12 right-6 lg:right-12">
            <div
              className={`transition-all duration-1000 delay-700 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <p className="text-white/90 text-sm tracking-[0.3em] uppercase font-light mb-2">
                Eccellenza dal 1987
              </p>
              <h2 className="text-white text-2xl lg:text-4xl font-display italic">
                Dove la tradizione incontra la passione
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Il Club */}
      <section id="club" className="py-20 lg:py-32 bg-[#FAF8F5] bg-pattern">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=800&q=80"
                  alt="Tennis Club Mira"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-[#C9A962] -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#0D3D2E] -z-10" />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <span className="text-[#C9A962] text-xs tracking-[0.4em] uppercase font-light">
                Chi Siamo
              </span>
              <h2 className="section-title mt-4 mb-8">
                Il Club
              </h2>
              <div className="space-y-6 text-[#6B6B6B] font-light leading-relaxed">
                <p>
                  Immerso nel cuore della campagna veneziana, Tennis Mira rappresenta
                  l&apos;eccellenza dello sport del tennis in Italia. Fondato nel 1987,
                  il nostro club ha coltivato generazioni di tennisti, mantenendo sempre
                  i più alti standard di qualità e ospitalità.
                </p>
                <p>
                  Con otto campi in terra battuta meticolosamente curati, strutture
                  all&apos;avanguardia e un team di professionisti dedicati, offriamo
                  un&apos;esperienza tennistica senza pari sia per i principianti che
                  per gli atleti di alto livello.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-8">
                <div className="text-center">
                  <span className="text-4xl font-display text-[#0D3D2E]">8</span>
                  <p className="text-xs tracking-widest text-[#6B6B6B] mt-2 uppercase">Campi</p>
                </div>
                <div className="text-center">
                  <span className="text-4xl font-display text-[#0D3D2E]">37</span>
                  <p className="text-xs tracking-widest text-[#6B6B6B] mt-2 uppercase">Anni</p>
                </div>
                <div className="text-center">
                  <span className="text-4xl font-display text-[#0D3D2E]">500+</span>
                  <p className="text-xs tracking-widest text-[#6B6B6B] mt-2 uppercase">Soci</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section - I Campi */}
      <section id="campi" className="py-20 lg:py-32 bg-[#0D3D2E] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-[#C9A962] text-xs tracking-[0.4em] uppercase font-light">
              Le Strutture
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-wide mt-4 text-white">
              I Nostri Campi
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Facility Card 1 */}
            <div className="group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80"
                  alt="Terra Battuta"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D3D2E] via-transparent to-transparent opacity-60" />
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-display text-[#C9A962]">Terra Battuta</h3>
                <p className="text-white/70 text-sm mt-2 font-light">
                  Otto campi in terra rossa di qualità professionale, ideali per
                  perfezionare la tecnica e il gioco di gambe.
                </p>
              </div>
            </div>

            {/* Facility Card 2 */}
            <div className="group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80"
                  alt="Clubhouse"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D3D2E] via-transparent to-transparent opacity-60" />
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-display text-[#C9A962]">Clubhouse</h3>
                <p className="text-white/70 text-sm mt-2 font-light">
                  Elegante spazio sociale con ristorante, bar e terrazze
                  panoramiche con vista sui campi.
                </p>
              </div>
            </div>

            {/* Facility Card 3 */}
            <div className="group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1602211844066-d3bb556e983b?w=600&q=80"
                  alt="Pro Shop"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D3D2E] via-transparent to-transparent opacity-60" />
              </div>
              <div className="pt-6">
                <h3 className="text-xl font-display text-[#C9A962]">Pro Shop</h3>
                <p className="text-white/70 text-sm mt-2 font-light">
                  Attrezzature di alta qualità, servizio di incordatura
                  professionale e abbigliamento tecnico selezionato.
                </p>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#C9A962] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <p className="text-xs tracking-widest uppercase text-white/80">Illuminazione LED</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#C9A962] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <p className="text-xs tracking-widest uppercase text-white/80">Irrigazione Automatica</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#C9A962] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs tracking-widest uppercase text-white/80">Video Analisi</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 border border-[#C9A962] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <p className="text-xs tracking-widest uppercase text-white/80">Spa & Wellness</p>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Section */}
      <section id="accademia" className="py-20 lg:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div>
              <span className="text-[#C9A962] text-xs tracking-[0.4em] uppercase font-light">
                Formazione
              </span>
              <h2 className="section-title mt-4 mb-8">
                Accademia
              </h2>
              <div className="space-y-6 text-[#6B6B6B] font-light leading-relaxed">
                <p>
                  La nostra accademia è il cuore pulsante di Tennis Mira. Con un programma
                  strutturato per ogni livello di abilità, dai primi passi all&apos;agonismo,
                  formiamo i campioni di domani nel rispetto dei valori sportivi più puri.
                </p>
              </div>

              {/* Programs */}
              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white border-l-2 border-[#C9A962]">
                  <div className="flex-1">
                    <h4 className="font-display text-lg text-[#0D3D2E]">Junior Program</h4>
                    <p className="text-sm text-[#6B6B6B] mt-1">Dai 4 ai 14 anni - Sviluppo tecnico e coordinativo</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-6 bg-white border-l-2 border-[#C9A962]">
                  <div className="flex-1">
                    <h4 className="font-display text-lg text-[#0D3D2E]">Agonisti</h4>
                    <p className="text-sm text-[#6B6B6B] mt-1">Preparazione intensiva per tornei FIT e ITF</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-6 bg-white border-l-2 border-[#C9A962]">
                  <div className="flex-1">
                    <h4 className="font-display text-lg text-[#0D3D2E]">Adulti</h4>
                    <p className="text-sm text-[#6B6B6B] mt-1">Corsi individuali e di gruppo per ogni livello</p>
                  </div>
                </div>
              </div>

              <button className="btn-primary mt-10" type="button">
                Scopri i Programmi
              </button>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1599586120429-48281b6f0ece?w=800&q=80"
                  alt="Tennis Academy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Stats Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-[#0D3D2E] p-8">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <span className="text-3xl font-display text-[#C9A962]">12</span>
                    <p className="text-xs tracking-widest text-white/70 mt-1 uppercase">Maestri</p>
                  </div>
                  <div>
                    <span className="text-3xl font-display text-[#C9A962]">200+</span>
                    <p className="text-xs tracking-widest text-white/70 mt-1 uppercase">Allievi</p>
                  </div>
                  <div>
                    <span className="text-3xl font-display text-[#C9A962]">50</span>
                    <p className="text-xs tracking-widest text-white/70 mt-1 uppercase">Tornei/Anno</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-[#C9A962] text-xs tracking-[0.4em] uppercase font-light">
              Momenti
            </span>
            <h2 className="section-title mt-4">
              Galleria
            </h2>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="aspect-square overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=500&q=80"
                alt="Gallery 1"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="aspect-square overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=500&q=80"
                alt="Gallery 2"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="aspect-square overflow-hidden group row-span-2">
              <img
                src="https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=600&q=80"
                alt="Gallery 3"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="aspect-square overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1560012057-4372e14c5085?w=500&q=80"
                alt="Gallery 4"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="aspect-square overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1529926706528-db9e5010cd3e?w=500&q=80"
                alt="Gallery 5"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contatti" className="py-20 lg:py-32 bg-[#0D3D2E] text-white relative overflow-hidden">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-pattern" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div>
              <span className="text-[#C9A962] text-xs tracking-[0.4em] uppercase font-light">
                Contattaci
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-wide mt-4 mb-8 text-white">
                Prenota la<br />Tua Visita
              </h2>

              <div className="space-y-8 mt-12">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C9A962] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-[#C9A962] mb-1">Indirizzo</h4>
                    <p className="text-white/70 text-sm font-light">Via della Riviera, 42<br />30034 Mira, Venezia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C9A962] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-[#C9A962] mb-1">Telefono</h4>
                    <p className="text-white/70 text-sm font-light">+39 041 567 8900</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C9A962] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#C9A962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-[#C9A962] mb-1">Orari</h4>
                    <p className="text-white/70 text-sm font-light">
                      Lun - Ven: 07:00 - 22:00<br />
                      Sab - Dom: 08:00 - 20:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/5 backdrop-blur-sm p-8 lg:p-12 border border-white/10">
              <h3 className="font-display text-2xl text-white mb-6">Richiedi Informazioni</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      placeholder="Nome"
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white placeholder-white/50 focus:border-[#C9A962] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Cognome"
                      className="w-full bg-transparent border-b border-white/30 py-3 text-white placeholder-white/50 focus:border-[#C9A962] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-transparent border-b border-white/30 py-3 text-white placeholder-white/50 focus:border-[#C9A962] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <select className="w-full bg-transparent border-b border-white/30 py-3 text-white/50 focus:border-[#C9A962] focus:outline-none transition-colors">
                    <option value="" className="text-[#1C1C1C]">Seleziona Interesse</option>
                    <option value="membership" className="text-[#1C1C1C]">Iscrizione Club</option>
                    <option value="academy" className="text-[#1C1C1C]">Accademia</option>
                    <option value="events" className="text-[#1C1C1C]">Eventi</option>
                    <option value="other" className="text-[#1C1C1C]">Altro</option>
                  </select>
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Messaggio"
                    className="w-full bg-transparent border-b border-white/30 py-3 text-white placeholder-white/50 focus:border-[#C9A962] focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button type="submit" className="btn-gold w-full">
                  Invia Richiesta
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#0A0A0A] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            {/* Logo */}
            <div className="text-center lg:text-left">
              <h3 className="font-display text-2xl">
                Tennis <span className="italic">Mira</span>
              </h3>
              <p className="text-xs tracking-widest text-white/50 mt-1">VENEZIA</p>
            </div>

            {/* Social Links */}
            <div className="flex gap-6">
              <a href="#" className="text-white/50 hover:text-[#C9A962] transition-colors text-xs tracking-widest uppercase">
                Instagram
              </a>
              <a href="#" className="text-white/50 hover:text-[#C9A962] transition-colors text-xs tracking-widest uppercase">
                Facebook
              </a>
              <a href="#" className="text-white/50 hover:text-[#C9A962] transition-colors text-xs tracking-widest uppercase">
                YouTube
              </a>
            </div>

            {/* Copyright */}
            <div className="text-center lg:text-right">
              <p className="text-xs tracking-widest text-white/40">
                © 2024 Tennis Mira. Tutti i diritti riservati.
              </p>
            </div>
          </div>

          {/* Decorative Line */}
          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-xs text-white/30 tracking-[0.5em] uppercase">
              L&apos;eccellenza del tennis italiano
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
