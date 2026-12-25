"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import gallery02 from "../public/images/gallery/follicare-02.webp";
import gallery04 from "../public/images/gallery/follicare-04.webp";
import gallery05 from "../public/images/gallery/follicare-05.webp";
import gallery06 from "../public/images/gallery/follicare-06.webp";
import gallery07 from "../public/images/gallery/follicare-07.webp";
import gallery08 from "../public/images/gallery/follicare-08.webp";
import gallery09 from "../public/images/gallery/follicare-09.webp";
import gallery10 from "../public/images/gallery/follicare-10.webp";
import AppointmentForm from "./AppointmentForm";
import { trackFaqOpen, trackGalleryNavigate, trackGalleryOpen, trackSectionView } from "@/lib/analytics";
import TrackingPreferences from "./TrackingPreferences";

const mobileBarKey = "follicare-mobile-booking-bar-dismissed";
const mobileBarChangeEvent = "follicare-mobile-booking-bar-change";
const serviceMarqueePixelsPerMs = 0.08;
const clinicMapQuery = encodeURIComponent("Follicare Dermatology - Dr Sushil Singh, SN Roy Road, Kolkata");

function subscribeMobileBar(onChange: () => void) {
  window.addEventListener(mobileBarChangeEvent, onChange);
  return () => window.removeEventListener(mobileBarChangeEvent, onChange);
}

function getMobileBarVisible() {
  return window.sessionStorage.getItem(mobileBarKey) !== "true";
}

function getMobileBarServerVisible() {
  return true;
}

const treatments = [
  { title: "Hair Transplant", image: "/images/services/hair-transplant.avif", width: 1254, height: 1254, alt: "Dermatologist performing a hair transplant procedure" },
  { title: "Acne & Scar Treatment", image: "/images/services/acne-scar.avif", width: 1440, height: 1440, alt: "Close-up of skin with freckles" },
  { title: "PRP Therapy", image: "/images/services/prp.avif", width: 1440, height: 960, alt: "Patient receiving a scalp treatment" },
  { title: "Melasma Treatment", image: "/images/services/melasma.avif", width: 1440, height: 660, alt: "Before and after images showing melasma treatment" },
  { title: "GFC Therapy", image: "/images/services/gfc.avif", width: 1200, height: 800, alt: "Blood sample prepared for growth factor treatment" },
  { title: "Laser Treatment", image: "/images/services/laser.avif", width: 650, height: 460, alt: "Laser treatment being applied to facial skin" },
  { title: "Mesotherapy", image: "/images/services/mesotherapy.avif", width: 1025, height: 680, alt: "Scalp mesotherapy procedure" },
  { title: "Chemical Peel", image: "/images/services/chemical-peel.avif", width: 600, height: 400, alt: "Patient receiving a facial peel treatment" },
  { title: "LLL Therapy", image: "/images/services/lllt.avif", width: 800, height: 800, alt: "Patient receiving low-level laser light therapy" },
  { title: "Hydrafacial", image: "/images/services/hydrafacial.avif", width: 1440, height: 960, alt: "Patient receiving a hydrafacial treatment" },
  { title: "Alopecia Areata Treatment", image: "/images/services/alopecia-areata.avif", width: 517, height: 674, alt: "Dermatologist examining a patch of hair loss" },
  { title: "Botox", image: "/images/services/botox.avif", width: 1440, height: 960, alt: "Botox injection treatment" },
];

const faqs = [
  { question: "When should I consult a Hair Specialist in Kolkata?", answer: "Book a visit if you notice any of these signs: More than 100 strands falling each day, A hair part that looks wider, receding temples, or Sudden patchy loss. The sooner you start a proper Hair Fall Treatment in Kolkata, the better." },
  { question: "Is Hair Fall Treatment in Kolkata painful?", answer: "PRP and GFC treatment cause only a slight prickling sensation. It is easily manageable for most patients. During FUE transplantation, local anesthesia makes your scalp completely numb. You will not feel any discomfort throughout the process." },
  { question: "How do I know which Hair Loss Treatment in Kolkata will suit me?", answer: "The right treatment option will be decided by your doctor during the consultation session. This is done by a competent Hair Loss Doctor in Kolkata after assessing your hair density, donor sites, and scalp health." },
  { question: "Can female patients get a Hair Fall Treatment in Kolkata at Follicare Dermatology?", answer: "Yes. Thinning hair and a wider parting are common in women. A dedicated Hair Specialist in Kolkata offers safe, non-surgical options for women. These include PRP, GFC and medical scalp therapies." },
  { question: "How long does it take to see results from a Hair Loss Treatment in Kolkata?", answer: "PRP and GFC usually cut shedding within 4 to 8 weeks. After a transplant, new permanent hair starts to sprout around months 3 to 4. Full density shows in 8 to 12 months." },
];

const galleryPhotos = [
  { src: gallery10, alt: "Dr. Sushil Singh at the Follicare reception desk", focus: "center" },
  { src: gallery04, alt: "Dr. Sushil Singh speaking at a dermatology conference", focus: "center" },
  { src: gallery05, alt: "Presentation at a dermatology conference", focus: "center" },
  { src: gallery08, alt: "Seating area at Follicare Dermatology", focus: "center" },
  { src: gallery02, alt: "Follicare Dermatology reception desk", focus: "center 30%" },
  { src: gallery06, alt: "Dr. Sushil Singh at an event", focus: "center 10%" },
  { src: gallery07, alt: "Dr. Sushil Singh in a consultation room", focus: "center 20%" },
  { src: gallery09, alt: "Dr. Sushil Singh in the clinic", focus: "center 8%" },
];
const galleryLeadCount = 4;
type GalleryPhoto = (typeof galleryPhotos)[number];
const loadedGalleryPhotos = new Set<string>();

function GalleryImage({ photo, alt, sizes, loading, style }: { photo: GalleryPhoto; alt: string; sizes: string; loading?: "eager" | "lazy"; style?: CSSProperties }) {
  const [loaded, setLoaded] = useState(() => loadedGalleryPhotos.has(photo.src.src));
  return (
    <Image
      src={photo.src}
      alt={alt}
      sizes={sizes}
      loading={loading}
      placeholder={loaded ? "empty" : "blur"}
      className={loaded ? "gallery-photo-loaded" : "gallery-photo-loading"}
      style={style}
      onLoad={() => {
        loadedGalleryPhotos.add(photo.src.src);
        setLoaded(true);
      }}
    />
  );
}

export default function LandingPage() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const treatmentTrackRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const galleryDialogRef = useRef<HTMLDialogElement>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryTransition, setGalleryTransition] = useState<{ to: number; direction: -1 | 1 } | null>(null);
  const galleryTransitionRef = useRef(false);
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState<number | null>(null);
  const marqueeResumeAtRef = useRef(0);
  const resumeMarqueeAfterDialogRef = useRef<(() => void) | null>(null);
  const pointerOpenedCardDialogRef = useRef(false);
  const mapRef = useRef<HTMLIFrameElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const popupOpenedThisLoadRef = useRef(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const mobileBarVisible = useSyncExternalStore(subscribeMobileBar, getMobileBarVisible, getMobileBarServerVisible);

  const openDialog = useCallback(() => {
    popupOpenedThisLoadRef.current = true;
    setDialogOpen(true);
  }, []);

  useEffect(() => {
    const seen = new Set<string>();
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = entry.target.id;
        if (!entry.isIntersecting || seen.has(id)) continue;
        seen.add(id);
        trackSectionView(id);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.25 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
  }, []);

  const handleDialogClose = useCallback(() => {
    setDialogOpen(false);
    if (pointerOpenedCardDialogRef.current) resumeMarqueeAfterDialogRef.current?.();
    pointerOpenedCardDialogRef.current = false;
  }, []);

  const scrollTreatments = (direction: -1 | 1) => {
    const track = treatmentTrackRef.current;
    const card = track?.querySelector<HTMLElement>(".treatment-card");
    if (!track || !card) return;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    marqueeResumeAtRef.current = performance.now() + 800;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  const scrollGallery = (direction: -1 | 1) => {
    if (galleryTransitionRef.current) return;
    trackGalleryNavigate(direction === -1 ? "previous" : "next");
    const next = (galleryIndex + direction + galleryLeadCount) % galleryLeadCount;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGalleryIndex(next);
      return;
    }
    galleryTransitionRef.current = true;
    setGalleryTransition({ to: next, direction });
  };

  const renderGalleryMosaic = (startIndex: number, phase: "idle" | "incoming" | "outgoing") => (
    <div
      className={`gallery-mosaic${phase === "idle" ? "" : ` gallery-mosaic--${phase}`}`}
      data-direction={galleryTransition?.direction === -1 ? "previous" : "next"}
      aria-hidden={phase === "idle" ? undefined : true}
      inert={phase !== "idle"}
      onAnimationEnd={phase === "incoming" ? (event) => {
        if (event.target !== event.currentTarget || !galleryTransition) return;
        setGalleryIndex(galleryTransition.to);
        setGalleryTransition(null);
        galleryTransitionRef.current = false;
      } : undefined}
    >
      {Array.from({ length: 5 }, (_, offset) => galleryPhotos[(startIndex + offset) % galleryPhotos.length]).map((photo, index) => (
        <button className="gallery-tile" type="button" key={photo.src.src} aria-label={`Open photo: ${photo.alt}`} onClick={() => { trackGalleryOpen(galleryPhotos.indexOf(photo) + 1); setSelectedGalleryPhoto(galleryPhotos.indexOf(photo)); }}>
          <GalleryImage photo={photo} alt="" sizes={index === 0 ? "(max-width: 700px) 94vw, 50vw" : "(max-width: 700px) 46vw, 25vw"} loading={phase === "incoming" ? "eager" : undefined} style={{ objectPosition: photo.focus }} />
        </button>
      ))}
    </div>
  );

  useEffect(() => {
    const dialog = galleryDialogRef.current;
    if (!dialog) return;
    if (selectedGalleryPhoto !== null && !dialog.open) dialog.showModal();
    if (selectedGalleryPhoto === null && dialog.open) dialog.close();
  }, [selectedGalleryPhoto]);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.2 });
    observer.observe(gallery);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || reducedMotion.matches || selectedGalleryPhoto !== null || galleryTransitionRef.current || gallery.matches(":hover") || gallery.contains(document.activeElement)) return;
      galleryTransitionRef.current = true;
      setGalleryTransition({ to: (galleryIndex + 1) % galleryLeadCount, direction: 1 });
    }, 3500);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, [galleryIndex, selectedGalleryPhoto]);

  useEffect(() => {
    const track = treatmentTrackRef.current;
    if (!track) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let visible = false;
    let hovering = false;
    let touching = false;
    let resumingAfterDialog = false;
    let resumeTimer = 0;

    const groupWidth = () => {
      const first = track.querySelector<HTMLElement>(".treatment-card");
      const next = track.querySelector<HTMLElement>(`.treatment-card:nth-child(${treatments.length + 1})`);
      return first && next ? next.offsetLeft - first.offsetLeft : 0;
    };
    const keepInMiddle = () => {
      const width = groupWidth();
      if (!width) return;
      if (track.scrollLeft < width) track.scrollLeft += width;
      if (track.scrollLeft >= width * 2) track.scrollLeft -= width;
    };
    resumeMarqueeAfterDialogRef.current = () => {
      window.clearTimeout(resumeTimer);
      touching = false;
      hovering = false;
      resumingAfterDialog = true;
      marqueeResumeAtRef.current = performance.now() + 250;
    };
    track.scrollLeft = groupWidth();

    const tick = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 0;
      lastTime = time;
      if (visible && !motionPreference.matches && (!hovering || resumingAfterDialog) && !touching && !document.hidden && time >= marqueeResumeAtRef.current) {
        track.scrollLeft += elapsed * serviceMarqueePixelsPerMs;
        keepInMiddle();
      }
      frame = window.requestAnimationFrame(tick);
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; })
      : null;
    if (observer) observer.observe(track);
    else visible = true;
    const onEnter = () => { resumingAfterDialog = false; hovering = true; };
    const onLeave = () => { resumingAfterDialog = false; hovering = track.contains(document.activeElement); };
    const onFocusIn = () => { resumingAfterDialog = false; hovering = true; };
    const onPointerMove = () => {
      if (!resumingAfterDialog) return;
      resumingAfterDialog = false;
      hovering = true;
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !track.contains(event.relatedTarget)) {
        resumingAfterDialog = false;
        hovering = track.matches(":hover");
      }
    };
    const onPointerDown = () => { touching = true; window.clearTimeout(resumeTimer); };
    const onPointerUp = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => { keepInMiddle(); touching = false; }, 2500);
    };
    const onResize = () => { keepInMiddle(); };
    track.addEventListener("pointerenter", onEnter);
    track.addEventListener("pointerleave", onLeave);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("focusin", onFocusIn);
    track.addEventListener("focusout", onFocusOut);
    track.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);
    frame = window.requestAnimationFrame(tick);
    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      resumeMarqueeAfterDialogRef.current = null;
      track.removeEventListener("pointerenter", onEnter);
      track.removeEventListener("pointerleave", onLeave);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("focusin", onFocusIn);
      track.removeEventListener("focusout", onFocusOut);
      track.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    if (dialogOpen) {
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [dialogOpen]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!("IntersectionObserver" in window)) {
      map.loading = "eager";
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      map.loading = "eager";
      observer.disconnect();
    }, { rootMargin: "1800px 0px" });
    observer.observe(map);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.classList.add("reveal-pending");
      observer.observe(target);
    }

    const showAll = () => {
      if (!motionPreference.matches) return;
      observer.disconnect();
      for (const target of targets) target.classList.remove("reveal-pending");
    };
    const revealOnFocus = (event: FocusEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-scroll-reveal].reveal-pending") : null;
      if (!target) return;
      target.classList.add("is-revealed");
      observer.unobserve(target);
    };
    motionPreference.addEventListener("change", showAll);
    document.addEventListener("focusin", revealOnFocus);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", showAll);
      document.removeEventListener("focusin", revealOnFocus);
      for (const target of targets) target.classList.remove("reveal-pending");
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!popupOpenedThisLoadRef.current) openDialog();
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [openDialog]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner container">
          <a className="brand" href="#hero" aria-label="Follicare Dermatology, back to top">
            <Image src="/images/logo.png" alt="Follicare Dermatology" width={168} height={105} priority />
          </a>
          <nav className="header-nav" aria-label="Main navigation">
            <a href="#care">Our Services</a>
            <a href="https://www.follicaredermatology.com/gallery">Gallery</a>
            <a href="#doctor">About Us</a>
            <a href="#faq">FAQs</a>
          </nav>
          <button className="button button-primary header-cta" type="button" onClick={() => openDialog()}>Get Consultation</button>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="hero" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow"><Image src="/images/star.svg" alt="" width={14} height={14} aria-hidden="true" />90+ Happy Patients</p>
              <h1 id="hero-heading">
                <span className="hero-heading-line"><span className="hero-word">Hair</span>{" "}<span className="hero-word">or</span>{" "}<span className="hero-word">skin</span>{" "}<span className="hero-word">concern?</span></span>{" "}
                <span className="hero-heading-line hero-heading-accent"><span className="hero-word">Let’s</span>{" "}<span className="hero-word">talk</span>{" "}<span className="hero-word">about</span>{" "}<span className="hero-word">it.</span></span>
              </h1>
              <p className="hero-lede">Tell us what’s on your mind. Ask about an appointment with Dr. Sushil Singh at Follicare Dermatology.</p>
              <button className="button button-primary hero-cta" type="button" onClick={() => openDialog()}>Book Appointment</button>
            </div>
            <div className="hero-visual">
              <div className="hero-photo-frame">
                <Image className="hero-photo" src="/images/dr-sushil-singh-hero.webp" alt="Dr. Sushil Singh at the Follicare reception desk" width={1341} height={1173} priority sizes="(min-width: 900px) 46vw, 100vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="care-section section-space" id="care" aria-labelledby="care-heading">
          <div className="container">
            <div className="section-heading care-heading" data-scroll-reveal="lede">
              <span className="section-pill">Our Services</span>
              <h2 id="care-heading">The right conversation starts with your concern.</h2>
              <p>Follicare lists hair and skin services across clinical and surgical care. Share what you would like to discuss.</p>
            </div>
            <div className="treatment-carousel" data-scroll-reveal="cards">
              <button className="treatment-arrow" type="button" aria-label="Scroll concerns left" aria-controls="treatment-track" onClick={() => scrollTreatments(-1)}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
              </button>
              <div className="treatment-track" id="treatment-track" ref={treatmentTrackRef} role="region" aria-roledescription="carousel" aria-label="Hair and skin services" tabIndex={0}>
                {[...treatments, ...treatments, ...treatments].map((item, index) => (
                  <button className="treatment-card" type="button" key={`${item.title}-${index}`} onPointerDown={() => { pointerOpenedCardDialogRef.current = true; }} onKeyDown={() => { pointerOpenedCardDialogRef.current = false; }} onClick={() => openDialog()} aria-label={`Discuss ${item.title}; open appointment form`} aria-hidden={index < treatments.length || index >= treatments.length * 2 ? true : undefined} tabIndex={index < treatments.length || index >= treatments.length * 2 ? -1 : undefined}>
                    <Image src={item.image} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 700px) 75vw, (max-width: 1100px) 40vw, 25vw" />
                    <span className="treatment-card-content">
                      <span className="treatment-card-title">{item.title}</span>
                      <span className="treatment-card-action">Discuss this service <span aria-hidden="true">↗</span></span>
                    </span>
                  </button>
                ))}
              </div>
              <button className="treatment-arrow" type="button" aria-label="Scroll concerns right" aria-controls="treatment-track" onClick={() => scrollTreatments(1)}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </section>

        <section className="doctor-section" id="doctor" aria-labelledby="doctor-heading">
          <div className="container doctor-grid">
            <div className="doctor-copy" data-scroll-reveal="lede">
              <span className="section-pill section-pill-on-dark">About Us</span>
              <h2 id="doctor-heading">Meet Dr.<br />Sushil Singh</h2>
              <p className="doctor-credentials">
                Consultant Dermatologist <span aria-hidden="true">&middot;</span>{" "}
                <span>MBBS, MD (DVL)</span>
              </p>
              <p>Dr. Singh leads the medical team at Follicare Dermatology. You can consult him about hair loss, scalp concerns and skin conditions.</p>
              <button className="button button-secondary" type="button" onClick={() => openDialog()}>Book Appointment</button>
            </div>
            <div className="doctor-portrait" data-scroll-reveal="portrait">
              <Image src="/images/doctor-cutout.webp" alt="Dr. Sushil Singh wearing a white coat" width={1145} height={1374} sizes="(max-width: 700px) 78vw, (max-width: 1100px) 48vw, 28vw" />
            </div>
          </div>
        </section>

        <section className="gallery-section section-space" id="gallery" aria-labelledby="gallery-heading" ref={galleryRef}>
          <div className="container">
            <div className="gallery-heading-row">
              <div>
                <span className="section-pill">Gallery</span>
                <h2 id="gallery-heading">A closer look at Follicare</h2>
                <p>Explore the clinic and moments from Dr. Singh’s work.</p>
              </div>
              <div className="gallery-controls">
                <button type="button" aria-label="Previous gallery photo" aria-controls="gallery-feature" onClick={() => scrollGallery(-1)}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
                </button>
                <button type="button" aria-label="Next gallery photo" aria-controls="gallery-feature" onClick={() => scrollGallery(1)}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </div>
            </div>
            <div className="gallery-viewer" id="gallery-feature" role="region" aria-label="Follicare photo gallery" aria-roledescription="slideshow">
              {renderGalleryMosaic(galleryIndex, galleryTransition ? "outgoing" : "idle")}
              {galleryTransition && renderGalleryMosaic(galleryTransition.to, "incoming")}
            </div>
          </div>
        </section>

        <dialog className="gallery-dialog" ref={galleryDialogRef} aria-label="Gallery photo viewer" onClose={() => setSelectedGalleryPhoto(null)} onClick={(event) => { if (event.target === galleryDialogRef.current) setSelectedGalleryPhoto(null); }} onKeyDown={(event) => {
          if (selectedGalleryPhoto === null) return;
          if (event.key === "ArrowLeft") { trackGalleryNavigate("previous"); setSelectedGalleryPhoto((selectedGalleryPhoto - 1 + galleryPhotos.length) % galleryPhotos.length); }
          if (event.key === "ArrowRight") { trackGalleryNavigate("next"); setSelectedGalleryPhoto((selectedGalleryPhoto + 1) % galleryPhotos.length); }
        }}>
          {selectedGalleryPhoto !== null && <div className="gallery-dialog-inner" data-lenis-prevent>
            <button className="gallery-dialog-close" type="button" aria-label="Close gallery photo" onClick={() => setSelectedGalleryPhoto(null)}>×</button>
            <button className="gallery-dialog-arrow" type="button" aria-label="Previous photo" onClick={() => { trackGalleryNavigate("previous"); setSelectedGalleryPhoto((selectedGalleryPhoto - 1 + galleryPhotos.length) % galleryPhotos.length); }}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
            </button>
            <figure className="gallery-dialog-figure">
              <GalleryImage key={galleryPhotos[selectedGalleryPhoto].src.src} photo={galleryPhotos[selectedGalleryPhoto]} alt={galleryPhotos[selectedGalleryPhoto].alt} sizes="95vw" loading="eager" />
              <figcaption>{selectedGalleryPhoto + 1} / {galleryPhotos.length}</figcaption>
            </figure>
            <button className="gallery-dialog-arrow" type="button" aria-label="Next photo" onClick={() => { trackGalleryNavigate("next"); setSelectedGalleryPhoto((selectedGalleryPhoto + 1) % galleryPhotos.length); }}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
            </button>
          </div>}
        </dialog>

        <section className="clinic-section section-space" id="clinic" aria-labelledby="clinic-heading">
          <div className="container clinic-grid">
            <div className="clinic-photo" data-slot="clinic" data-alt="Approved photograph of the Follicare reception area" data-scroll-reveal="rise">
              <Image src="/images/clinic.avif" alt="Reception area at Follicare Dermatology" width={936} height={806} sizes="(min-width: 900px) 50vw, 100vw" />
            </div>
            <div className="clinic-copy" data-scroll-reveal="lede">
              <span className="section-pill">Visit the Clinic</span>
              <h2 id="clinic-heading">Visit Follicare in Kolkata</h2>
              <p>The clinic is listed at 28/1 S.N. Roy Road, Chitrakamal Apartments, Ground Floor, Kolkata 700038.</p>
              <p>Choose morning, afternoon, or evening in the form. The clinic confirms the exact appointment time.</p>
              <button className="button button-primary" type="button" onClick={() => openDialog()}>Enquire Now</button>
            </div>
          </div>
        </section>

        <section className="faq-section section-space" id="faq" aria-labelledby="faq-heading">
          <div className="container faq-grid">
            <div className="faq-intro" data-scroll-reveal="lede">
              <span className="section-pill">FAQs</span>
              <h2 id="faq-heading">Need help? We’ve got answers.</h2>
              <p>Questions about hair care? Start with these common topics, then tell us what you would like to discuss.</p>
            </div>
            <div className="faq-list" data-scroll-reveal="list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className={`faq-item${isOpen ? " is-open" : ""}`} key={faq.question}>
                    <button id={`faq-trigger-${index}`} type="button" aria-expanded={isOpen} aria-controls={`faq-panel-${index}`} onClick={() => { if (!isOpen) trackFaqOpen(index + 1); setOpenFaq((current) => current === index ? null : index); }}>
                      <span className="faq-number" aria-hidden="true">{index + 1}.</span><span className="faq-question">{faq.question}</span>
                    </button>
                    <div className="faq-panel" id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-trigger-${index}`} aria-hidden={!isOpen}>
                      <div className="faq-panel-inner"><p>{faq.answer}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="booking-section section-space" id="book" aria-labelledby="booking-heading">
          <div className="container booking-grid">
            <div className="booking-card" data-scroll-reveal="rise">
              <div className="booking-copy">
                <span className="section-pill">Appointment enquiry</span>
                <h2 id="booking-heading">Book Your Appointment</h2>
                <p>Share a few details so the clinic can understand what you want to discuss.</p>
              </div>
              <AppointmentForm placement="embedded" />
            </div>
            <div className="booking-map" data-scroll-reveal="rise">
              <iframe ref={mapRef} title="Map of Follicare Dermatology in Kolkata" src={`https://maps.google.com/maps?q=${clinicMapQuery}&z=15&iwloc=near&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <a className="booking-map-profile" href="https://www.google.com/maps?cid=3911074273886274012" target="_blank" rel="noreferrer">
                <span className="booking-map-profile-label">Google Business Profile</span>
                <span className="booking-map-profile-name">Follicare Dermatology - Dr Sushil Singh</span>
                <span className="booking-map-profile-action">View profile <span aria-hidden="true">↗</span></span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main" data-scroll-reveal="rise">
            <div className="footer-brand">
              <a href="#top" aria-label="Follicare Dermatology, back to top"><Image src="/images/logo.png" alt="" width={168} height={105} /></a>
              <p>Hair and skin care in Kolkata. Start with the concern you want to discuss.</p>
            </div>
            <div className="footer-connect">
              <div className="footer-socials" aria-label="Follicare social profiles">
                <a href="https://www.instagram.com/follicaredermatology/" target="_blank" rel="noopener noreferrer" aria-label="Follicare on Instagram"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.facebook.com/people/Follicare-Dermatology/61597110760828/" target="_blank" rel="noopener noreferrer" aria-label="Follicare on Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.5 8H17V4.5A20 20 0 0 0 14.5 4C11.5 4 10 5.8 10 9v2H7v4h3v7h4v-7h3l.5-4H14V9c0-.7.2-1 1-1Z" /></svg></a>
                <a href="https://www.youtube.com/@FollicareDermatology" target="_blank" rel="noopener noreferrer" aria-label="Follicare on YouTube"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" /></svg></a>
              </div>
              <a className="footer-contact-link" href="mailto:follicareskinhairclinic@gmail.com"><span>Email</span>follicareskinhairclinic@gmail.com</a>
              <a className="footer-contact-link" href="tel:+919007074782"><span>Call</span>+91 90070 74782</a>
            </div>
            <div className="footer-action">
              <nav className="footer-nav" aria-label="Footer navigation">
                <a href="#care">Our Services</a>
                <a href="https://www.follicaredermatology.com/gallery">Gallery</a>
                <a href="#doctor">About Us</a>
                <a href="#faq">FAQs</a>
              </nav>
              <p>Have a hair or skin concern?</p>
              <button className="button button-secondary footer-booking-button" type="button" onClick={() => openDialog()}>Book Appointment</button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Follicare Dermatology. All rights reserved.</span>
            <div className="footer-legal">
              <a href="/privacy">Privacy Policy</a>
              <TrackingPreferences />
              <a href="https://www.follicaredermatology.com/accessibility-statement" target="_blank" rel="noopener noreferrer">Accessibility Statement</a>
              <a href="https://www.follicaredermatology.com/refund-policy" target="_blank" rel="noopener noreferrer">Refund Policy</a>
              <a href="https://www.follicaredermatology.com/terms-conditions" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a>
              <a href="https://www.follicaredermatology.com/contact-us" target="_blank" rel="noopener noreferrer">Contact</a>
            </div>
            <a className="footer-to-top" href="#top">Scroll to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>

      <button className="edge-cta" type="button" onClick={() => openDialog()}>Enquire Now</button>
      {mobileBarVisible && <div className="mobile-actions" aria-label="Quick appointment action">
        <button className="button button-primary" type="button" onClick={() => openDialog()}>Book Appointment</button>
        <button className="mobile-actions-close" type="button" aria-label="Dismiss booking bar" onClick={() => { window.sessionStorage.setItem(mobileBarKey, "true"); window.dispatchEvent(new Event(mobileBarChangeEvent)); }}>×</button>
      </div>}

      <dialog className="appointment-dialog" ref={dialogRef} onClose={handleDialogClose} onClick={(event) => { if (event.target === dialogRef.current) closeDialog(); }} aria-labelledby="dialog-heading">
        <div className="dialog-inner" data-lenis-prevent>
          <div className="dialog-top">
            <div><h2 id="dialog-heading">Book Appointment</h2></div>
            <button className="dialog-close" type="button" onClick={closeDialog} aria-label="Close appointment form">×</button>
          </div>
          <AppointmentForm placement="dialog" />
        </div>
      </dialog>
    </>
  );
}
