"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  navLinks,
  cultureScenes,
  cultureDetails,
  goodsItems,
  specialTickets,
  type GoodItem,
} from "@/data/pulsoContent";

/* eslint-disable @next/next/no-img-element */

function GoodArt({ item }: { item: GoodItem }) {
  return (
    <span
      className={`art ${item.type}`}
      style={{ "--bg": item.color } as React.CSSProperties}
    >
      {item.files.map((src) => (
        <img key={src} alt="" src={src} loading="eager" />
      ))}
    </span>
  );
}

export default function PulsoPage() {
  const [isEs, setIsEs] = useState(false);
  const [langToggled, setLangToggled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState<number>(-1);

  const [modalOpen, setModalOpen] = useState(false);
  const [isTicketMode, setIsTicketMode] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const filtersRef = useRef<HTMLDivElement | null>(null);

  // Sincronizar el atributo lang en <html> para activar las reglas CSS html:lang(ja) / html:lang(es)
  useEffect(() => {
    document.documentElement.lang = isEs ? "es" : "ja";
  }, [isEs]);

  // Animación suave de aparición (idéntica a PULSO-Demo-Web.html)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          (target as HTMLElement).animate(
            [
              { opacity: 0, transform: "translateY(12px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 450 }
          );
          observer.unobserve(target);
        }
      });
    });

    document.querySelectorAll("h2, .scenes article").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const openTicketModal = useCallback((idx: number) => {
    const normalized = ((idx % 3) + 3) % 3;
    setIsTicketMode(true);
    setActiveIndex(normalized);
    setModalOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const openGoodModal = useCallback((idx: number) => {
    const total = goodsItems.length;
    const normalized = ((idx % total) + total) % total;
    setIsTicketMode(false);
    setActiveIndex(normalized);
    setModalOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setModalOpen(false);
  }, []);

  const stepModal = useCallback(
    (delta: number) => {
      if (isTicketMode) {
        openTicketModal(activeIndex + delta);
      } else {
        openGoodModal(activeIndex + delta);
      }
    },
    [isTicketMode, activeIndex, openTicketModal, openGoodModal]
  );

  // Atajos de teclado (Escape cierra menú, flechas navegan el modal abierto)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
      const dialog = dialogRef.current;
      if (dialog?.open && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        stepModal(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [stepModal]);

  const handleToggleLang = () => {
    setIsEs((prev) => !prev);
    setLangToggled(true);
  };

  const handleSelectFilter = (catIdx: number, btnIdx: number) => {
    setSelectedCat(catIdx);
    requestAnimationFrame(() => {
      const btn = filtersRef.current?.children[btnIdx] as HTMLButtonElement | undefined;
      btn?.focus({ preventScroll: true });
    });
  };

  const activeTicket = specialTickets[activeIndex] ?? specialTickets[0];
  const activeGood = goodsItems[activeIndex] ?? goodsItems[0];

  const filterLabels = [
    isEs ? "Todo" : "すべて",
    ...goodsItems.map((item) => (isEs ? item.esName : item.jaName)),
  ];

  const visibleGoods = goodsItems
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => selectedCat === -1 || selectedCat === idx);

  return (
    <>
      <header>
        <a href="#top" aria-label="PULSO">
          <img src="/assets/logo-header.svg" width={103} alt="PULSO" loading="eager" />
        </a>

        <nav
          id="nav"
          className={menuOpen ? "open" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              <span>{isEs ? link.es : link.ja}</span>
            </a>
          ))}
        </nav>

        <button
          id="lang"
          type="button"
          onClick={handleToggleLang}
          aria-label={
            !langToggled
              ? "Cambiar idioma"
              : isEs
              ? "日本語に切り替える"
              : "Cambiar a español"
          }
        >
          <span>JP</span> / <span>ES</span>
        </button>

        <button
          id="menu"
          type="button"
          aria-controls="nav"
          aria-expanded={menuOpen}
          aria-label="Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </header>

      <main>
        {/* 01. HOME / HERO */}
        <section className="hero">
          <img className="land" src="/assets/hero-land.svg" alt="" loading="eager" />
          <img className="woman" src="/assets/hero-woman.svg" alt="" loading="eager" />
          <img className="bird" src="/assets/bird.svg" alt="" loading="eager" />

          <div className="intro">
            <h1>
              <img src="/assets/logo-hero.svg" alt="PULSO" loading="eager" />
            </h1>
            <div className="slogan">
              {isEs
                ? "Los colores del Perú resuenan en el corazón."
                : "ペルーの彩り、心に響く。"}
            </div>
            <div className="event">
              {isEs ? "EXPOSICIÓN DE CULTURA PERUANA" : "ペルー文化展"}
            </div>
            <div className="date">
              2027.3.5 <small>{isEs ? "VIE" : "金"}</small> — 3.7{" "}
              <small>{isEs ? "DOM" : "日"}</small>
            </div>
            <div className="venue">
              {"10:00 – 16:00\u3000"}
              <span>{isEs ? "Entrada libre" : "入場無料"}</span>
              <br />
              <span>
                {isEs
                  ? "Tokyo Design Academy · Galería AMI"
                  : "東京デザイン専門学校 ギャラリーAMI"}
              </span>
            </div>
            <a href="#visit" className="cta">
              <span>{isEs ? "Cómo llegar" : "会場へのアクセス"}</span>
              {"\u3000↓"}
            </a>
          </div>
        </section>

        <div className="trim" />

        {/* 02. ABOUT */}
        <section id="about">
          <div className="wrap">
            <img className="flor" src="/assets/flower.svg" alt="" loading="eager" />
            <div className="kicker">{"02\u3000/\u3000ABOUT"}</div>
            <h2>{isEs ? "La tradición, más cerca." : "伝統を、もっと身近に。"}</h2>
            <p>
              {isEs
                ? "PULSO significa «latido» en español."
                : "「PULSO」はスペイン語で「鼓動」を意味します。"}
            </p>
            <p>
              {isEs
                ? "Cuando hablo de mi país en Japón, solemos empezar por Machu Picchu y las llamas. Quise contar también cómo se vive en el Perú. En mis ilustraciones y objetos cotidianos reúno los colores de las fiestas, el ritmo de la danza y la calidez de la gente."
                : "日本で故郷のペルーについて話すと、よくマチュピチュやリャマの話になります。私が伝えたいのは、その先にある日々の暮らしです。お祭りの色彩、踊りのリズム、人々の温かさを、イラストと身近な雑貨に込めました。"}
            </p>
            <b>Alessandra Kohatsu</b>
          </div>
        </section>

        {/* 03. CULTURE */}
        <section id="culture" className="wrap">
          <div className="kicker">{"03\u3000/\u3000CULTURE"}</div>
          <h2>
            {isEs ? "Un recorrido ilustrado por el Perú" : "絵でめぐるペルー"}
          </h2>

          <div className="scenes">
            {cultureScenes.map((scene) => (
              <article key={scene.alt}>
                <img src={scene.image} alt={scene.alt} loading="eager" />
                <h3>{isEs ? scene.esTitle : scene.jaTitle}</h3>
                <p>{isEs ? scene.esText : scene.jaText}</p>
              </article>
            ))}
          </div>

          {cultureDetails.map((detail) => (
            <details key={detail.esTitle}>
              <summary>
                <span>{isEs ? detail.esTitle : detail.jaTitle}</span>
              </summary>
              <p>{isEs ? detail.esText : detail.jaText}</p>
            </details>
          ))}
        </section>

        {/* 04. RETABLO */}
        <section id="retablo">
          <div className="wrap split">
            <figure>
              <img src="/assets/retablo.svg" alt="Retablo" loading="eager" />
              <figcaption>{"AYACUCHO\u3000/\u3000PERÚ"}</figcaption>
            </figure>
            <div>
              <div className="kicker">{"04\u3000/\u3000RETABLO"}</div>
              <h2>
                {isEs ? "Historias dentro de una caja" : "小さな箱の中の物語"}
              </h2>
              <p>
                {isEs
                  ? "El retablo ayacuchano representa escenas de la vida cotidiana, las fiestas y la fe dentro de una caja de madera."
                  : "ペルーのアヤクーチョ地方に伝わるレタブロは、木箱の中に暮らしや祭り、信仰を立体的に表現する工芸品です。"}
              </p>
              <p>
                {isEs
                  ? "Me fascinó cuántas historias caben en tan poco espacio. Para esta ilustración elegí un nacimiento iluminado por una estrella."
                  : "小さな空間にいくつもの物語が広がるところに惹かれました。このイラストに描いたのは、星に照らされたキリスト降誕の場面です。"}
              </p>
            </div>
          </div>
        </section>

        {/* 05. GOODS */}
        <section id="goods">
          <div className="wrap">
            <div className="kicker">{"05\u3000/\u3000GOODS"}</div>
            <h2>
              {isEs
                ? "Los colores del Perú en tu día a día"
                : "日常に、ペルーの彩りを。"}
            </h2>

            <div id="filters" ref={filtersRef}>
              {filterLabels.map((label, i) => {
                const catValue = i - 1;
                return (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={catValue === selectedCat}
                    onClick={() => handleSelectFilter(catValue, i)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div id="gallery">
              {visibleGoods.map(({ item, idx }) => (
                <button
                  key={item.type}
                  type="button"
                  className="item"
                  onClick={() => openGoodModal(idx)}
                >
                  <GoodArt item={item} />
                  <b>{isEs ? item.esName : item.jaName}</b>
                </button>
              ))}
            </div>

            <p className="note">
              <span>
                {isEs
                  ? "Imágenes de referencia de la colección."
                  : "※ 画像はデザインイメージです。"}
              </span>
            </p>
          </div>
        </section>

        {/* 06. SPECIAL */}
        <section id="special">
          <div className="wrap split">
            <div>
              <div className="kicker">{"06\u3000/\u3000SPECIAL"}</div>
              <h2>{isEs ? "Un recuerdo de tu visita" : "来場記念チケット"}</h2>
              <p>
                {isEs
                  ? "Cada visitante recibirá al azar uno de los tres tickets de recuerdo. No se puede elegir el diseño. Los tickets no están a la venta."
                  : "ご来場の記念に、全3種類のうち1枚をお一人様につきランダムでお渡しします。絵柄はお選びいただけません。非売品です。"}
              </p>
              <b>
                <span>
                  {isEs
                    ? "Toca un ticket para ampliarlo"
                    : "チケットをタップして拡大"}
                </span>
              </b>
            </div>

            <div className="trio">
              {specialTickets.map((tItem, idx) => (
                <button
                  key={tItem.num}
                  type="button"
                  onClick={() => openTicketModal(idx)}
                >
                  <img alt={tItem.num} src={tItem.image} loading="eager" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="trim" />

        {/* 07. EXHIBITION / VISIT */}
        <section id="visit">
          <div className="wrap split">
            <div>
              <div className="kicker">{"07\u3000/\u3000EXHIBITION"}</div>
              <h2>{isEs ? "Visita la exposición" : "開催情報"}</h2>
              <div className="date">2027.3.5 — 3.7</div>
              <p>
                {"10:00 – 16:00\u3000 /\u3000"}
                <span>{isEs ? "Entrada libre" : "入場無料"}</span>
              </p>
            </div>

            <div>
              <h3>{isEs ? "Tokyo Design Academy" : "東京デザイン専門学校"}</h3>
              <p>
                {isEs
                  ? "Galería AMI · Edificio 1, planta baja"
                  : "1号館 1階\u3000ギャラリー アミ"}
              </p>
              <p>
                {isEs
                  ? "3-62-8 Sendagaya, Shibuya, Tokio. A 3 min a pie de JR Harajuku, salida Takeshita."
                  : "東京都渋谷区千駄ヶ谷3-62-8\u3000／\u3000JR原宿駅 竹下口から徒歩3分"}
              </p>
              <a
                className="cta"
                href="https://www.google.com/maps/search/?api=1&query=東京都渋谷区千駄ヶ谷3-62-8+東京デザイン専門学校"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{isEs ? "Ver en Google Maps" : "Google マップで見る"}</span>
                {"\u3000↗"}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        {"© 2027 PULSO · Alessandra Kohatsu "}
        <a href="#top" aria-label="Top">
          ↑
        </a>
      </footer>

      <dialog
        ref={dialogRef}
        onClose={() => setModalOpen(false)}
        onClick={(e) => {
          const dialog = dialogRef.current;
          if (dialog && e.target === dialog) {
            const r = dialog.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            ) {
              closeModal();
            }
          }
        }}
      >
        <button
          id="close"
          type="button"
          aria-label="Cerrar / 閉じる"
          onClick={closeModal}
        >
          ×
        </button>

        <div id="detail">
          {modalOpen &&
            (isTicketMode ? (
              <>
                <img
                  className="big"
                  src={activeTicket.image}
                  alt={isEs ? activeTicket.esName : activeTicket.jaName}
                />
                <h3>
                  {activeTicket.num} ·{" "}
                  {isEs ? activeTicket.esName : activeTicket.jaName}
                </h3>
              </>
            ) : (
              <>
                <GoodArt item={activeGood} />
                <h3>{isEs ? activeGood.esName : activeGood.jaName}</h3>
                <p>{isEs ? activeGood.esDesc : activeGood.jaDesc}</p>
                <small>
                  {isEs
                    ? "Vista de diseño · Imagen de referencia"
                    : "※ 画像はデザインイメージです。"}
                </small>
              </>
            ))}
        </div>

        <div className="arrows">
          <button
            id="prev"
            type="button"
            aria-label="Anterior / 前へ"
            onClick={() => stepModal(-1)}
          >
            ←
          </button>
          <span id="num">
            {isTicketMode
              ? `${activeIndex + 1} / 3`
              : `${activeIndex + 1} / ${goodsItems.length}`}
          </span>
          <button
            id="next"
            type="button"
            aria-label="Siguiente / 次へ"
            onClick={() => stepModal(1)}
          >
            →
          </button>
        </div>
      </dialog>
    </>
  );
}
