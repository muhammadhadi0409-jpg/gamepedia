"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

type Game = {
  id: string;
  name: string;
  logo: string;
  logoSub: string;
  developer: string;
  genre: string;
  tags: string[];
  rating: string;
  players: string;
  sales: string;
  raised: string;
  budget: string;
  image: string;
  colors: string;
  description: string;
};

type Topic = {
  initials: string;
  title: string;
  meta: string;
  replies: number;
  body?: string;
  category?: string;
};

type Comment = { name: string; text: string };
type User = { name: string; email: string };
type ModalState =
  | { type: "auth"; mode: "login" | "register" }
  | { type: "game"; gameId: string }
  | { type: "topicDetail"; topic: Topic }
  | { type: "topic" }
  | null;

const games: Game[] = [
  {
    id: "hollow-knight-silksong",
    name: "Hollow Knight: Silksong",
    logo: "SILKSONG",
    logoSub: "HOLLOW KNIGHT",
    developer: "Team Cherry",
    genre: "Indie",
    tags: ["Trending", "Indie"],
    rating: "9.6",
    players: "84.2k",
    sales: "3.2m",
    raised: "$0.6m",
    budget: "$2.1m",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/7983574d464e6559ac7e24275727f73a8bcca1f3/header.jpg?t=1776125736",
    colors: "#682f55",
    description:
      "Jelajahi kerajaan baru yang luas dan penuh misteri sebagai Hornet, sang putri pelindung Hallownest.",
  },
  {
    id: "elden-ring",
    name: "Elden Ring",
    logo: "ELDEN RING",
    logoSub: "SHADOW OF THE ERDTREE",
    developer: "FromSoftware",
    genre: "Action RPG",
    tags: ["Trending", "Multiplayer"],
    rating: "9.4",
    players: "62.8k",
    sales: "25m",
    raised: "$1.2m",
    budget: "$200m",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg?t=1790290043",
    colors: "#4e4934",
    description:
      "Bangkitlah, Tarnished. Jelajahi Lands Between dan temukan takdirmu di dunia fantasi penuh rahasia.",
  },
  {
    id: "stardew-valley",
    name: "Stardew Valley",
    logo: "STARDEW",
    logoSub: "VALLEY",
    developer: "ConcernedApe",
    genre: "Indie",
    tags: ["Indie"],
    rating: "9.8",
    players: "42.1k",
    sales: "41m",
    raised: "$0.0m",
    budget: "$0.1m",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg?t=1786554168",
    colors: "#557a54",
    description:
      "Tinggalkan hidup kota dan mulai kembali di lembah yang penuh peluang, sahabat, dan petualangan.",
  },
  {
    id: "valorant",
    name: "VALORANT",
    logo: "VALORANT",
    logoSub: "DEFY THE LIMITS",
    developer: "Riot Games",
    genre: "Tactical FPS",
    tags: ["Trending", "Multiplayer"],
    rating: "8.9",
    players: "1.2m",
    sales: "—",
    raised: "$0.0m",
    budget: "$238m",
    image: "https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/9167b57d3c081d04e75abe28387d87a27bb83953-3440x1020.jpg?accountingTag=VAL&w=1200",
    colors: "#843649",
    description:
      "Akurasi bertemu kemampuan unik. Bekerja sama dalam pertarungan taktis 5 lawan 5.",
  },
  {
    id: "hades-ii",
    name: "Hades II",
    logo: "HADES II",
    logoSub: "SUPERGIANT GAMES",
    developer: "Supergiant Games",
    genre: "Roguelike",
    tags: ["Indie", "Trending"],
    rating: "9.3",
    players: "18.4k",
    sales: "2.0m",
    raised: "$1.5m",
    budget: "$8.0m",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145350/91ac334a2c137d08968ccc0bc474a02579602100/header.jpg?t=1779901265",
    colors: "#643657",
    description:
      "Berjuang melintasi dunia mitologi Yunani dalam sekuel penuh aksi dari Supergiant Games.",
  },
  {
    id: "minecraft",
    name: "Minecraft",
    logo: "MINECRAFT",
    logoSub: "BUILD. EXPLORE. SURVIVE.",
    developer: "Mojang Studios",
    genre: "Sandbox",
    tags: ["Multiplayer"],
    rating: "9.5",
    players: "980k",
    sales: "300m",
    raised: "$0.0m",
    budget: "$1.5m",
    image: "https://minecraft.wiki/images/thumb/MC_key_art_2024.jpg/1200px-MC_key_art_2024.jpg?d8807",
    colors: "#55734c",
    description:
      "Bangun apa pun yang bisa kamu bayangkan dalam dunia blok yang hanya dibatasi kreativitasmu.",
  },
  {
    id: "baldurs-gate-3",
    name: "Baldur's Gate 3",
    logo: "BALDUR'S GATE",
    logoSub: "III",
    developer: "Larian Studios",
    genre: "RPG",
    tags: ["Trending", "Multiplayer"],
    rating: "9.7",
    players: "38.7k",
    sales: "15m",
    raised: "$0.0m",
    budget: "$100m",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/48a2fcbda8565bb45025e98fd8ebde8a7203f6a0/header.jpg?t=1777363040",
    colors: "#715241",
    description:
      "Kumpulkan party-mu dan tentukan nasib Forgotten Realms dalam RPG sinematik yang epik.",
  },
  {
    id: "celeste",
    name: "Celeste",
    logo: "CELESTE",
    logoSub: "CLIMB YOUR WAY",
    developer: "Maddy Makes Games",
    genre: "Platformer",
    tags: ["Indie"],
    rating: "9.2",
    players: "4.6k",
    sales: "1.0m",
    raised: "$0.1m",
    budget: "$0.3m",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg?t=1714089525",
    colors: "#536c93",
    description:
      "Bantu Madeline mendaki gunung Celeste sambil menghadapi tantangan dan keraguan diri.",
  },
];

const nominees = [
  { title: "Clair Obscur: Expedition 33", studio: "Sandfall Interactive" },
  { title: "Hollow Knight: Silksong", studio: "Team Cherry" },
  { title: "Hades II", studio: "Supergiant Games" },
  { title: "Kingdom Come: Deliverance II", studio: "Warhorse Studios" },
];

const initialTopics: Topic[] = [
  {
    initials: "AR",
    title: "Game indie lokal yang underrated banget?",
    meta: "AditR · 2 jam lalu",
    replies: 48,
  },
  {
    initials: "ST",
    title: "Build terbaik buat Elden Ring DLC?",
    meta: "santuygaming · 4 jam lalu",
    replies: 32,
  },
  {
    initials: "MI",
    title: "Rekomendasi co-op buat mabar weekend",
    meta: "Mikaela · 6 jam lalu",
    replies: 27,
  },
];

const keys = {
  user: "gamegrid-user",
  votes: "gamegrid-votes",
  wishlist: "gamegrid-wishlist",
  topics: "gamegrid-topics",
  comments: "gamegrid-comments",
};

function readStored<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand${footer ? " footer-brand" : ""}`} href="#" aria-label="Gamegrid beranda">
      <span className="brand-mark">G<span>G</span></span>
      <span className="brand-name">game<span>grid</span></span>
    </a>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("Semua");
  const [search, setSearch] = useState("");
  const [sortByRating, setSortByRating] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [votedFor, setVotedFor] = useState<number | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [topics, setTopics] = useState<Topic[]>(initialTopics);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  useEffect(() => {
    setUser(readStored<User | null>(keys.user, null));
    setVotedFor(readStored<number | null>(keys.votes, null));
    setWishlist(readStored<string[]>(keys.wishlist, []));
    setTopics(readStored<Topic[]>(keys.topics, initialTopics));
    setComments(readStored<Record<string, Comment[]>>(keys.comments, {}));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!modal) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [modal]);

  const visibleGames = useMemo(() => {
    const query = search.toLocaleLowerCase("id");
    const filtered = games.filter((game) => {
      const matchesFilter = filter === "Semua" || game.tags.includes(filter);
      const matchesSearch =
        !query ||
        `${game.name} ${game.developer} ${game.genre}`
          .toLocaleLowerCase("id")
          .includes(query);
      return matchesFilter && matchesSearch;
    });
    return sortByRating
      ? [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating))
      : filtered;
  }, [filter, search, sortByRating]);

  function showToast(message: string) {
    setToast(message);
  }

  function persistUser(nextUser: User) {
    localStorage.setItem(keys.user, JSON.stringify(nextUser));
    setUser(nextUser);
    setModal(null);
    showToast(`Selamat datang, ${nextUser.name}!`);
  }

  function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const name = String(data.get("name") || email.split("@")[0]).trim();
    persistUser({ name, email });
  }

  function handleVote(index: number) {
    if (!user) {
      setAuthMode("login");
      setModal({ type: "auth", mode: "login" });
      showToast("Masuk dulu untuk memberikan vote.");
      return;
    }
    const nextVote = votedFor === index ? null : index;
    localStorage.setItem(keys.votes, JSON.stringify(nextVote));
    setVotedFor(nextVote);
    showToast(nextVote === null ? "Vote kamu dibatalkan." : `Vote untuk ${nominees[index].title} berhasil!`);
  }

  function toggleWishlist(gameId: string) {
    const nextWishlist = wishlist.includes(gameId)
      ? wishlist.filter((id) => id !== gameId)
      : [...wishlist, gameId];
    localStorage.setItem(keys.wishlist, JSON.stringify(nextWishlist));
    setWishlist(nextWishlist);
    showToast(nextWishlist.includes(gameId) ? "Game ditambahkan ke wishlist." : "Game dihapus dari wishlist.");
  }

  function handleComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) {
      setAuthMode("login");
      setModal({ type: "auth", mode: "login" });
      showToast("Masuk dulu untuk mengirim komentar.");
      return;
    }
    if (modal?.type !== "game") return;
    const data = new FormData(event.currentTarget);
    const gameId = modal.gameId;
    const nextComments = {
      ...comments,
      [gameId]: [...(comments[gameId] || []), { name: user.name, text: String(data.get("comment")).trim() }],
    };
    localStorage.setItem(keys.comments, JSON.stringify(nextComments));
    setComments(nextComments);
    showToast("Komentar kamu berhasil dikirim.");
  }

  function handleTopic(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    const data = new FormData(event.currentTarget);
    const nextTopics = [
      {
        initials: user.name.slice(0, 2).toUpperCase(),
        title: String(data.get("title")).trim(),
        meta: `${user.name} · baru saja`,
        replies: 0,
        category: String(data.get("category")),
        body: String(data.get("body")).trim(),
      },
      ...topics,
    ];
    localStorage.setItem(keys.topics, JSON.stringify(nextTopics));
    setTopics(nextTopics);
    setModal(null);
    showToast("Diskusi kamu sudah dipublikasikan!");
  }

  function startTopic() {
    if (!user) {
      setAuthMode("login");
      setModal({ type: "auth", mode: "login" });
      showToast("Masuk dulu untuk membuat diskusi.");
    } else {
      setModal({ type: "topic" });
    }
  }

  const selectedGame =
    modal?.type === "game" ? games.find((game) => game.id === modal.gameId) : undefined;

  return (
    <div className="app-shell">
      {menuOpen && <button className="sidebar-scrim" aria-label="Tutup menu" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar${menuOpen ? " open" : ""}`} id="sidebar">
        <Brand />
        <div className="sidebar-label">MENU</div>
        <nav className="side-nav" aria-label="Navigasi utama">
          <a className="nav-link active" href="#home" onClick={() => setMenuOpen(false)}><span className="nav-icon">⌂</span> Beranda</a>
          <a className="nav-link" href="#discover" onClick={() => setMenuOpen(false)}><span className="nav-icon">◈</span> Jelajahi game</a>
          <a className="nav-link" href="#nominations" onClick={() => setMenuOpen(false)}><span className="nav-icon">✳</span> Nominasi <span className="nav-count">4</span></a>
          <a className="nav-link" href="#community" onClick={() => setMenuOpen(false)}><span className="nav-icon">☷</span> Forum</a>
        </nav>
        <div className="sidebar-label collection-label">KOLEKSI KAMU</div>
        <div className="collection-item"><span className="collection-dot dot-cyan" /> Lagi dimainkan <span>3</span></div>
        <div className="collection-item"><span className="collection-dot dot-purple" /> Wishlist <span>{wishlist.length || 12}</span></div>
        <div className="collection-item"><span className="collection-dot dot-orange" /> Sudah tamat <span>28</span></div>
        <div className="sidebar-promo">
          <div className="promo-spark">✦</div>
          <strong>Game baru, cerita baru.</strong>
          <p>Temukan game favoritmu berikutnya.</p>
          <a href="#discover">Jelajahi sekarang <span>↗</span></a>
        </div>
        <div className="sidebar-user">
          <div className="avatar avatar-user">{user?.name.charAt(0).toUpperCase() || "G"}</div>
          <div className="user-copy"><strong>{user?.name || "Guest gamer"}</strong><span>{user ? "Member Gamegrid" : "Gabung komunitas"}</span></div>
          <button className="icon-button sidebar-login" onClick={() => { setAuthMode("login"); setModal({ type: "auth", mode: "login" }); }} aria-label="Masuk">↗</button>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Buka menu" aria-expanded={menuOpen}>☰</button>
          <div className="breadcrumb">Beranda <span>/</span> <strong>Discover</strong></div>
          <div className="top-actions">
            <label className="search-box">
              <span>⌕</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Cari game..." aria-label="Cari game atau developer" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" aria-label="Notifikasi">♧<i /></button>
            <button className="top-login" onClick={() => { setAuthMode("login"); setModal({ type: "auth", mode: "login" }); }}>{user ? `Hai, ${user.name.split(" ")[0]}` : <>Masuk <span>↗</span></>}</button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot" /> RABU, 10 DESEMBER 2026</div>
              <h1>Temukan dunia<br />berikutnya<span className="accent-period">.</span></h1>
              <p className="welcome-copy">Game bagus selalu punya cerita. Cari tahu yang sedang ramai dibicarakan.</p>
            </div>
            <div className="welcome-note"><span className="note-icon">✦</span><span>Tempatnya para<br /><strong>game enthusiast.</strong></span></div>
          </section>

          <section className="feature-banner" aria-label="Game pilihan">
            <img className="feature-image" src={games[0].image} alt="Artwork resmi Hollow Knight: Silksong" />
            <div className="feature-overlay" />
            <div className="feature-content">
              <div className="feature-tag"><span /> GAME OF THE WEEK</div>
              <h2>Petualangan<br />dimulai di sini.</h2>
              <p>Kenalan dengan game yang bikin semua orang jatuh cinta.</p>
              <a className="primary-button" href="#discover">Lihat pilihan game <span>→</span></a>
            </div>
            <div className="feature-side"><span className="feature-counter">01 <i>/ 03</i></span><div className="feature-dashes"><b /><i /><i /></div></div>
            <span className="feature-caption">PILIHAN EDITOR · DESEMBER 2026</span>
          </section>

          <section className="stats-grid" aria-label="Statistik game">
            <StatCard label="Game terdaftar" icon="◈" tone="cyan" value="2.4" unit="k" trend="12.8%" bars="cyan" foot="dari bulan lalu" />
            <StatCard label="Pemain aktif" icon="◉" tone="purple" value="18.6" unit="jt" trend="8.3%" bars="purple" foot="sedang bermain sekarang" />
            <StatCard label="Total penjualan" icon="↗" tone="orange" value="$8.2" unit="m" trend="16.4%" bars="orange" foot="estimasi unit terjual" />
            <StatCard label="Raised komunitas" icon="✳" tone="green" value="$4.8" unit="m" trend="21.2%" bars="green" foot="dana untuk game indie" />
          </section>

          <section className="section-block" id="discover">
            <div className="section-heading">
              <div><div className="eyebrow">DIPILIH BUAT KAMU</div><h2>Game populer <span className="heading-muted">minggu ini</span></h2></div>
              <a className="text-link" href="#discover">Lihat semua <span>↗</span></a>
            </div>
            <div className="filter-row">
              <div className="filter-tabs" role="group" aria-label="Filter game">
                {["Semua", "Trending", "Indie", "Multiplayer"].map((item) => (
                  <button key={item} className={`filter-chip${filter === item ? " selected" : ""}`} onClick={() => setFilter(item)}>{item === "Semua" ? "Semua game" : item}{item === "Trending" && <span className="chip-fire">↗</span>}</button>
                ))}
              </div>
              <button className="sort-button" onClick={() => setSortByRating((value) => !value)}>{sortByRating ? "Rating tertinggi" : "Minggu ini"} <span>⌄</span></button>
            </div>
            <div className="game-grid">
              {visibleGames.length ? visibleGames.map((game) => (
                <article className="game-card" key={game.id} onClick={() => setModal({ type: "game", gameId: game.id })} onKeyDown={(event) => { if (event.key === "Enter") setModal({ type: "game", gameId: game.id }); }} tabIndex={0} role="button" aria-label={`Lihat detail ${game.name}`}>
                  <div className="game-art" style={{ background: game.colors }}>
                    <img src={game.image} alt={`Artwork ${game.name}`} loading="lazy" />
                    <span className="game-badge">{game.genre.toUpperCase()}</span>
                    <button className={`wishlist-button${wishlist.includes(game.id) ? " saved" : ""}`} onClick={(event) => { event.stopPropagation(); toggleWishlist(game.id); }} aria-label={wishlist.includes(game.id) ? "Hapus dari wishlist" : "Tambah ke wishlist"}>{wishlist.includes(game.id) ? "♥" : "♡"}</button>
                    <div className="game-logo">{game.logo}<small>{game.logoSub}</small></div>
                  </div>
                  <div className="game-info">
                    <h3>{game.name}</h3>
                    <span className="game-developer">{game.developer} · {game.genre}</span>
                    <div className="game-meta"><span className="rating">★ <span>{game.rating}</span></span><span className="player-count"><b>● {game.players}</b> online</span></div>
                    <div className="game-finance"><span>Terjual <b>{game.sales}</b></span><span>Raised <b>{game.raised}</b></span></div>
                  </div>
                </article>
              )) : <div className="empty-state">Game tidak ditemukan. Coba kata kunci atau filter lain.</div>}
            </div>
          </section>

          <section className="middle-grid">
            <article className="nomination-panel" id="nominations">
              <div className="panel-heading"><div><div className="eyebrow">KAMU YANG TENTUKAN</div><h2>Nominasi <span className="heading-muted">2026</span></h2></div><a className="text-link" href="#nominations">Semua <span>↗</span></a></div>
              <div className="nomination-feature"><div className="nomination-art"><span>GAME<br />AWARDS</span><b>26</b></div><div className="nomination-copy"><span className="nomination-category">GAME OF THE YEAR</span><strong>Siapa yang layak<br />jadi juara tahun ini?</strong><span className="nomination-votes"><b>{(12480 + (votedFor === null ? 0 : 1)).toLocaleString("en-US")}</b> suara masuk</span></div></div>
              <div className="nominee-list">
                {nominees.map((nominee, index) => <div className="nominee-row" key={nominee.title}><span className="nominee-number">0{index + 1}</span><span className="nominee-name">{nominee.title}<span className="nominee-studio">{nominee.studio}</span></span><button className={`vote-button${votedFor === index ? " voted" : ""}`} onClick={() => handleVote(index)}>{votedFor === index ? "✓ Dipilih" : "Vote"}</button></div>)}
              </div>
              <div className="panel-footer"><span>Voting ditutup 31 Desember 2026</span><span>01 — 04</span></div>
            </article>
            <article className="community-panel" id="community">
              <div className="panel-heading"><div><div className="eyebrow">OBROLAN TERHANGAT</div><h2>Dari komunitas</h2></div><button className="icon-button panel-more" aria-label="Menu komunitas">···</button></div>
              <div className="community-feature"><img src={games[3].image} alt="Artwork resmi VALORANT" /><div className="community-image-shade" /><div className="community-image-copy"><span>DISKUSI MINGGU INI</span><strong>Game indie lokal<br />yang wajib dicoba?</strong></div></div>
              <div className="forum-list">{topics.slice(0, 3).map((topic, index) => <button className="forum-item" key={`${topic.title}-${index}`} onClick={() => setModal({ type: "topicDetail", topic })}><div className={`forum-avatar avatar-${index % 3}`}>{topic.initials}</div><div className="forum-copy"><strong>{topic.title}</strong><span>{topic.meta}</span></div><span className="forum-replies">↳ {topic.replies}</span></button>)}</div>
              <button className="outline-button" onClick={startTopic}>Mulai diskusi <span>＋</span></button>
            </article>
          </section>
          <footer className="page-footer"><Brand footer /><span>Made for gamers, by gamers <span className="footer-heart">♥</span></span><span>© 2026 Gamegrid</span></footer>
        </div>
      </main>

      {modal && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setModal(null)} aria-label="Tutup">×</button>
            {modal.type === "auth" && (
              <>
                <div className="modal-brand">GAMEGRID COMMUNITY</div>
                <h2 id="modal-title">{authMode === "login" ? "Welcome back." : "Mulai petualanganmu."}</h2>
                <p className="modal-description">{authMode === "login" ? "Masuk untuk ikut diskusi, voting, dan menyimpan game favorit." : "Buat akun gratis dan jadi bagian dari komunitas gamer."}</p>
                <div className="modal-tabs"><button className={`modal-tab${authMode === "login" ? " active" : ""}`} onClick={() => setAuthMode("login")}>Masuk</button><button className={`modal-tab${authMode === "register" ? " active" : ""}`} onClick={() => setAuthMode("register")}>Daftar</button></div>
                <form onSubmit={handleAuth}>
                  {authMode === "register" && <label className="form-field">Nama gamer<input name="name" required minLength={2} placeholder="Nama yang tampil di komunitas" autoComplete="nickname" /></label>}
                  <label className="form-field">Email<input name="email" type="email" required placeholder="kamu@email.com" autoComplete="email" /></label>
                  <label className="form-field">Password<input name="password" type="password" required minLength={6} placeholder="Minimal 6 karakter" autoComplete={authMode === "login" ? "current-password" : "new-password"} /></label>
                  <button className="form-submit" type="submit">{authMode === "login" ? "Masuk ke Gamegrid" : "Buat akun gratis"}</button>
                </form>
              </>
            )}
            {modal.type === "game" && selectedGame && (
              <>
                <div className="game-modal-hero"><img src={selectedGame.image} alt={`Artwork ${selectedGame.name}`} /><strong id="modal-title">{selectedGame.name}</strong></div>
                <p className="modal-description">{selectedGame.description}</p>
                <div className="detail-grid"><Detail label="Developer" value={selectedGame.developer} /><Detail label="Pemain aktif" value={selectedGame.players} /><Detail label="Estimasi terjual" value={`${selectedGame.sales} kopi`} /><Detail label="Dana raised / budget" value={`${selectedGame.raised} / ${selectedGame.budget}`} /></div>
                <div className="panel-heading"><h2>Ulasan komunitas</h2><span className="rating">★ <span>{selectedGame.rating}</span></span></div>
                <div className="comment-list">{(comments[selectedGame.id] || []).length ? comments[selectedGame.id].map((comment, index) => <div className="comment-item" key={`${comment.name}-${index}`}><strong>{comment.name}</strong><p>{comment.text}</p></div>) : <div className="comment-empty">Belum ada komentar. Jadilah yang pertama!</div>}</div>
                <form onSubmit={handleComment}><label className="form-field">Tulis komentar<textarea name="comment" required maxLength={500} placeholder="Apa pendapatmu soal game ini?" /></label><button className="form-submit" type="submit">Kirim komentar</button></form>
              </>
            )}
            {modal.type === "topic" && (
              <>
                <div className="modal-brand">FORUM GAMEGRID</div>
                <h2 id="modal-title">Mulai diskusi baru.</h2>
                <p className="modal-description">Ada pertanyaan, rekomendasi, atau teori game? Ceritakan ke komunitas.</p>
                <form onSubmit={handleTopic}>
                  <label className="form-field">Judul diskusi<input name="title" required maxLength={90} placeholder="Tulis judul yang menarik" /></label>
                  <label className="form-field">Kategori<select name="category"><option>Diskusi game</option><option>Rekomendasi</option><option>Berita & update</option><option>Game indie lokal</option></select></label>
                  <label className="form-field">Isi diskusi<textarea name="body" required maxLength={1000} placeholder="Mulai percakapanmu..." /></label>
                  <button className="form-submit" type="submit">Publikasikan diskusi</button>
                </form>
              </>
            )}
            {modal.type === "topicDetail" && (
              <>
                <div className="modal-brand">{modal.topic.category || "DISKUSI KOMUNITAS"}</div>
                <h2 id="modal-title">{modal.topic.title}</h2>
                <p className="modal-description">{modal.topic.meta} · {modal.topic.replies} balasan</p>
                <div className="topic-body">{modal.topic.body || "Diskusi ini dimulai oleh komunitas Gamegrid. Ikut bergabung dan bagikan pendapatmu!"}</div>
                <button className="form-submit topic-reply" onClick={() => { setAuthMode("login"); setModal({ type: "auth", mode: "login" }); showToast("Masuk dulu untuk membalas diskusi."); }}>Masuk untuk membalas</button>
              </>
            )}
          </section>
        </div>
      )}
      <div className={`toast${toast ? " visible" : ""}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}

function StatCard({ label, icon, tone, value, unit, trend, bars, foot }: {
  label: string;
  icon: string;
  tone: string;
  value: string;
  unit: string;
  trend: string;
  bars: string;
  foot: string;
}) {
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}>{icon}</span></div>
      <div className="stat-value">{value}<span>{unit}</span><small className="stat-trend">↗ {trend}</small></div>
      <div className="stat-foot"><span className={`mini-bars bars-${bars}`}>{Array.from({ length: 8 }, (_, index) => <i key={index} />)}</span>{foot}</div>
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="detail-item"><span>{label}</span><strong>{value}</strong></div>;
}
