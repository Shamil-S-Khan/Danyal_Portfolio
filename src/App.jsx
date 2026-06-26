import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import * as THREE from "three";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  Instagram,
  Linkedin,
  Menu,
  Play,
  Sparkles,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const asset = (name) => `/assets/${name}`;

const navItems = [
  { label: "Home", href: "#top" },
  { label: "Portfolio", href: "#Portfolio" },
  { label: "About Me", href: "#About%20us" },
  { label: "Contact Me", href: "#Contact%20us" },
];

const services = [
  "Documentary Style Edits",
  "Cash Cow YouTube Edits",
  "Podcast Reels & Shorts",
  "Cinematic Edits",
  "Wedding Films",
  "Brand Commercials",
];

const clients = [
  { src: asset("client-1.png"), alt: "Client portrait" },
  { src: asset("client-2.png"), alt: "Client portrait" },
  { src: asset("client-3.jpg"), alt: "@deeninofficial" },
  { src: asset("client-4.png"), alt: "@furstonetravels" },
  { src: asset("client-5.jpg"), alt: "@ozairjk" },
];

const r2Url = (path) => {
  // Try using VITE_R2_URL from environment variables, fallback to custom domain
  let base = import.meta.env.VITE_R2_URL || "https://media.danyalshakeel.com";
  // Clean up any trailing /Portfolio Web or /Portfolio%20Web from the base URL
  const cleanBase = base.replace(/\/Portfolio%20Web\/?$/, "").replace(/\/Portfolio Web\/?$/, "");
  // Safely URL encode spaces and special characters
  return `${cleanBase}/${encodeURIComponent(path).replace(/%2F/g, "/")}`;
};

const verticalVideos = [
  {
    src: r2Url("Tqh Sample.mp4"),
    title: "TQH Media Sample",
    type: "Short-form",
    meta: "Faced Paced Typography for TQH",
    featured: true,
  },
  {
    src: r2Url("Portfolio Web/LEARNIFY MAY ad 1.mov"),
    title: "Learnify Ad 1",
    type: "Motion Graphics",
    meta: "Motion Graphics Ad for Learnify",
  },
  {
    src: r2Url("Portfolio Web/LEARNIFY MAY ad 2.mov"),
    title: "Learnify Ad 2",
    type: "Motion Graphics",
    meta: "Motion Graphics Ad for Learnify",
  },
  {
    src: r2Url("Portfolio Web/etrnl ad.mp4"),
    title: "Etrnl Ad",
    type: "Commercial",
    meta: "Retention based Premium Ad for Etrnl",
  },
  {
    src: r2Url("Portfolio Web/GIXXER final .mov"),
    title: "Gixxer Final",
    type: "Cinematic",
    meta: "Fast paced cinematic sequence",
  },
  {
    src: r2Url("Jonas x Danyal Sample.mp4"),
    title: "Jonas x Danyal Sample",
    type: "Cinematic Edit",
    meta: "Cinematic Edit",
  },
  {
    src: r2Url("Portfolio Web/Japan Highlights.mp4"),
    title: "Japan Highlight",
    type: "Cinematic Edit",
    meta: "Cinematic Edit",
  },
  {
    src: r2Url("Portfolio Web/FitStop Highlight 1.mp4"),
    title: "Fitstop Highlight 1",
    type: "Cinematic Edit",
    meta: "Cinematic Edit",
  },
  {
    src: r2Url("Portfolio Web/Fitstop Cinematic Logo Slice.mp4"),
    title: "Fitstop Cinematic Logo",
    type: "Cinematic Edit",
    meta: "Cinematic Edit",
  },
];

const horizontalVideos = [
  {
    src: r2Url("Portfolio Web/Deenin Final (Portf).mp4"),
    title: "Deenin Final",
    type: "Motion Graphics",
    meta: "Premium Product Pitch Motion Graphics",
  },
  {
    src: "https://www.youtube.com/embed/Ld1gNoTD60M?start=69&rel=0",
    title: "PipeBomb Podcast",
    type: "Podcast",
    meta: "Long format with Diary of a CEO Intro",
    isYouTube: true,
  },
  {
    src: "https://www.youtube.com/embed/JdbL5ih1UiY?rel=0",
    title: "OzairJK",
    type: "YouTube Video",
    meta: "Youtube Video For OzairJK",
    isYouTube: true,
  },
  {
    src: "https://www.youtube.com/embed/vAfAaW0VQF8?rel=0",
    title: "Saad Bazaz",
    type: "Podcast",
    meta: "Informative Podcast for YT",
    isYouTube: true,
  },
  {
    src: r2Url("Portfolio Web/3D Try Solitude Sfx.mp4"),
    title: "3D Try Solitude",
    type: "3D Motion",
    meta: "Created this 3D video from scrach",
  },
  {
    src: r2Url("Portfolio Web/Car Video Without Nazi light.mp4"),
    title: "Car Video WO Nazi",
    type: "Cinematic",
    meta: "Firs Ever Edit of Danyal",
  },
];

const faqs = [
  {
    question: "1. Do you offer revisions?",
    answer:
      "The process begins with an initial consultation where we discuss your project goals. I then provide design concepts, followed by revisions based on your feedback. Once the final design is approved, I deliver all the necessary assets.",
  },
  {
    question: "2. What type of videos do you edit?",
    answer:
      "I edit a wide range of content including cinematic videos, YouTube videos, reels/shorts, weddings, documentaries, promotional content, and more. Just let me know your vision!",
  },
  {
    question: "3. What’s your usual turnaround time?",
    answer:
      "It depends on the project length and complexity, but most edits are delivered within 3-7 days. Need it sooner? Just ask!",
  },
  {
    question: "4. Can you create custom video styles?",
    answer:
      "Yes! Whether you need a specific look, pace, or tone - I can adapt to your brand or channel style.",
  },
  {
    question: "5. Do you work with international clients?",
    answer:
      "Absolutely! I’ve worked with clients across multiple countries - everything is handled smoothly online.",
  },
  {
    question: "6. How can I book your video editing services?",
    answer:
      "You can reach out via the contact form or email me directly. Once I understand your project, I’ll send over a quote and timeline.",
  },
];

const cvUrl =
  "https://drive.google.com/file/d/1-ZkTPVqXywKJgTDFYdv4uXjt2c52TQfU/view?usp=sharing";
const calendlyUrl = "https://calendly.com/danyalshakeel22";

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reducedMotion;
}

function useSmoothScroll(disabled) {
  useEffect(() => {
    if (disabled) {
      return undefined;
    }

    let scroll = null;
    let disposed = false;

    const refresh = () => {
      scroll?.resize();
    };

    scroll = new LocomotiveScroll({
      lenisOptions: {
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.88,
      },
      scrollCallback: () => ScrollTrigger.update(),
    });

    ScrollTrigger.addEventListener("refresh", refresh);

    requestAnimationFrame(() => {
      if (disposed) return;
      scroll?.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      disposed = true;
      ScrollTrigger.removeEventListener("refresh", refresh);
      scroll?.destroy();
    };
  }, [disabled]);
}

function useGsapPageAnimations(rootRef, reducedMotion) {
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (reducedMotion) {
        gsap.set(root.querySelectorAll("[data-animate]"), {
          clearProps: "all",
          autoAlpha: 1,
        });
        return;
      }

      const q = gsap.utils.selector(root);
      const hero = q(".hero")[0];

      gsap
        .timeline({ defaults: { ease: "power4.out", duration: 0.78 } })
        .from(q(".site-header"), { autoAlpha: 0, y: -28, duration: 0.48 })
        .from(q(".school-badge"), { autoAlpha: 0, y: 20, duration: 0.52 }, "-=0.2")
        .from(q(".hero-person"), { autoAlpha: 0, y: 64, scale: 1.06 }, "-=0.4")
        .from(q(".hero-actions .btn"), { autoAlpha: 0, y: 22, stagger: 0.07 }, "-=0.38")
        .from(q(".clients-pill"), { autoAlpha: 0, x: 32 }, "-=0.38");

      if (hero && window.innerWidth >= 900) {
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "+=420",
          pin: true,
          pinSpacing: true,
        });
      }

      gsap.to(q(".hero-bg"), {
        scale: 1.14,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(q(".hero-person"), {
        yPercent: -10,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(q(".hero-scene"), {
        yPercent: 12,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      q("[data-animate]").forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 48,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
          },
        });
      });

      gsap.from(q(".reel-card"), {
        autoAlpha: 0,
        y: 70,
        rotate: 1.5,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: q(".reel-wall")[0],
          start: "top 76%",
        },
      });

      gsap.to(q(".reel-card-featured"), {
        y: -72,
        ease: "none",
        scrollTrigger: {
          trigger: q(".portfolio")[0],
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(q(".horizontal-card"), {
        autoAlpha: 0,
        y: 72,
        stagger: 0.14,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: q(".horizontal-grid")[0],
          start: "top 80%",
        },
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [reducedMotion], scope: rootRef },
  );
}

function HeroScene({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;

    if (!canvas || !container || reducedMotion) {
      return undefined;
    }

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    const group = new THREE.Group();
    scene.add(group);

    const particleCount = window.innerWidth < 768 ? 420 : 860;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i += 1) {
      const index = i * 3;
      positions[index] = (Math.random() - 0.5) * 9;
      positions[index + 1] = (Math.random() - 0.5) * 5.6;
      positions[index + 2] = (Math.random() - 0.5) * 4;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      blending: THREE.AdditiveBlending,
      color: 0x0091ff,
      depthWrite: false,
      opacity: 0.54,
      size: 0.018,
      transparent: true,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    let frame = 0;
    let scrollProgress = 0;
    const pointer = { x: 0, y: 0 };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)));
    };

    const animate = () => {
      particles.rotation.y += 0.0008;
      particles.rotation.x += 0.00025;

      camera.position.x += (pointer.x * 0.24 - camera.position.x) * 0.045;
      camera.position.y += (-pointer.y * 0.16 - camera.position.y) * 0.045;
      camera.position.z += (6 - scrollProgress * 1.1 - camera.position.z) * 0.04;
      group.rotation.y += (pointer.x * 0.08 - group.rotation.y) * 0.035;
      group.rotation.x += (-pointer.y * 0.05 - group.rotation.x) * 0.035;

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("scroll", onScroll, { passive: true });

    resize();
    onScroll();
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div className="hero-scene" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

function HeroOrbit({ items, reducedMotion }) {
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const ringGlowRef = useRef(null);
  const chipRefs = useRef([]);

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage) return undefined;

    const N = items.length;

    const layoutStatic = () => {
      const rect = stage.getBoundingClientRect();
      const rx = Math.min(rect.width * 0.336, 416);
      const ringSize = rx * 2;
      chipRefs.current.forEach((chip, i) => {
        if (!chip) return;
        const theta = (i / N) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(theta) * rx;
        const y = -Math.sin(theta) * rx * 0.31;
        chip.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`;
        chip.style.opacity = "1";
        chip.style.filter = "none";
      });
      if (ring) {
        ring.style.width = `${ringSize}px`;
        ring.style.height = `${ringSize}px`;
        ring.style.opacity = "1";
        ring.style.transform = "translate(-50%, -50%) rotateX(72deg)";
      }
    };

    if (reducedMotion) {
      layoutStatic();
      window.addEventListener("resize", layoutStatic);
      return () => window.removeEventListener("resize", layoutStatic);
    }

    const state = {
      spin: 0,
      tiltX: (62 * Math.PI) / 180,
      mouseRX: 0,
      mouseRY: 0,
      targetRX: 0,
      targetRY: 0,
      breathe: 0,
    };

    let frame = 0;
    let active = true;
    const introStart = performance.now();
    const INTRO_MS = 1100;

    const onMove = (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      state.targetRY = nx * 0.55;
      state.targetRX = -ny * 0.32;
    };

    const onLeave = () => {
      state.targetRX = 0;
      state.targetRY = 0;
    };

    const tick = () => {
      if (!active) return;

      const elapsed = performance.now() - introStart;
      const introRaw = Math.min(1, elapsed / INTRO_MS);
      const intro = 1 - Math.pow(1 - introRaw, 3);

      state.spin += 0.0072;
      state.breathe += 0.012;
      state.mouseRX += (state.targetRX - state.mouseRX) * 0.06;
      state.mouseRY += (state.targetRY - state.mouseRY) * 0.06;

      const rect = stage.getBoundingClientRect();
      const radius = Math.min(rect.width * 0.368, 496) + Math.sin(state.breathe) * 5;

      const tiltX = state.tiltX + state.mouseRX;
      const yawY = state.mouseRY;

      const cosTX = Math.cos(tiltX);
      const sinTX = Math.sin(tiltX);
      const cosYY = Math.cos(yawY);
      const sinYY = Math.sin(yawY);

      const persp = 1100;

      for (let i = 0; i < N; i += 1) {
        const chip = chipRefs.current[i];
        if (!chip) continue;
        const theta = state.spin + (i / N) * Math.PI * 2;

        let x = Math.cos(theta) * radius;
        let y = Math.sin(theta) * radius;
        let z = 0;

        const y1 = y * cosTX - z * sinTX;
        const z1 = y * sinTX + z * cosTX;
        y = y1;
        z = z1;

        const x2 = x * cosYY + z * sinYY;
        const z2 = -x * sinYY + z * cosYY;
        x = x2;
        z = z2;

        const scale = persp / (persp + z);
        const sx = x * scale;
        const sy = -y * scale;

        const depth = Math.max(0, Math.min(1, 0.5 - z / (radius * 2)));
        const scaleVisual = (0.74 + depth * 0.34) * (0.6 + intro * 0.4);
        const opacity = (0.28 + depth * 0.7) * intro;
        const blur = (1 - depth) * 1.4;
        const introOffset = (1 - intro) * 40;

        chip.style.transform = `translate(-50%, -50%) translate3d(${sx}px, ${sy + introOffset}px, 0) scale(${scaleVisual})`;
        chip.style.opacity = `${opacity}`;
        chip.style.zIndex = `${Math.round(depth * 100)}`;
        chip.style.filter = blur > 0.05 ? `blur(${blur}px)` : "none";
      }

      if (ring) {
        const ringSize = radius * 2;
        ring.style.width = `${ringSize}px`;
        ring.style.height = `${ringSize}px`;
        ring.style.opacity = `${intro}`;
        const ringScale = 0.86 + intro * 0.14;
        ring.style.transform = `translate(-50%, -50%) rotateY(${(yawY * 180) / Math.PI}deg) rotateX(${(tiltX * 180) / Math.PI}deg) scale(${ringScale})`;
      }
      if (ringGlowRef.current) {
        const glowSize = radius * 2.1;
        ringGlowRef.current.style.width = `${glowSize}px`;
        ringGlowRef.current.style.height = `${glowSize}px`;
        ringGlowRef.current.style.opacity = `${intro * 0.9}`;
      }

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", layoutStatic);
    frame = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", layoutStatic);
    };
  }, [items, reducedMotion]);

  return (
    <div className="hero-orbit" ref={stageRef} aria-hidden="true">
      <div className="hero-orbit-glow" ref={ringGlowRef} />
      <div className="hero-orbit-ring" ref={ringRef} />
      <div className="hero-orbit-chips">
        {items.map((item, i) => (
          <div
            className="hero-orbit-chip"
            key={item}
            ref={(el) => {
              chipRefs.current[i] = el;
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="top">
      <a className="logo-link" href="#top" data-scroll-to aria-label="Danyal home">
        <img src={asset("logo.png")} alt="Danyal Shakeel" />
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.label} href={item.href} data-scroll-to>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href={calendlyUrl}>
        Contact Me
        <ArrowUpRight size={18} />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} data-scroll-to onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero({ reducedMotion }) {
  return (
    <section className="hero" aria-labelledby="hero-title" data-scroll-section>
      <div className="hero-bg" />
      <HeroScene reducedMotion={reducedMotion} />

      <div className="school-badge">
        <Sparkles size={17} />
        <img src={asset("editing-skool.avif")} alt="" />
        <a href="https://www.editingskool.com/">Student of Editing Skool</a>
      </div>

      <HeroOrbit items={services} reducedMotion={reducedMotion} />

      <img className="hero-person" src={asset("hero-person.png")} alt="Danyal Shakeel" />

      <div className="hero-actions">
        <a className="btn btn-primary" href={cvUrl}>
          Download CV
          <ArrowUpRight size={18} />
        </a>
        <a className="btn btn-light" href={calendlyUrl}>
          Contact Me
          <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="clients-pill" aria-label="100 plus happy clients">
        <div className="client-avatars">
          {clients.map((client) => (
            <img key={client.src} src={client.src} alt={client.alt} />
          ))}
        </div>
        <strong>100+</strong>
        <span>Happy Clients</span>
      </div>
    </section>
  );
}

const journeyChapters = [
  {
    yearStart: "2019",
    yearEnd: "2021",
    role: "Junior Video Editor",
    body:
      "Started my editing journey with short-form content and client reels. Focused on mastering the fundamentals and storytelling flow.",
  },
  {
    yearStart: "2021",
    yearEnd: "2023",
    role: "Mid-Level Video Editor",
    body:
      "Expanded into YouTube, weddings, and commercial edits. Delivered high-impact visuals and grew a strong international client base.",
  },
  {
    yearStart: "2023",
    yearEnd: "2026",
    role: "Senior Video Editor",
    body:
      "Now leading full-scale edits across various niches. Specializing in cinematic cuts, high-retention formats, and creative direction.",
  },
];

function JourneyTimeline({ reducedMotion }) {
  const sectionRef = useRef(null);
  const scrollerRef = useRef(null);
  const fillRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = journeyChapters.length;

  useGSAP(
    () => {
      const scroller = scrollerRef.current;
      const fill = fillRef.current;
      if (!scroller || !fill) return;

      if (reducedMotion) {
        gsap.set(fill, { height: "100%" });
        setActiveIndex(total - 1);
        return;
      }

      gsap.to(fill, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: scroller,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });

      ScrollTrigger.create({
        trigger: scroller,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.floor(self.progress * total + 0.0001));
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    },
    { dependencies: [reducedMotion, total], scope: sectionRef },
  );

  return (
    <section
      className="journey section-dark"
      id="About us"
      ref={sectionRef}
      data-scroll-section
    >
      <header className="journey-intro section-inner" data-animate>
        <h2 className="journey-title">
          Editing with Vision, Storytelling with Passion, Creating for Impact
        </h2>
        <p className="journey-description">
          Danyal Shakeel’s journey as a video editor began with a passion for turning moments
          into stories through the art of visual editing.
        </p>
      </header>

      <div className="journey-scroller" ref={scrollerRef}>
        <div className="journey-stage">
          <div className="journey-stage-inner">
            <aside className="journey-beam" aria-hidden="true">
              <span className="journey-beam-line" />
              <span className="journey-beam-fill" ref={fillRef} />
              <ul className="journey-beam-nodes">
                {journeyChapters.map((chapter, idx) => (
                  <li
                    key={chapter.role}
                    className={`journey-beam-node ${idx <= activeIndex ? "is-active" : ""}`}
                  >
                    <span className="journey-beam-dot" />
                    <span className="journey-beam-year">{chapter.yearStart}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="journey-display">
              <span className="journey-display-counter" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, "0")} <span>/ {String(total).padStart(2, "0")}</span>
              </span>
              {journeyChapters.map((chapter, idx) => (
                <article
                  key={chapter.role}
                  className={`journey-chapter ${idx === activeIndex ? "is-active" : ""}`}
                >
                  <span className="journey-chapter-years">
                    {chapter.yearStart}{" "}
                    <span className="journey-chapter-dash">—</span> {chapter.yearEnd}
                  </span>
                  <h3 className="journey-chapter-role">{chapter.role}</h3>
                  <p className="journey-chapter-body">{chapter.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReelCursor({ scopeRef }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const scope = scopeRef.current;
    const cursor = cursorRef.current;
    if (!scope || !cursor) return undefined;

    const state = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      reveal: 0,
      target: 0,
      hovered: false,
    };

    let frame = 0;
    let live = true;

    const setHovered = (next) => {
      if (state.hovered === next) return;
      state.hovered = next;
      state.target = next ? 1 : 0;
      if (next) scope.classList.add("reel-cursor-active");
      else scope.classList.remove("reel-cursor-active");
    };

    const onMove = (event) => {
      state.tx = event.clientX;
      state.ty = event.clientY;
      
      const target = event.target;
      const card = target.closest?.(".reel-card, .horizontal-card");
      const isPlaying = card?.classList.contains("is-playing");
      const video = card?.querySelector("video");
      
      let overControls = false;
      if (video) {
        const rect = video.getBoundingClientRect();
        // Hide custom cursor and show native pointer when hovering native controls (bottom 60px of the video)
        if (event.clientY >= rect.bottom - 60 && event.clientY <= rect.bottom) {
          overControls = true;
        }
      }
      
      const onReel = !!card && !isPlaying && !overControls;
      setHovered(onReel);
    };

    const onLeave = () => setHovered(false);

    const onClick = (event) => {
      const target = event.target;
      const card = target.closest?.(".horizontal-card");
      if (card && card.querySelector("iframe")) {
        setHovered(false);
      }
    };

    const tick = () => {
      if (!live) return;
      state.x += (state.tx - state.x) * 0.22;
      state.y += (state.ty - state.y) * 0.22;
      state.reveal += (state.target - state.reveal) * 0.22;
      const scale = 0.6 + state.reveal * 0.4;
      cursor.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      cursor.style.opacity = `${state.reveal}`;
      frame = requestAnimationFrame(tick);
    };

    scope.addEventListener("pointermove", onMove);
    scope.addEventListener("pointerleave", onLeave);
    scope.addEventListener("click", onClick);
    frame = requestAnimationFrame(tick);

    return () => {
      live = false;
      cancelAnimationFrame(frame);
      scope.classList.remove("reel-cursor-active");
      scope.removeEventListener("pointermove", onMove);
      scope.removeEventListener("pointerleave", onLeave);
      scope.removeEventListener("click", onClick);
    };
  }, [scopeRef]);

  return (
    <div className="reel-cursor" ref={cursorRef} aria-hidden="true">
      <Play size={14} fill="currentColor" />
      <span>Watch</span>
    </div>
  );
}

function HorizontalVideoCard({ video, handleVideoEnter, handleVideoLeave }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article
      className={`horizontal-card ${isPlaying ? "is-playing" : ""}`}
      key={video.src}
      onMouseEnter={!video.isYouTube ? handleVideoEnter : undefined}
      onMouseLeave={!video.isYouTube ? handleVideoLeave : undefined}
      data-scroll
      data-scroll-speed="-0.005"
    >
      <div className="horizontal-frame" onClick={video.isYouTube ? () => setIsPlaying(true) : undefined}>
        {video.isYouTube ? (
          <>
            <iframe
              title={video.title}
              src={isPlaying ? `${video.src}&autoplay=1` : video.src}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            {!isPlaying && (
              <>
                <div className="iframe-overlay" />
                <span className="reel-play" aria-hidden="true">
                  <Play size={18} fill="currentColor" />
                </span>
              </>
            )}
          </>
        ) : (
          <>
            <video
              src={video.src}
              loop
              controls
              muted
              playsInline
              preload="none"
              controlsList="nodownload"
              aria-label={video.title}
            />
            <span className="reel-play" aria-hidden="true">
              <Play size={18} fill="currentColor" />
            </span>
          </>
        )}
      </div>
      <div className="horizontal-copy" data-animate>
        <span>{video.type}</span>
        <h3>{video.title}</h3>
        <p>{video.meta}</p>
      </div>
    </article>
  );
}

function PortfolioGallery() {
  const featured = verticalVideos.find((video) => video.featured) || verticalVideos[0];
  const supportingVideos = verticalVideos.filter((video) => video.src !== featured.src);
  const sectionRef = useRef(null);

  const handleVideoEnter = (event) => {
    const video = event.currentTarget.querySelector("video");
    if (!video) return;
    video.muted = true;
    video.play().catch(() => { });
  };

  const handleVideoLeave = (event) => {
    const video = event.currentTarget.querySelector("video");
    if (!video) return;
    video.pause();
  };

  return (
    <section
      className="portfolio section-dark"
      id="Portfolio"
      aria-labelledby="portfolio-title"
      ref={sectionRef}
      data-scroll-section
    >
      <div className="section-inner portfolio-inner">
        <div className="eyebrow-pill" data-animate>
          <BriefcaseBusiness size={18} />
          <span>My WORK</span>
        </div>
        <h2 id="portfolio-title" className="section-title" data-animate>
          This Is What I Do
        </h2>

        <div className="reel-wall">
          <article
            className="reel-card reel-card-featured"
            onMouseEnter={handleVideoEnter}
            onMouseLeave={handleVideoLeave}
            data-scroll
            data-scroll-speed="0.035"
          >
            <div className="reel-frame">
              <video
                src={featured.src}
                loop
                controls
                muted
                playsInline
                preload="none"
                controlsList="nodownload"
                aria-label={featured.title}
              />
              <span className="reel-play" aria-hidden="true">
                <Play size={18} fill="currentColor" />
              </span>
            </div>
            <div className="reel-copy">
              <span>{featured.type}</span>
              <h3>{featured.title}</h3>
              <p>{featured.meta}</p>
            </div>
          </article>

          <div className="support-reels">
            {supportingVideos.map((video) => (
              <article
                className="reel-card"
                key={video.src}
                onMouseEnter={handleVideoEnter}
                onMouseLeave={handleVideoLeave}
                data-scroll
                data-scroll-speed={video.title.length % 2 === 0 ? "0.018" : "-0.012"}
              >
                <div className="reel-frame">
                  <video
                    src={video.src}
                    loop
                    controls
                    muted
                    playsInline
                    preload="none"
                    controlsList="nodownload"
                    aria-label={video.title}
                  />
                </div>
                <div className="reel-copy">
                  <span>{video.type}</span>
                  <h3>{video.title}</h3>
                  <p>{video.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <ReelCursor scopeRef={sectionRef} />

        <div className="horizontal-gallery-header" data-animate>
          <h3 className="horizontal-gallery-title">Long-form & Horizontal Projects</h3>
          <p className="horizontal-gallery-subtitle">A collection of premium landscape and long-form video edits</p>
        </div>

        <div className="horizontal-grid" aria-label="Horizontal portfolio videos">
          {horizontalVideos.map((video) => (
            <HorizontalVideoCard
              key={video.src}
              video={video}
              handleVideoEnter={handleVideoEnter}
              handleVideoLeave={handleVideoLeave}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ reducedMotion }) {
  const [open, setOpen] = useState(1);
  const contentRefs = useRef([]);

  useEffect(() => {
    contentRefs.current.forEach((element, index) => {
      if (!element) return;
      const active = open === index;

      if (reducedMotion) {
        element.style.height = active ? "auto" : "0px";
        element.style.opacity = active ? "1" : "0";
        return;
      }

      gsap.to(element, {
        duration: 0.42,
        ease: "power3.out",
        height: active ? "auto" : 0,
        opacity: active ? 1 : 0,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  }, [open, reducedMotion]);

  return (
    <section className="faq section-light" aria-labelledby="faq-title" data-scroll-section>
      <div className="section-inner">
        <div className="faq-heading" data-animate>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p>Everything you need to know before we hit play</p>
        </div>

        <div className="accordion">
          {faqs.map((item, index) => {
            const active = open === index;
            return (
              <article className={`accordion-item ${active ? "open" : ""}`} key={item.question} data-animate>
                <button type="button" onClick={() => setOpen(active ? -1 : index)}>
                  <span>{item.question}</span>
                  <span className="accordion-icon">
                    {active ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
                  </span>
                </button>
                <div
                  className="accordion-content"
                  aria-hidden={!active}
                  ref={(element) => {
                    contentRefs.current[index] = element;
                  }}
                  style={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="contact-band section-light" id="Contact us" data-scroll-section>
      <div className="section-inner">
        <div className="contact-card" data-animate>
          <span className="contact-kicker">Ready when the story is</span>
          <h2>Transforming Ideas Into Visual Stories</h2>
          <a className="btn btn-primary" href={calendlyUrl}>
            Collaborate With Me
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" data-scroll-section>
      <div className="footer-bg" />
      <div className="footer-inner">
        <div className="footer-lead" data-animate>
          <h2>
            Let’s Work Together and
            <br />
            Create Something
            <br />
            Extraordinary!
          </h2>

          <div className="follow">
            <h3>Follow Us</h3>
            <p>
              Stay connected and inspired! Follow us on our social media platforms to keep up with
              the latest design trends, project updates, and behind-the-scenes insights
            </p>
            <div className="socials">
              <a href="https://www.instagram.com/_.danyal22/" aria-label="Instagram">
                <Instagram size={30} />
              </a>
              <a href="https://www.linkedin.com/in/danyalshakeel22/" aria-label="Linkedin">
                <Linkedin size={30} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <a href="#top" data-scroll-to>
            Privacy Policy/Terms
          </a>
          <span>© 2025 Danyal Shakeel, All right reserved</span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useSmoothScroll(reducedMotion);
  useGsapPageAnimations(rootRef, reducedMotion);

  return (
    <div className="site-shell" ref={rootRef}>
      <Header />
      <main>
        <Hero reducedMotion={reducedMotion} />
        <JourneyTimeline reducedMotion={reducedMotion} />
        <PortfolioGallery />
        <FAQ reducedMotion={reducedMotion} />
        <ContactBand />
      </main>
      <Footer />
    </div>
  );
}

export default App;
