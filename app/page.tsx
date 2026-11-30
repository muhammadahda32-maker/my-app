"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type IconName =
  | "menu" | "arrow" | "search" | "home" | "news" | "user" | "book"
  | "building" | "image" | "chevron" | "megaphone" | "graduate"
  | "teacher" | "trophy" | "shapes" | "quote" | "code" | "language"
  | "heart" | "clock" | "eye" | "target" | "check" | "cap"
  | "pin" | "phone" | "mail" | "facebook" | "instagram" | "youtube";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    news: <><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13Z" /><path d="M8 7h8M8 11h6" /></>,
    building: <><path d="M3 21h18M5 21V5l7-3 7 3v16M9 9h1m4 0h1m-6 4h1m4 0h1m-5 8v-4h4v4" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
    chevron: <path d="m7 10 5 5 5-5" />,
    megaphone: <><path d="m3 11 18-5v12L3 13v-2Z" /><path d="m7 14 2 7h4l-2-6" /><path d="M21 10v4" /></>,
    graduate: <><path d="m2 10 10-6 10 6-10 6-10-6Z" /><path d="M6 13v5c3 3 9 3 12 0v-5M22 10v6" /></>,
    teacher: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-2a7 7 0 0 1 14 0v2M19 8v6m-3-3h6" /></>,
    trophy: <><path d="M8 21h8m-4-4v4m-5-17h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4" /></>,
    shapes: <><circle cx="8" cy="8" r="5" /><path d="M14 5h7v7h-7zM5 16h7v5H5z" /></>,
    quote: <><path d="M3 21c3-2 5-5 5-9H4V5h7v7c0 4-2 7-6 10H3Zm10 0c3-2 5-5 5-9h-4V5h7v7c0 4-2 7-6 10h-2Z" /></>,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></>,
    language: <><path d="m5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2v3m8 11 3-8 3 8m-5-2h4m-9 5 4-4 4 4" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    cap: <><path d="m2 10 10-6 10 6-10 6-10-6Z" /><path d="M6 13v5c3 2 9 2 12 0v-5" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    facebook: <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const programs = [
  { icon: "code" as const, tone: "blue", title: "Literasi Digital & Coding", text: "Mengenal teknologi, logika pemrograman, dan etika digital lewat proyek yang menyenangkan." },
  { icon: "language" as const, tone: "orange", title: "Kelas Bilingual", text: "Melatih kepercayaan diri berbahasa Inggris melalui percakapan dan aktivitas sehari-hari." },
  { icon: "heart" as const, tone: "green", title: "Karakter & Kepemimpinan", text: "Belajar berempati, bertanggung jawab, dan tumbuh menjadi pemimpin yang peduli." },
];

const news = [
  { date: "18 September 2026", category: "Prestasi", title: "Siswa kami raih medali di Olimpiade Sains", text: "Ketekunan dan rasa ingin tahu membawa tim sekolah meraih prestasi tingkat provinsi.", image: "https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=900&q=85" },
  { date: "10 September 2026", category: "Kegiatan", title: "Belajar sejarah langsung di museum", text: "Kunjungan edukatif mengajak siswa mengenal kisah dan budaya nusantara.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85" },
  { date: "02 September 2026", category: "Pengumuman", title: "Pendaftaran siswa baru telah dibuka", text: "Cari tahu jadwal, persyaratan, dan informasi pendaftaran tahun ajaran baru.", image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85" },
];

const teachers = [
  { initials: "MA", name: "Dr. Muhammad Ahda, M.Pd.", role: "Kepala Sekolah", tone: "blue" },
  { initials: "SR", name: "Siti Rahmawati, S.Pd.", role: "Wakil Kepala Sekolah", tone: "orange" },
  { initials: "BP", name: "Budi Pratama, S.Kom.", role: "Koordinator Teknologi", tone: "green" },
  { initials: "DP", name: "Diana Putri, M.Hum.", role: "Guru Bahasa Inggris", tone: "lavender" },
];

const values = [
  ["C", "Cinta kasih", "Saling menghargai"],
  ["E", "Empati", "Peduli sesama"],
  ["R", "Religius", "Kokoh dalam nilai"],
  ["D", "Disiplin", "Bertanggung jawab"],
  ["A", "Aktif", "Kreatif dan kritis"],
  ["S", "Santun", "Berbudi pekerti"],
];

const facilities = [
  { icon: "book" as const, title: "Perpustakaan", text: "Ruang baca nyaman untuk menumbuhkan kebiasaan belajar." },
  { icon: "building" as const, title: "Ruang belajar modern", text: "Kelas terang, nyaman, dan dilengkapi teknologi pembelajaran." },
  { icon: "shapes" as const, title: "Ruang kreativitas", text: "Tempat siswa bereksperimen, berkarya, dan berkolaborasi." },
];

const gallery = [
  { image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85", alt: "Suasana pembelajaran di kelas" },
  { image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=85", alt: "Guru mendampingi siswa" },
  { image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85", alt: "Kegiatan belajar bersama" },
];

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return;

    let frame = 0;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        const startedAt = performance.now();
        const duration = 2100;
        const animate = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 4);
          setCount(Math.round(value * easedProgress));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        observer.disconnect();
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.4 },
    );

    observer.observe(counter);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={counterRef} className="stat-count">{count}</span>;
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    mainRef.current?.classList.add("scroll-motion-ready");

    return () => {
      observer.disconnect();
    };
  }, []);

  const visibleNews = useMemo(
    () => news.filter((item) => `${item.title} ${item.text} ${item.category}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <main ref={mainRef}>
      <header className={scrolled ? "navbar-wrapper scrolled" : "navbar-wrapper"} id="beranda">
        <nav className="navbar" aria-label="Navigasi utama">
          <a className="brand" href="#beranda" aria-label="SD XX, beranda">
            <span className="brand-mark"><Icon name="graduate" size={20} /></span>
            <span className="brand-text"><strong>SD XX</strong><small>Mencetak generasi unggul</small></span>
          </a>
          <button className="menu-button" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" /></button>
          <div className={menuOpen ? "nav-links open" : "nav-links"}>
            <a className="nav-item active" href="#beranda" onClick={() => setMenuOpen(false)}><Icon name="home" size={16} /><span>Beranda</span></a>
            <a className="nav-item" href="#berita" onClick={() => setMenuOpen(false)}><Icon name="news" size={16} /><span>Berita</span></a>
            <a className="nav-item" href="#profil" onClick={() => setMenuOpen(false)}><Icon name="user" size={16} /><span>Profil</span></a>
            <a className="nav-item" href="#akademik" onClick={() => setMenuOpen(false)}><Icon name="book" size={16} /><span>Akademik</span></a>
            <a className="nav-item" href="#fasilitas" onClick={() => setMenuOpen(false)}><Icon name="building" size={16} /><span>Fasilitas</span></a>
            <div className="nav-dropdown">
              <a className="nav-item" href="#galeri" onClick={() => setMenuOpen(false)}><Icon name="image" size={16} /><span>Galeri</span><Icon name="chevron" size={13} /></a>
              <div className="dropdown-menu"><a href="#galeri">Foto kegiatan</a><a href="#galeri">Video profil</a></div>
            </div>
          </div>
          <div className="nav-actions">
            <a className="btn-ppdb" href="#ppdb"><span>PPDB Online</span><Icon name="arrow" size={16} /></a>
            <button className="btn-search" aria-label={searchOpen ? "Tutup pencarian" : "Cari berita"} aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}><Icon name="search" size={17} /></button>
          </div>
          {searchOpen && <label className="search-panel"><Icon name="search" size={17} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari berita sekolah..." aria-label="Cari berita sekolah" /></label>}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-decoration hero-decoration-one" />
        <div className="hero-decoration hero-decoration-two" />
        <div className="hero-doodle hero-doodle-left">✳</div>
        <div className="hero-doodle hero-doodle-right">✦</div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge"><Icon name="megaphone" size={17} /><span>Pendaftaran siswa baru 2026/2027 telah dibuka!</span></div>
            <h1 className="hero-title">Mewujudkan Generasi <span className="highlight-blue">Cerdas</span>, <span className="highlight-orange">Kreatif</span> &amp; Berkarakter</h1>
            <p className="hero-description">Pendidikan yang menyenangkan, inspiratif, dan penuh makna untuk menemani setiap langkah tumbuh kembang siswa.</p>
            <div className="hero-actions">
              <a href="#ppdb" className="btn-primary-hero">Daftar PPDB Online <Icon name="arrow" size={17} /></a>
              <a href="#profil" className="btn-secondary-hero"><span className="play-icon">▶</span> Jelajahi sekolah</a>
            </div>
            <div className="hero-social-proof"><span className="avatar-stack"><i>😊</i><i>📚</i><i>✨</i></span><span><strong>Belajar dengan bahagia</strong><small>Ruang tumbuh untuk setiap potensi</small></span></div>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="illustration-sun" />
            <div className="illustration-book"><span /><span /></div>
            <div className="illustration-pencil" />
            <div className="illustration-star star-one">✦</div>
            <div className="illustration-star star-two">✳</div>
            <div className="illustration-label"><Icon name="cap" size={18} /> Masa depan dimulai di sini</div>
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="Statistik sekolah">
        <div className="stats-container">
          <article className="stat-card"><div className="stat-icon icon-blue"><Icon name="graduate" size={23} /></div><div className="stat-info"><h2><AnimatedCounter value={850} /><span>+</span></h2><p>Siswa aktif</p></div></article>
          <article className="stat-card"><div className="stat-icon icon-orange"><Icon name="teacher" size={23} /></div><div className="stat-info"><h2><AnimatedCounter value={45} /><span>+</span></h2><p>Guru & tenaga pengajar</p></div></article>
          <article className="stat-card"><div className="stat-icon icon-green"><Icon name="trophy" size={23} /></div><div className="stat-info"><h2><AnimatedCounter value={120} /><span>+</span></h2><p>Prestasi diraih</p></div></article>
          <article className="stat-card"><div className="stat-icon icon-purple"><Icon name="shapes" size={23} /></div><div className="stat-info"><h2><AnimatedCounter value={18} /></h2><p>Ekstrakurikuler</p></div></article>
        </div>
      </section>

      <section className="principal-section section" id="profil">
        <div className="section-container principal-grid">
          <div className="principal-image-wrapper" data-reveal="left">
            <div className="principal-card-photo"><Image src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=85" alt="Guru mendampingi siswa di dalam kelas" fill sizes="(max-width: 700px) 90vw, 360px" /></div>
            <div className="principal-badge-accent"><Icon name="quote" size={24} /></div>
            <div className="principal-caption"><span>Keluarga besar</span><strong>SD XX</strong></div>
          </div>
          <div className="principal-text" data-reveal="right">
            <span className="sub-title">Sambutan kepala sekolah</span>
            <h2>Selamat datang di rumah kedua untuk bertumbuh.</h2>
            <p>“Pendidikan bukan hanya mengasah kecerdasan, tetapi juga menumbuhkan empati dan karakter. Kami mendampingi setiap siswa untuk menemukan minat terbaiknya dalam lingkungan belajar yang ramah, kreatif, dan penuh semangat.”</p>
            <div className="principal-signature"><span className="signature-mark">M</span><span><strong className="principal-name">Dr. H. Muhammad Ahda, M.Pd.</strong><small className="principal-title">Kepala Sekolah SD XX</small></span></div>
          </div>
        </div>
      </section>

      <section className="programs-section section" id="akademik">
        <div className="section-container">
          <div className="section-header text-center" data-reveal="up"><span className="sub-title">Program kami</span><h2>Belajar dengan cara yang lebih seru</h2><p className="header-desc">Pengalaman belajar interaktif yang membuka ruang bagi setiap potensi.</p></div>
          <div className="programs-grid">{programs.map((program, index) => <article className="program-card" data-reveal="up" key={program.title}><div className={`program-icon icon-${program.tone}`}><Icon name={program.icon} size={23} /></div><span className="program-number">0{index + 1}</span><h3>{program.title}</h3><p>{program.text}</p><a href="#ppdb" aria-label={`Pelajari ${program.title}`}><Icon name="arrow" size={17} /></a></article>)}</div>
        </div>
      </section>

      <section className="news-section section" id="berita">
        <div className="section-container">
          <div className="news-header" data-reveal="up"><div><span className="sub-title">Informasi terkini</span><h2>Cerita seru dari sekolah</h2></div><a href="#berita" className="view-all-link">Lihat semua berita <Icon name="arrow" size={16} /></a></div>
          <div className="news-grid">{visibleNews.map((item) => <article className="news-card" data-reveal="up" key={item.title}><div className="news-thumb"><Image src={item.image} alt={item.title} fill sizes="(max-width: 700px) 90vw, 360px" /><span className="badge">{item.category}</span></div><div className="news-content"><time><Icon name="clock" size={14} />{item.date}</time><h3>{item.title}</h3><p>{item.text}</p><a href="#berita" className="read-more">Baca selengkapnya <Icon name="arrow" size={15} /></a></div></article>)}</div>
          {visibleNews.length === 0 && <p className="no-results">Belum ada berita yang cocok. Coba kata kunci lain.</p>}
        </div>
      </section>

      <section className="about-section section" id="tentang">
        <div className="about-container">
          <div className="about-header" data-reveal="up"><span className="sub-title">Tentang kami</span><h2>Mengenal lebih dekat <span className="highlight">SD XX</span></h2><p className="header-desc">Mendidik generasi yang cerdas, berkarakter mulia, dan siap menghadapi masa depan.</p></div>
          <div className="about-main-card" data-reveal="up">
            <div className="about-grid">
              <div className="about-text-col"><span className="badge-pill"><Icon name="clock" size={15} /> Sejarah kami</span><h3>Perjalanan membina generasi sejak 2010</h3><p>Berawal dari ruang belajar sederhana dengan semangat untuk menghadirkan pendidikan dasar yang memerdekakan. Kini, SD XX terus tumbuh menjadi komunitas belajar yang mendorong siswa untuk berani bermimpi dan berkarya.</p><p>Dengan dukungan para pendidik dan keluarga, kami memadukan keunggulan akademik, pembentukan karakter, serta pemanfaatan teknologi.</p><a href="#visi-misi" className="read-more">Kenali visi kami <Icon name="arrow" size={15} /></a></div>
              <div className="about-timeline-card"><h3>Langkah perjalanan</h3><div className="timeline-list"><div className="timeline-item"><span className="year-badge">2010</span><p>Memulai perjalanan dan menyambut angkatan pertama.</p></div><div className="timeline-item"><span className="year-badge">2016</span><p>Meraih akreditasi A dan mengembangkan fasilitas.</p></div><div className="timeline-item"><span className="year-badge">2022</span><p>Memperluas kelas digital dan kegiatan kreativitas siswa.</p></div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="visi-misi-section section" id="visi-misi">
        <div className="section-container">
          <div className="section-header text-center" data-reveal="up"><span className="sub-title">Landasan kami</span><h2>Nilai yang kami tumbuhkan bersama</h2></div>
          <div className="visi-misi-grid">
            <article className="vm-card" data-reveal="left"><div className="vm-icon"><Icon name="eye" size={23} /></div><span className="sub-title">Visi sekolah</span><h3>Menjadi ruang tumbuh bagi generasi yang berilmu, berakhlak, dan peduli pada sesama serta lingkungannya.</h3><p>Setiap anak berhak merasa diterima, didukung, dan terinspirasi untuk meraih potensi terbaiknya.</p></article>
            <article className="vm-card" data-reveal="right"><div className="vm-icon orange"><Icon name="target" size={23} /></div><span className="sub-title">Misi sekolah</span><ul className="misi-list"><li><Icon name="check" size={17} />Menyediakan pembelajaran aktif sesuai minat dan bakat.</li><li><Icon name="check" size={17} />Menumbuhkan nilai moral, empati, dan tanggung jawab.</li><li><Icon name="check" size={17} />Mengembangkan literasi, teknologi, dan kreativitas.</li><li><Icon name="check" size={17} />Membangun kemitraan yang hangat dengan keluarga.</li></ul></article>
          </div>
          <div className="core-values-wrapper" data-reveal="up"><h3 className="values-title">Nilai utama kami <span>C.E.R.D.A.S</span></h3><div className="values-grid">{values.map(([letter, title, text]) => <article className="value-item" key={letter}><span className="val-letter">{letter}</span><h4>{title}</h4><p>{text}</p></article>)}</div></div>
        </div>
      </section>

      <section className="facilities-section section" id="fasilitas">
        <div className="section-container">
          <div className="section-header text-center" data-reveal="up"><span className="sub-title">Fasilitas sekolah</span><h2>Ruang nyaman untuk banyak kemungkinan</h2><p className="header-desc">Lingkungan yang mendukung siswa untuk belajar, mencoba, dan berkarya.</p></div>
          <div className="facilities-grid">{facilities.map((facility) => <article className="facility-card" data-reveal="up" key={facility.title}><div className="facility-icon"><Icon name={facility.icon} size={24} /></div><h3>{facility.title}</h3><p>{facility.text}</p></article>)}</div>
        </div>
      </section>

      <section className="gallery-section section" id="galeri">
        <div className="section-container"><div className="news-header" data-reveal="up"><div><span className="sub-title">Momen berharga</span><h2>Galeri kegiatan siswa</h2></div><a href="#galeri" className="view-all-link">Lihat video profil <Icon name="arrow" size={16} /></a></div><div className="gallery-grid">{gallery.map((item, index) => <div className={`gallery-image gallery-image-${index + 1}`} data-reveal="up" key={item.alt}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 90vw, 500px" /><span><Icon name="image" size={15} />Kegiatan sekolah</span></div>)}</div></div>
      </section>

      <section className="teachers-section section" id="guru">
        <div className="section-container"><div className="section-header text-center" data-reveal="up"><span className="sub-title">Pengajar berpengalaman</span><h2>Guru yang hadir sepenuh hati</h2><p className="header-desc">Dibimbing oleh pendidik yang ramah, berdedikasi, dan selalu mendukung.</p></div><div className="teachers-grid">{teachers.map((teacher) => <article className="teacher-card" data-reveal="up" key={teacher.name}><div className={`teacher-avatar tone-${teacher.tone}`}>{teacher.initials}</div><h3>{teacher.name}</h3><span className="teacher-role">{teacher.role}</span></article>)}</div></div>
      </section>

      <section className="ppdb-section" id="ppdb"><div className="section-container ppdb-inner" data-reveal="up"><div><span className="sub-title">Tahun ajaran 2026/2027</span><h2>Temukan tempat untuk tumbuh dan bersinar.</h2><p>Pendaftaran siswa baru telah dibuka. Kami siap menyambut cerita baru bersama keluarga Anda.</p></div><a href="mailto:info@sdxx.sch.id" className="btn-primary-hero">Daftar PPDB Online <Icon name="arrow" size={17} /></a></div></section>

      <footer className="main-footer" id="kontak">
        <div className="footer-container"><div className="footer-col brand-col" data-reveal="up"><a className="footer-logo" href="#beranda"><span className="footer-logo-icon"><Icon name="graduate" size={22} /></span><span>SD XX</span></a><p>Mewujudkan pendidikan dasar yang inovatif, ramah anak, dan berkarakter untuk masa depan yang lebih baik.</p><div className="social-links"><a href="#kontak" aria-label="Facebook"><Icon name="facebook" size={17} /></a><a href="#kontak" aria-label="Instagram"><Icon name="instagram" size={17} /></a><a href="#kontak" aria-label="YouTube"><Icon name="youtube" size={17} /></a></div></div><div className="footer-col" data-reveal="up"><h3>Tautan cepat</h3><a href="#profil">Profil sekolah</a><a href="#akademik">Program akademik</a><a href="#fasilitas">Fasilitas</a><a href="#ppdb">PPDB Online</a></div><div className="footer-col" data-reveal="up"><h3>Hubungi kami</h3><p><Icon name="pin" size={16} />Jl. Pendidikan No. 123, Kota XX</p><p><Icon name="phone" size={16} />(021) 555-0192</p><p><Icon name="mail" size={16} />info@sdxx.sch.id</p></div></div>
        <div className="footer-bottom" data-reveal="up"><span>© 2026 SD XX. Hak cipta dilindungi.</span><a href="#beranda">Kembali ke atas ↑</a></div>
      </footer>
    </main>
  );
}
