import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { F as Flame, S as Star, C as Check, X, G as Gift, a as Shield, b as Clock, L as Lock, c as ChevronDown } from "../_libs/lucide-react.mjs";
const capaLivro = "/assets/capadolivro-BCBS0lU5.jpg";
const bonusErros = "/assets/bonus1-DPwN3i6Q.jpg";
const bonusAlimentar = "/assets/bonus2-ebakqTwy.jpg";
const resultado1 = "/assets/resultado1-1JOJqNVp.jpg";
const resultado2 = "/assets/resultado2-BTFCJ3BQ.jpg";
const resultado3 = "/assets/resultado3-DOXAoxGP.jpg";
function Countdown() {
  const [time, setTime] = reactExports.useState({
    h: 0,
    m: 15,
    s: 42
  });
  reactExports.useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => {
        let {
          h,
          m,
          s
        } = t;
        if (s > 0) s--;
        else if (m > 0) {
          m--;
          s = 59;
        } else if (h > 0) {
          h--;
          m = 59;
          s = 59;
        }
        return {
          h,
          m,
          s
        };
      });
    }, 1e3);
    return () => clearInterval(id);
  }, []);
  const wrapStyle = {
    display: "block",
    width: "100%",
    maxWidth: "360px",
    margin: "24px auto",
    textAlign: "center",
    overflow: "visible"
  };
  const rowStyle = {
    display: "table",
    width: "100%",
    borderSpacing: "5px 0",
    tableLayout: "fixed"
  };
  const boxStyle = {
    display: "table-cell",
    width: "30%",
    minWidth: "70px",
    height: "76px",
    verticalAlign: "middle",
    backgroundColor: "#db2777",
    color: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.22)"
  };
  const numberStyle = {
    display: "block",
    fontSize: "28px",
    lineHeight: "30px",
    fontWeight: 900,
    color: "#ffffff",
    fontFamily: "Arial, sans-serif"
  };
  const labelStyle = {
    display: "block",
    marginTop: "4px",
    fontSize: "11px",
    lineHeight: "12px",
    fontWeight: 700,
    color: "#ffffff",
    textTransform: "uppercase",
    fontFamily: "Arial, sans-serif"
  };
  const colonStyle = {
    display: "table-cell",
    width: "12px",
    color: "#db2777",
    fontSize: "26px",
    fontWeight: 900,
    verticalAlign: "middle"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: wrapStyle, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: rowStyle, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: boxStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: numberStyle, children: String(time.h).padStart(2, "0") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: labelStyle, children: "Horas" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: colonStyle, children: ":" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: boxStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: numberStyle, children: String(time.m).padStart(2, "0") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: labelStyle, children: "Min" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: colonStyle, children: ":" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: boxStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: numberStyle, children: String(time.s).padStart(2, "0") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: labelStyle, children: "Seg" })
    ] })
  ] }) });
}
function Faq({
  q,
  a
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-xl bg-card overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(!open), className: "w-full flex items-center justify-between p-5 text-left hover:bg-muted transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: q }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `w-5 h-5 text-primary transition-transform ${open ? "rotate-180" : ""}` })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5 text-muted-foreground", children: a })
  ] });
}
function CTAButton({
  children,
  variant = "primary",
  href
}) {
  const base = "w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg uppercase tracking-wide transition-all hover:scale-[1.02] active:scale-95 shadow-[var(--shadow-soft)] text-center leading-tight whitespace-normal";
  const styles = variant === "premium" ? "bg-pink-500 text-black hover:shadow-[var(--shadow-glow)]" : "bg-[#111827] text-white";
  if (href) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, target: "_blank", rel: "noopener noreferrer", className: `${base} ${styles}`, children });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `${base} ${styles}`, children });
}
function Index() {
  const benefits = ["30 exercícios caseiros passo a passo", "Treinos para iniciantes e avançadas", "Técnicas para ativar os glúteos corretamente", "Exercícios sem necessidade de equipamentos", "Rotinas rápidas para quem tem pouco tempo", "Estratégias para potencializar os resultados"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-amber-400 text-black text-center py-3 px-4 font-bold text-xs sm:text-sm md:text-base tracking-wide leading-snug", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "inline w-4 h-4 mr-1 text-red-600" }),
      " OFERTA ESPECIAL DE 10R$ HOJE! APROVEITE ANTES QUE ACABE!"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative overflow-hidden bg-[var(--gradient-hero)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-xs font-semibold text-primary mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-[var(--gold)] text-[var(--gold)]" }),
          " +1.000 mulheres satisfeitas"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground", children: [
          "Descubra os ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "30 Exercícios Caseiros" }),
          " para Aumentar Rapidamente o Bumbum"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-muted-foreground", children: "Imagine olhar-se ao espelho daqui a algumas semanas e ver um bumbum mais firme, redondo e empinado — sem precisar gastar com academia." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-2", children: ["Garantia de 7 dias", "Exercícios simples de fazer em casa", "Mais de 1.000 mulheres satisfeitas"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-5 h-5 text-success" }),
          " ",
          t
        ] }, t)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#planos", style: {
          display: "block",
          width: "100%",
          boxSizing: "border-box",
          marginTop: "28px",
          padding: "18px 16px",
          backgroundColor: "#ec4899",
          color: "#000000",
          border: "3px solid #000000",
          borderRadius: "12px",
          fontFamily: "Arial, sans-serif",
          fontSize: "19px",
          lineHeight: "22px",
          fontWeight: 900,
          textAlign: "center",
          textDecoration: "none",
          textTransform: "uppercase",
          boxShadow: "0 8px 22px rgba(0,0,0,0.25)",
          clear: "both"
        }, children: "Adquirir Agora" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: capaLivro, alt: "Capa do livro 30 Exercícios Caseiros para Aumentar o Bumbum", className: "w-full max-w-md drop-shadow-[0_25px_50px_rgba(0,0,0,0.35)]", width: 800, height: 1e3 }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-4xl mx-auto px-4 py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg text-muted-foreground leading-relaxed", children: [
      "Criamos a cartilha ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: '"30 Exercícios Caseiros para Aumentar Rapidamente o Bumbum"' }),
      ". Um guia prático, simples e eficaz, desenvolvido para ativar os músculos corretos dos glúteos e ajudar você a conquistar curvas mais bonitas sem sair de casa."
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-center text-foreground", children: "O que você vai encontrar" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid sm:grid-cols-2 gap-4", children: benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-5 rounded-xl bg-card border border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-[var(--gradient-primary)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: b })
      ] }, b)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-4xl mx-auto px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-center text-foreground", children: "Por que a maioria das mulheres não consegue aumentar o bumbum?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-center text-muted-foreground", children: "Muitas fazem exercícios aleatórios da internet que não trabalham corretamente os músculos dos glúteos. O resultado?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid sm:grid-cols-3 gap-4", children: ["Pouca evolução", "Falta de motivação", "Meses sem resultados visíveis"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-5 rounded-xl border border-destructive/20 bg-destructive/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-6 h-6 text-destructive flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: t })
      ] }, t)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-8 text-center text-lg text-foreground", children: [
        "Com esta cartilha, você aprenderá uma ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary", children: "sequência simples e eficiente" }),
        " para estimular os músculos certos e acelerar seus resultados."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[var(--gradient-hero)] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-foreground", children: "Imagine-se daqui a algumas semanas..." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid sm:grid-cols-2 gap-4 text-left", children: ["Bumbum mais firme", "Bumbum mais empinado", "Mais confiança ao usar qualquer roupa", "Corpo mais harmonioso", "Mais autoestima ao olhar-se no espelho"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4 rounded-xl bg-card shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "🍑" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: t })
      ] }, t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-5xl mx-auto px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-pink-600 text-white font-extrabold text-sm sm:text-lg md:text-xl uppercase tracking-wider sm:tracking-widest shadow-lg text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 fill-current" }),
          " Resultados das Alunas"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-3xl md:text-4xl font-bold text-foreground", children: "Veja as transformações reais" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Mulheres que aplicaram o método e conquistaram o bumbum dos sonhos." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6", children: [resultado1, resultado2, resultado3].map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden bg-card border border-border shadow-[var(--shadow-soft)] aspect-[3/4]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: `Resultado de aluna ${i + 1}`, className: "w-full h-full object-cover" }) }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-5xl mx-auto px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-pink-600 text-white font-extrabold text-sm sm:text-lg md:text-xl uppercase tracking-wider sm:tracking-widest shadow-lg text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-5 h-5" }),
          " BÔNUS EXCLUSIVOS DE HOJE"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-3xl md:text-4xl font-bold text-foreground", children: "Ao adquirir hoje, você recebe gratuitamente:" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid md:grid-cols-2 gap-6", children: [{
        n: "#1",
        title: "Os 15 Erros que Impedem o Crescimento do Bumbum",
        desc: "Descubra os erros mais comuns que fazem milhares de mulheres perderem tempo sem conseguir resultados.",
        old: "R$ 27,90",
        img: bonusErros
      }, {
        n: "#2",
        title: "Guia Alimentar para Potencializar o Crescimento dos Glúteos",
        desc: "Aprenda quais alimentos ajudam a favorecer o desenvolvimento muscular e potencializar os resultados.",
        old: "R$ 19,90",
        img: bonusAlimentar
      }].map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-7 rounded-2xl bg-card border-2 border-[var(--gold)]/40 shadow-[var(--shadow-soft)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-3 left-6 px-3 py-1 bg-[var(--gradient-gold)] rounded-full text-xs font-bold uppercase tracking-wide", children: [
          "BÔNUS ",
          b.n
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: b.img, alt: b.title, className: "w-40 md:w-48 mx-auto mt-2 mb-4 drop-shadow-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-foreground mt-2", children: b.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: b.desc }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "line-through text-muted-foreground", children: [
            "De ",
            b.old
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
            display: "inline-block",
            padding: "7px 12px",
            backgroundColor: "#16a34a",
            color: "#ffffff",
            border: "2px solid #064e3b",
            borderRadius: "999px",
            fontFamily: "Arial, sans-serif",
            fontSize: "15px",
            lineHeight: "18px",
            fontWeight: 900,
            whiteSpace: "normal"
          }, children: "Por R$ 0,00 hoje" })
        ] })
      ] }, b.n)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 text-center p-6 rounded-2xl bg-emerald-600 text-white shadow-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg", children: [
          "🎁 TOTAL DOS BÔNUS: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-through opacity-75", children: "R$ 47,80" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold mt-1", children: "HOJE VOCÊ RECEBE TUDO GRATUITAMENTE!" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--gradient-gold)] mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-10 h-10 text-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-foreground", children: "Garantia Incondicional de 7 Dias" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg text-muted-foreground", children: "Sua compra é totalmente segura. Se por qualquer motivo você achar que a cartilha não é para você, basta solicitar o reembolso dentro de 7 dias e receberá 100% do seu dinheiro de volta." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-semibold text-foreground", children: "Sem burocracia. Sem perguntas." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "planos", className: "max-w-6xl mx-auto px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-5xl font-bold text-center text-foreground", children: "Escolha Seu Plano" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 grid md:grid-cols-2 gap-6 items-stretch", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 rounded-3xl bg-card border border-border flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-foreground", children: "Plano Básico" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm line-through text-muted-foreground", children: "De R$ 29,90" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-5xl font-bold text-foreground", children: [
              "R$ 10",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: ",00" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Pagamento único" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-3 flex-1", children: ["Cartilha 30 Exercícios Caseiros", "Acesso imediato", "Garantia de 7 dias"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-5 h-5 text-success" }),
            t
          ] }, t)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { href: "https://pay.hotmart.com/I106277790K?off=q4kiqmuh&checkoutMode=10", children: "Quero Começar Agora" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm text-muted-foreground mt-4", children: "⏳ Ainda dá tempo de conhecer o Premium abaixo..." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-8 rounded-3xl bg-slate-900 text-white flex flex-col shadow-xl border-2 border-amber-400 md:scale-105", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-400 rounded-full text-xs font-bold uppercase tracking-wide text-black flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-current" }),
            " Mais Escolhido"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-white", children: "Plano Premium" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-slate-300", children: "A solução completa para maximizar seus resultados." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm line-through text-slate-400", children: "De R$ 97,90" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-5xl font-bold text-white", children: [
              "R$ 37",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: ",90" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-300 mt-1", children: "Pagamento único" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm font-semibold text-amber-400", children: "🔥 +2.300 mulheres já escolheram este plano" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-3 flex-1", children: ["Cartilha completa", "Acesso vitalício", "Atualizações futuras gratuitas", "Bônus #1: Os 15 Erros que Impedem o Crescimento", "Bônus #2: Guia Alimentar para Glúteos", "Garantia estendida de 15 dias", "Suporte prioritário"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-slate-100", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" }),
            t
          ] }, t)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CTAButton, { variant: "premium", href: "https://pay.hotmart.com/I106277790K?checkoutMode=10", children: "Quero o Plano Premium" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wide", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
          " Oferta encerrando em breve"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "inline-flex items-center gap-2 text-sm text-muted-foreground mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
          " Pagamento 100% Seguro"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-2xl mx-auto mt-6 text-lg text-foreground", children: "Seu próximo treino pode ser o primeiro passo para conquistar o bumbum que você sempre desejou." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold text-center text-foreground", children: "Perguntas Frequentes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { q: "Como receberei meu acesso?", a: "Imediatamente após a confirmação do pagamento, você receberá o link de acesso no seu e-mail." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { q: "Preciso de equipamentos?", a: "Não. Todos os exercícios foram pensados para serem feitos em casa, sem nenhum equipamento." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { q: "Os exercícios servem para iniciantes?", a: "Sim! A cartilha contém variações para iniciantes e progressões para quem já tem mais experiência." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { q: "Quanto tempo por dia preciso treinar?", a: "Entre 15 e 30 minutos por dia já são suficientes para começar a notar resultados." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Faq, { q: "Como funciona a garantia?", a: "Você tem 7 dias (ou 15 dias no Premium) para testar. Se não gostar, devolvemos 100% do valor, sem perguntas." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "py-10 text-center text-sm text-muted-foreground border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " — Todos os direitos reservados."
    ] }) })
  ] });
}
export {
  Index as component
};
