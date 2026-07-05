"use client";

import { useEffect, useRef, useState } from "react";

function Counter({
  end,
  suffix = "",
  prefix = "",
}: {
  end: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const duration = 1800;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + increment, end);
      setCount(Math.floor(current));
      if (current >= end) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, end]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

const SERVERS = [
  {
    emoji: "💾",
    name: "Backup Discord",
    desc: "+280 backups de serveurs FiveM récupérables et prêts à l'emploi",
    tag: "280+ backups",
    accent: "#3b82f6",
  },
  {
    emoji: "🔓",
    name: "Base Leak",
    desc: "Les bases essentielles pour monter ton serveur FiveM de A à Z",
    tag: "Bases complètes",
    accent: "#22c55e",
  },
  {
    emoji: "🗺️",
    name: "Mapping",
    desc: "Ressources cartographiques & environnements uniques pour customiser ton monde",
    tag: "Maps & décors",
    accent: "#f59e0b",
  },
  {
    emoji: "🎨",
    name: "Logo FiveM",
    desc: "Logos job/orgas 100% inédits créés par la communauté francophone",
    tag: "Logos inédits",
    accent: "#ec4899",
  },
  {
    emoji: "🍒",
    name: "Cherry Leak",
    desc: "Scripts, leaks & ressources complètes pour enrichir ton serveur",
    tag: "Scripts & leaks",
    accent: "#ef4444",
  },
  {
    emoji: "📁",
    name: "Docs FiveM",
    desc: "Dossiers Google complets : EMS, cartel, job et bien plus encore",
    tag: "Documentation",
    accent: "#7c3aed",
  },
];

const STATS = [
  { value: 280, suffix: "+", label: "Backups disponibles", icon: "💾" },
  { value: 10000, suffix: "", label: "Objectif membres", icon: "🎯" },
  { value: 6, suffix: "", label: "Serveurs spécialisés", icon: "🌐" },
  { value: 500, suffix: "+", label: "Ressources indexées", icon: "📦" },
];

const FEATURES = [
  { icon: "🎯", title: "100% Gratuit", desc: "Aucune ressource payante. Tout est libre d'accès pour tous les passionnés." },
  { icon: "⚡", title: "Mis à jour en continu", desc: "Nouveaux backups, scripts et ressources ajoutés régulièrement par la communauté." },
  { icon: "🤝", title: "Communauté active", desc: "Des milliers de passionnés FiveM FR prêts à t'aider et partager leurs connaissances." },
  { icon: "🛡️", title: "Organisé & fiable", desc: "Chaque ressource est vérifiée et classée pour que tu trouves ce dont tu as besoin rapidement." },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ background: "#07070f", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>

      {/* Background ambiance */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div className="animate-orb" style={{
          position: "absolute", top: "-15%", left: "-5%",
          width: "700px", height: "700px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 65%)"
        }} />
        <div className="animate-orb" style={{
          position: "absolute", bottom: "-20%", right: "-10%",
          width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(79,70,229,0.08) 0%, transparent 65%)",
          animationDelay: "3s"
        }} />
        <div style={{
          position: "absolute", top: "40%", left: "50%", transform: "translate(-50%, -50%)",
          width: "1200px", height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.2), transparent)"
        }} />
      </div>

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: "68px", padding: "0 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(7,7,15,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.4s ease"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "24px" }}>⚡</span>
          <span style={{
            fontWeight: 900, fontSize: "20px", letterSpacing: "-0.02em",
            background: "linear-gradient(135deg, #fff 0%, #a78bfa 60%, #7c3aed 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            ZAYKO HUB
          </span>
        </div>

        <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
          {[
            { label: "Ressources", href: "#serveurs" },
            { label: "Backups", href: "#serveurs" },
            { label: "Scripts", href: "#serveurs" },
            { label: "Blog", href: "#" },
          ].map(({ label, href }) => (
            <a key={label} href={href} style={{
              color: "#71717a", fontSize: "14px", fontWeight: 500,
              textDecoration: "none", transition: "color 0.2s"
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#71717a")}
            >
              {label}
            </a>
          ))}
          <a href="#" className="btn-primary" style={{ padding: "9px 22px", fontSize: "14px", gap: "8px" }}>
            <span>Discord</span>
            <span>→</span>
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        position: "relative", zIndex: 1,
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", textAlign: "center",
        padding: "8rem 2rem 5rem"
      }}>
        <div className="animate-fade-up" style={{ maxWidth: "820px" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.35)",
            borderRadius: "100px", padding: "6px 18px", marginBottom: "2rem",
            fontSize: "13px", color: "#a78bfa", fontWeight: 500
          }}>
            <span style={{
              width: "7px", height: "7px", borderRadius: "50%", background: "#7c3aed",
              display: "inline-block", boxShadow: "0 0 8px #7c3aed"
            }} />
            Né en 2024 — LA référence FiveM francophone
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: "clamp(3.2rem, 9vw, 6rem)", fontWeight: 900,
            lineHeight: 1.02, letterSpacing: "-0.04em", marginBottom: "1.75rem"
          }}>
            <span className="gradient-text">Le HUB FiveM</span>
            <br />
            <span style={{ color: "#fff" }}>qui change tout.</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: "1.2rem", color: "#71717a", lineHeight: 1.75,
            maxWidth: "560px", margin: "0 auto 2.5rem"
          }}>
            Backups, scripts, mapping, logos — toutes les ressources FiveM réunies en un seul endroit.{" "}
            <span style={{ color: "#a78bfa", fontWeight: 600 }}>Gratuit. Pour toujours.</span>
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="btn-primary" style={{
              padding: "16px 36px", fontSize: "16px",
              boxShadow: "0 0 40px rgba(124,58,237,0.4)"
            }}>
              Rejoindre le HUB ⚡
            </a>
            <a href="#serveurs" className="btn-secondary" style={{ padding: "16px 36px", fontSize: "16px" }}>
              Explorer les ressources →
            </a>
          </div>

          {/* Social proof */}
          <div style={{ marginTop: "3.5rem", display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
            {["💾 280+ Backups", "🍒 Scripts & Leaks", "🗺️ Mapping", "🎨 Logos FiveM"].map(tag => (
              <span key={tag} style={{
                color: "#52525b", fontSize: "13px", fontWeight: 500,
                display: "flex", alignItems: "center", gap: "4px"
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-float" style={{
          position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)",
          color: "#3f3f46", fontSize: "12px", display: "flex", flexDirection: "column",
          alignItems: "center", gap: "8px"
        }}>
          <span>Scroll</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #3f3f46, transparent)" }} />
        </div>
      </section>

      {/* Stats */}
      <section style={{ position: "relative", zIndex: 1, padding: "2rem 2rem 5rem" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem"
        }}>
          {STATS.map(({ value, suffix, label, icon }) => (
            <div key={label} className="card" style={{ padding: "2rem", textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{icon}</div>
              <div style={{
                fontSize: "3rem", fontWeight: 900, lineHeight: 1,
                background: "linear-gradient(135deg, #fff 0%, #7c3aed 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
              }}>
                <Counter end={value} suffix={suffix} />
              </div>
              <div style={{ color: "#71717a", fontSize: "14px", marginTop: "6px", fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Servers */}
      <section id="serveurs" style={{ position: "relative", zIndex: 1, padding: "4rem 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)",
              borderRadius: "100px", padding: "5px 16px", marginBottom: "1.25rem",
              fontSize: "12px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.08em"
            }}>
              L'écosystème
            </div>
            <h2 style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900,
              letterSpacing: "-0.03em", marginBottom: "1rem"
            }}>
              6 serveurs. Un seul univers.
            </h2>
            <p style={{ color: "#71717a", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>
              Chaque serveur est spécialisé. Chaque ressource est organisée pour te faire gagner du temps.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem"
          }}>
            {SERVERS.map(({ emoji, name, desc, tag, accent }) => (
              <div key={name} className="card" style={{ padding: "1.75rem", cursor: "pointer" }}
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = `${accent}55`;
                  el.style.boxShadow = `0 20px 60px ${accent}18`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.07)";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "2.5rem" }}>{emoji}</span>
                  <span style={{
                    background: `${accent}20`, color: accent,
                    border: `1px solid ${accent}40`,
                    borderRadius: "100px", padding: "3px 12px",
                    fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap"
                  }}>
                    {tag}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.6rem" }}>{name}</h3>
                <p style={{ color: "#71717a", fontSize: "14px", lineHeight: 1.65 }}>{desc}</p>
                <div style={{
                  marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "6px",
                  color: accent, fontSize: "13px", fontWeight: 700
                }}>
                  Rejoindre le serveur →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ position: "relative", zIndex: 1, padding: "5rem 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{
              fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900,
              letterSpacing: "-0.03em", marginBottom: "1rem"
            }}>
              Pourquoi le Zayko HUB ?
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ padding: "2rem" }}>
                <div style={{
                  width: "48px", height: "48px", borderRadius: "12px",
                  background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "22px", marginBottom: "1.25rem"
                }}>
                  {icon}
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem" }}>{title}</h3>
                <p style={{ color: "#71717a", fontSize: "14px", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section style={{ position: "relative", zIndex: 1, padding: "5rem 2rem" }}>
        <div style={{
          maxWidth: "720px", margin: "0 auto", textAlign: "center",
          background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(79,70,229,0.08) 100%)",
          border: "1px solid rgba(124,58,237,0.25)", borderRadius: "28px",
          padding: "4.5rem 3rem", position: "relative", overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: "-50%", left: "50%", transform: "translateX(-50%)",
            width: "400px", height: "400px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
            pointerEvents: "none"
          }} />
          <div style={{ fontSize: "3.5rem", marginBottom: "1.25rem" }}>🚀</div>
          <h2 style={{
            fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 900,
            letterSpacing: "-0.03em", marginBottom: "1rem"
          }}>
            Prêt à rejoindre l'aventure ?
          </h2>
          <p style={{ color: "#71717a", fontSize: "1.1rem", marginBottom: "2.5rem", lineHeight: 1.7 }}>
            10 000 passionnés. Un seul objectif :{" "}
            <span style={{ color: "#a78bfa", fontWeight: 600 }}>
              faire grandir la scène FiveM FR.
            </span>
          </p>
          <a href="#" className="btn-primary" style={{
            padding: "18px 44px", fontSize: "17px",
            boxShadow: "0 0 60px rgba(124,58,237,0.5)"
          }}>
            Rejoindre le Discord ⚡
          </a>
          <p style={{ color: "#52525b", fontSize: "13px", marginTop: "1.25rem" }}>
            Gratuit · Sans inscription · Immédiat
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        position: "relative", zIndex: 1,
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "2.5rem 2rem"
      }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "1rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "20px" }}>⚡</span>
            <span style={{
              fontWeight: 800, fontSize: "16px",
              background: "linear-gradient(135deg, #fff, #7c3aed)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>
              ZAYKO HUB
            </span>
          </div>
          <div style={{ color: "#3f3f46", fontSize: "13px" }}>
            Construit par des passionnés, pour des passionnés. 100% gratuit.
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Discord", "Ressources", "Blog"].map(link => (
              <a key={link} href="#" style={{
                color: "#52525b", fontSize: "13px", textDecoration: "none",
                transition: "color 0.2s"
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#a78bfa")}
                onMouseLeave={e => (e.currentTarget.style.color = "#52525b")}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
