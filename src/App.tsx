import {useEffect, useRef, useState} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  MessageCircle,
  Phone,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {Lightbox} from './components/Lightbox';
import {OrnamentalDivider, SacredMotif} from './components/SacredMotif';
import {SafeImage} from './components/SafeImage';
import {
  BEEJ_MANTRA,
  CONTACT,
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  HERO_LIVE_VIDEO,
  IMAGES,
  PUJA_CATEGORIES,
  PUJA_SERVICES,
  getWhatsAppUrl,
  type PujaCategory,
} from './data/pujaData';

const NAV_LINKS = [
  {href: '#about', label: 'परिचय'},
  {href: '#services', label: 'पूजा सेवाएं'},
  {href: '#temple', label: 'मंदिर'},
  {href: '#gallery', label: 'गैलरी'},
  {href: '#booking', label: 'Booking'},
] as const;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState<'photo' | 'video'>('photo');
  const [heroVideoMuted, setHeroVideoMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<PujaCategory>('all');
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'photos' | 'videos'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mantraCopied, setMantraCopied] = useState(false);

  // Auto-rotate hero background one by one: first photo (6s), then video (10s)
  useEffect(() => {
    const duration = heroSlide === 'photo' ? 6000 : 10000;
    const timer = window.setTimeout(() => {
      setHeroSlide((prev) => (prev === 'photo' ? 'video' : 'photo'));
    }, duration);
    return () => window.clearTimeout(timer);
  }, [heroSlide]);

  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;
    if (heroSlide === 'video') {
      videoEl.currentTime = 0;
      void videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [heroSlide]);

  const handleCopyMantra = async () => {
    try {
      await navigator.clipboard.writeText(BEEJ_MANTRA);
      setMantraCopied(true);
      setTimeout(() => setMantraCopied(false), 2200);
    } catch {
      setMantraCopied(false);
    }
  };

  const filteredServices =
    activeCategory === 'all'
      ? PUJA_SERVICES
      : PUJA_SERVICES.filter((service) => service.category === activeCategory);

  const photoServices = PUJA_SERVICES.slice(0, 5);
  const editorialServices = PUJA_SERVICES.slice(5);
  const featuredService = photoServices[0];
  const secondService = photoServices[1];
  const rowTwoServices = photoServices.slice(2, 5);

  return (
    <div id="home" className="min-h-screen bg-white text-[#1F1F1F]">
      {/* Sticky Single-Row 3-Zone Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg sm:text-xl font-normal tracking-tight text-[#8B160D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B160D]"
          >
            {CONTACT.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-700"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#8B160D] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#8B160D] after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (mobile shows menu button) */}
          <div className="flex items-center shrink-0">
            <a
              href={CONTACT.phoneHref}
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#8B160D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6E1109] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B160D] whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5" />
              कॉल करें
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#8B160D] transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B160D] cursor-pointer"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {menuOpen && (
          <nav
            aria-label="मोबाइल नेविगेशन"
            className="md:hidden border-t border-neutral-200 bg-white px-6 py-5"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100 hover:text-[#8B160D]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-neutral-200 flex gap-3">
              <a
                href={CONTACT.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#8B160D] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="bg-white">
        {/* Hero Section — White Theme with Auto-Rotating Live Background (Photo first, then Video) */}
        <section className="relative overflow-hidden border-b border-neutral-200 bg-white text-[#1F1F1F]">
          {/* Slide 1: Maa Baglamukhi Live Darshan Photo Background */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ${
              heroSlide === 'photo' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src={IMAGES.maaDarshan}
              alt=""
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-15 blur-md scale-110"
            />
            <div className="absolute inset-y-0 right-0 w-full sm:w-[60%] lg:w-[46%] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={IMAGES.maaDarshan}
                alt="माँ बगलामुखी लाइव दर्शन"
                loading="eager"
                className="h-full w-full object-contain object-center sm:object-right opacity-95"
              />
            </div>
          </div>

          {/* Slide 2: Sacred Havan Video Background */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ${
              heroSlide === 'video' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <video
              ref={heroVideoRef}
              src={HERO_LIVE_VIDEO}
              loop
              muted={heroVideoMuted}
              playsInline
              preload="auto"
              className="h-full w-full object-cover object-center opacity-80"
            />
          </div>

          {/* Clean White Gradient Scrim for Crisp Text Contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-white/30"
          />

          <div className="relative mx-auto flex min-h-[400px] sm:min-h-[450px] lg:min-h-[490px] max-w-6xl flex-col justify-between px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="max-w-xl my-auto">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-[#8B160D] tracking-wide">
                <span>॥ जय माँ पीताम्बरा ॥</span>
                <span aria-hidden="true" className="text-neutral-400">
                  ·
                </span>
                <span className="text-[#9E6A10]">लाइव दर्शन</span>
                <span aria-hidden="true" className="text-neutral-400">
                  ·
                </span>
                <span className="tabular-nums text-neutral-700">
                  {CONTACT.phoneDisplay}
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.18] text-[#1F1F1F]">
                माँ बगलामुखी की कृपा से{' '}
                <span className="text-[#8B160D]">जीवन में सुख और शांति</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-[1.8] text-neutral-700 max-w-lg">
                पंडित बालकृष्ण शास्त्री के माध्यम से माँ बगलामुखी पूजा, हवन, अनुष्ठान एवं
                वैदिक धार्मिक सेवाओं की जानकारी प्राप्त करें। आज ही संपर्क करें।
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl('नमस्ते पंडित जी, मुझे माँ बगलामुखी पूजा की जानकारी चाहिए।')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#16793D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#126231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16793D] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#1F1F1F] transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B160D] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#8B160D]" />
                  कॉल करें
                </a>
              </div>
            </div>

            {/* Subtle Compact Slide Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="बैकग्राउंड दृश्य बदलें"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white/90 p-1 backdrop-blur-xs shadow-xs"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={heroSlide === 'photo'}
                  onClick={() => setHeroSlide('photo')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    heroSlide === 'photo'
                      ? 'bg-[#8B160D] text-white'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  1. माँ दर्शन
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={heroSlide === 'video'}
                  onClick={() => setHeroSlide('video')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    heroSlide === 'video'
                      ? 'bg-[#8B160D] text-white'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  2. हवन वीडियो
                </button>
              </div>

              {heroSlide === 'video' && (
                <button
                  type="button"
                  onClick={() => setHeroVideoMuted((prev) => !prev)}
                  aria-label={heroVideoMuted ? 'आवाज़ चालू करें' : 'आवाज़ बंद करें'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-800 backdrop-blur-xs transition-colors hover:bg-white cursor-pointer"
                >
                  {heroVideoMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      म्यूट
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" />
                      आवाज़ चालू
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Quiet 3-column Traditional Foundation Strip */}
        <section className="border-b border-neutral-200 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 px-5 sm:px-8">
            <div className="py-5 sm:pr-6">
              <p className="font-display text-lg text-[#8B160D]">वैदिक विधि-विधान</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                शास्त्रोक्त मंत्रोच्चार के साथ हवन, पूजन एवं अनुष्ठान
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-display text-lg text-[#8B160D]">माँ पीताम्बरा आराधना</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                हवन, बगलामुखी अनुष्ठान एवं विशेष दोष शांति पूजा
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-display text-lg text-[#8B160D]">प्रत्यक्ष परामर्श एवं बुकिंग</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                कॉल व WhatsApp द्वारा सहज पूजा जानकारी:{' '}
                <span className="tabular-nums font-medium text-[#1F1F1F]">
                  {CONTACT.phoneDisplay}
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-white mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-xl border border-neutral-200 bg-white">
              <SafeImage
                src={IMAGES.pujaKalash}
                alt="वैदिक पूजन सामग्री, तांबे का कलश, रुद्राक्ष माला और पीले फूल"
                fallbackTitle={CONTACT.name}
                className="h-[550px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-neutral-500">
                परिचय · {CONTACT.subtitle}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#8B160D] leading-tight">
                {CONTACT.name}
              </h2>
              <p className="mt-6 text-base leading-[1.95] text-neutral-700">
                जय माँ बगलामुखी। हमारे यहाँ विभिन्न धार्मिक पूजा-पाठ, हवन, अनुष्ठान एवं
                वैदिक कर्मकांड के लिए संपर्क कर सकते हैं। प्रत्येक अनुष्ठान श्रद्धा, पवित्रता
                और पारंपरिक वैदिक परंपरा के अनुरूप संपन्न किया जाता है।
              </p>
              <p className="mt-4 text-base leading-[1.95] text-neutral-600">
                माँ बगलामुखी की आराधना एवं पूजा से संबंधित जानकारी, शुभ मुहूर्त तथा पूजा की
                बुकिंग के लिए हमें सीधे कॉल या WhatsApp करें।
              </p>

              <div className="mt-8 pt-7 border-t border-neutral-200 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl('जय माँ बगलामुखी! मुझे पूजा के संबंध में जानकारी चाहिए।')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#16793D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#126231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16793D] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  संपर्क करें
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F1F1F] tabular-nums hover:text-[#8B160D] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#8B160D]" />
                  +91 {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section — Clean White Editorial Bento Grid + Category Filter */}
        <section id="services" className="border-y border-neutral-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-neutral-500">
                  पूजा सेवाएं · वैदिक कर्मकांड
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#8B160D]">
                  हमारी पूजा एवं धार्मिक सेवाएं
                </h2>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="पूजा श्रेणी फ़िल्टर"
                className="flex flex-wrap items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-100 p-1"
              >
                {PUJA_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#8B160D] text-white'
                          : 'text-neutral-700 hover:bg-white hover:text-[#1F1F1F]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeCategory === 'all' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Row 1: Featured 2-col card (01) */}
                  <article className="group md:col-span-2 flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="relative h-64 sm:h-72 overflow-hidden bg-neutral-100">
                      <SafeImage
                        src={featuredService.image!}
                        alt={featuredService.imageAlt}
                        fallbackTitle={featuredService.title}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${featuredService.imagePosition ?? ''}`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="text-xs font-medium tabular-nums text-neutral-500">
                          {featuredService.index}. {featuredService.kicker}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl text-[#8B160D]">
                          {featuredService.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-[1.85] text-neutral-600 max-w-xl">
                          {featuredService.description}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-100">
                        <a
                          href={getWhatsAppUrl(`${featuredService.title} की जानकारी चाहिए`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#16793D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#126231] whitespace-nowrap"
                        >
                          पूछताछ करें
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={CONTACT.phoneHref}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#8B160D] transition-colors whitespace-nowrap"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          कॉल करें
                        </a>
                      </div>
                    </div>
                  </article>

                  {/* Row 1: Secondary 1-col card (02) */}
                  <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="relative h-56 lg:h-72 overflow-hidden bg-neutral-100">
                      <SafeImage
                        src={secondService.image!}
                        alt={secondService.imageAlt}
                        fallbackTitle={secondService.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-medium tabular-nums text-neutral-500">
                          {secondService.index}. {secondService.kicker}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl text-[#8B160D]">
                          {secondService.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-[1.8] text-neutral-600">
                          {secondService.description}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-100">
                        <a
                          href={getWhatsAppUrl(`${secondService.title} की जानकारी चाहिए`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#16793D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#126231] whitespace-nowrap"
                        >
                          पूछताछ करें
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={CONTACT.phoneHref}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#8B160D] transition-colors whitespace-nowrap"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          कॉल करें
                        </a>
                      </div>
                    </div>
                  </article>

                  {/* Row 2: Three 1-col photo cards (03, 04, 05) */}
                  {rowTwoServices.map((service) => (
                    <article
                      key={service.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="relative h-52 overflow-hidden bg-neutral-100">
                        <SafeImage
                          src={service.image!}
                          alt={service.imageAlt}
                          fallbackTitle={service.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-xs font-medium tabular-nums text-neutral-500">
                            {service.index}. {service.kicker}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl text-[#8B160D]">
                            {service.title}
                          </h3>
                          <p className="mt-2 text-sm leading-[1.8] text-neutral-600">
                            {service.description}
                          </p>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-100">
                          <a
                            href={getWhatsAppUrl(`${service.title} की जानकारी चाहिए`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16793D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#126231] whitespace-nowrap"
                          >
                            पूछताछ करें
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={CONTACT.phoneHref}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#8B160D] transition-colors whitespace-nowrap"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            कॉल करें
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Balanced 2x3 Ritual Grid (06 - 11) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {editorialServices.map((service) => (
                    <article
                      key={service.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {service.image ? (
                        <div className="relative h-52 overflow-hidden bg-neutral-100">
                          <SafeImage
                            src={service.image}
                            alt={service.imageAlt}
                            fallbackTitle={service.title}
                            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${service.imagePosition ?? ''}`}
                          />
                        </div>
                      ) : (
                        <div className="flex h-52 flex-col items-center justify-center bg-neutral-50 border-b border-neutral-200 text-[#8B160D] p-6 text-center">
                          <SacredMotif className="w-20 h-20 opacity-80" />
                          <span className="mt-2.5 text-xs tracking-widest text-neutral-600">
                            ॥ ॐ त्र्यम्बकं यजामहे ॥
                          </span>
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-xs font-medium tabular-nums text-neutral-500">
                            {service.index}. {service.kicker}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl text-[#8B160D]">
                            {service.title}
                          </h3>
                          <p className="mt-2 text-sm leading-[1.8] text-neutral-600">
                            {service.description}
                          </p>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-100">
                          <a
                            href={getWhatsAppUrl(`${service.title} की जानकारी चाहिए`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16793D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#126231] whitespace-nowrap"
                          >
                            पूछताछ करें
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={CONTACT.phoneHref}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#8B160D] transition-colors whitespace-nowrap"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            कॉल करें
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                  <article
                    key={service.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {service.image ? (
                      <div className="relative h-52 overflow-hidden bg-neutral-100">
                        <SafeImage
                          src={service.image}
                          alt={service.imageAlt}
                          fallbackTitle={service.title}
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${service.imagePosition ?? ''}`}
                        />
                      </div>
                    ) : (
                      <div className="flex h-52 flex-col items-center justify-center bg-neutral-50 border-b border-neutral-200 text-[#8B160D] p-6 text-center">
                        <SacredMotif className="w-20 h-20 opacity-80" />
                        <span className="mt-2.5 text-xs tracking-widest text-neutral-600">
                          ॥ ॐ त्र्यम्बकं यजामहे ॥
                        </span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-medium tabular-nums text-neutral-500">
                          {service.index}. {service.kicker}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl text-[#8B160D]">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-[1.8] text-neutral-600">
                          {service.description}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-100">
                        <a
                          href={getWhatsAppUrl(`${service.title} की जानकारी चाहिए`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#16793D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#126231] whitespace-nowrap"
                        >
                          पूछताछ करें
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={CONTACT.phoneHref}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#8B160D] transition-colors whitespace-nowrap"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          कॉल करें
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Temple Feature Band — Clean White */}
        <section id="temple" className="border-b border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <SafeImage
                  src={IMAGES.templeSanctum}
                  alt="पीले गेंदे के फूलों से सजा श्री माँ बगलामुखी मंदिर परिसर"
                  fallbackTitle="माँ बगलामुखी मंदिर"
                  className="h-64 sm:h-80 lg:h-full w-full object-cover object-center"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider text-neutral-500">
                  दस महाविद्या · माँ पीताम्बरा
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-[#8B160D]">
                  माँ बगलामुखी मंदिर
                </h2>
                <p className="mt-5 text-base leading-[1.95] text-neutral-700">
                  माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या मानी जाती हैं। माँ पीताम्बरा की
                  आराधना श्रद्धा, पीत वस्त्र और भक्ति के साथ की जाती है। मंदिर, पूजा विधि एवं दर्शन
                  से संबंधित जानकारी के लिए संपर्क करें।
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={getWhatsAppUrl('नमस्ते पंडित जी, मुझे माँ बगलामुखी मंदिर एवं पूजा विधि की जानकारी चाहिए।')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#16793D] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#126231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16793D] whitespace-nowrap"
                  >
                    पूजा की जानकारी लें
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#1F1F1F] transition-colors hover:bg-neutral-50 whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 text-[#8B160D]" />
                    कॉल करें
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sacred Beej Mantra Section — Clean White */}
        <section className="bg-white mx-auto max-w-4xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="rounded-xl border border-neutral-200 bg-white p-2">
            <div className="rounded-lg border border-neutral-200 bg-white px-6 py-12 sm:px-12 sm:py-16 text-center">
              <p className="text-xs font-semibold tracking-wider text-neutral-500">
                पवित्र जाप मंत्र
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#8B160D]">
                ॥ माँ बगलामुखी बीज मंत्र ॥
              </h2>
              <p className="mt-7 font-display text-2xl sm:text-4xl leading-[1.6] text-[#1F1F1F]">
                {BEEJ_MANTRA}
              </p>
              <OrnamentalDivider className="my-7 text-[#8B160D]/60" />
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <p className="text-sm text-neutral-600">जय माँ बगलामुखी</p>
                <span aria-hidden="true" className="hidden sm:inline text-neutral-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={handleCopyMantra}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B160D] underline-offset-4 hover:underline cursor-pointer"
                >
                  {mantraCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#16793D]" />
                      मंत्र कॉपी हो गया
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      मंत्र कॉपी करें
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section (Photos + Videos) — Clean White */}
        <section id="gallery" className="bg-white mx-auto max-w-6xl px-5 sm:px-8 pb-20 lg:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-neutral-500">
                दर्शन एवं झलकियाँ
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#8B160D]">
                पूजा एवं मंदिर गैलरी
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="गैलरी फ़िल्टर"
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-100 p-1 self-start md:self-auto"
            >
              {(
                [
                  {id: 'all', label: 'सभी'},
                  {id: 'photos', label: 'तस्वीरें'},
                  {id: 'videos', label: 'वीडियो'},
                ] as const
              ).map((tab) => {
                const isActive = galleryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setGalleryFilter(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#8B160D] text-white'
                        : 'text-neutral-700 hover:bg-white hover:text-[#1F1F1F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6 Authentic Uploaded Photos (Balanced 2x3 Grid) */}
          {(galleryFilter === 'all' || galleryFilter === 'photos') && (
            <div className={galleryFilter === 'all' ? 'mb-12' : ''}>
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="text-xs font-semibold tracking-wider text-neutral-500">
                  दर्शन एवं अनुष्ठान तस्वीरें
                </p>
                <p className="text-xs text-neutral-500">
                  बड़ा देखने के लिए तस्वीर पर क्लिक करें
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {GALLERY_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B160D] cursor-pointer"
                  >
                    <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-100">
                      <SafeImage
                        src={photo.src}
                        alt={photo.alt}
                        fallbackTitle={photo.caption}
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${photo.objectPosition ?? 'object-center'}`}
                      />
                    </div>
                    <div className="px-4 py-3.5 border-t border-neutral-100">
                      <p className="font-display text-base text-[#1F1F1F] group-hover:text-[#8B160D] transition-colors">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Authentic Uploaded Videos */}
          {(galleryFilter === 'all' || galleryFilter === 'videos') && (
            <div>
              {galleryFilter === 'all' && (
                <p className="text-xs font-semibold tracking-wider text-neutral-500 mb-4">
                  पूजा एवं हवन वीडियो
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {GALLERY_VIDEOS.map((video) => (
                  <article
                    key={video.id}
                    className="overflow-hidden rounded-xl border border-neutral-200 bg-white flex flex-col"
                  >
                    <div className="relative bg-neutral-950 flex items-center justify-center">
                      <video
                        src={`${video.src}#t=0.5`}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={video.title}
                        className="w-full max-h-[340px] aspect-[9/16] object-contain bg-neutral-950"
                      >
                        आपका ब्राउज़र वीडियो चलाने में समर्थ नहीं है।
                      </video>
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="text-xs font-medium text-neutral-500">{video.subtitle}</p>
                      <h3 className="mt-1 font-display text-lg text-[#8B160D]">{video.title}</h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-600">
                        {video.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Simple Booking Section (Call & WhatsApp only) — Clean White */}
        <section id="booking" className="border-t border-neutral-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl text-[#8B160D]">Booking</h2>
            <p className="mt-3 font-display text-2xl sm:text-3xl tabular-nums text-[#1F1F1F]">
              {CONTACT.phoneDisplay}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B160D] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E1109] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href={getWhatsAppUrl('नमस्ते पंडित जी, मुझे पूजा बुक करनी है।')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#16793D] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#126231] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Clean White Footer */}
      <footer className="border-t border-neutral-200 bg-white text-neutral-700">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-neutral-200 pb-8">
            <div className="text-center md:text-left">
              <p className="font-display text-2xl text-[#8B160D]">{CONTACT.name}</p>
              <p className="mt-1 text-xs text-neutral-500">
                माँ बगलामुखी पूजा एवं धार्मिक अनुष्ठान
              </p>
            </div>
            <nav aria-label="फुटर लिंक" className="flex flex-wrap justify-center gap-6 text-xs">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-neutral-600 transition-colors hover:text-[#8B160D] whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <p>© 2026 {CONTACT.englishName}. All Rights Reserved.</p>
            <p className="text-[#8B160D] font-medium">॥ जय माँ बगलामुखी ॥</p>
          </div>
        </div>
      </footer>

      {/* Floating Quick Action Buttons (Compact) */}
      <div className="fixed right-4 bottom-5 z-30 flex flex-col gap-2.5">
        <a
          href={getWhatsAppUrl('नमस्ते पंडित जी, मुझे पूजा की जानकारी चाहिए।')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp पर संदेश भेजें"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#16793D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#126231] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16793D]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={CONTACT.phoneHref}
          aria-label="पंडित जी को कॉल करें"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8B160D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#6E1109] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B160D]"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Full-Screen Photo Lightbox */}
      <Lightbox
        items={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={(index) => setLightboxIndex(index)}
      />
    </div>
  );
}
