import Gallery from "./gallery";

const instagram = "https://www.instagram.com/fiosturquesa.crochet/";
const links = [["Peças", "#pecas"], ["O ateliê", "#atelie"], ["Encomendas", "#encomendas"], ["Instagram", instagram]];

export default function Home() {
  return <main>
    <section id="inicio" aria-label="Fios Turquesa Crochet" className="hero relative isolate overflow-hidden text-white">
      <div className="ocean" aria-hidden="true" />
      <header className="hero-header">
        <a href="#inicio" className="brand">fios turquesa <small>crochet</small></a>
        <span className="location">Curitiba · PR</span>
        <nav aria-label="Menu principal" className="hero-menu">
          {links.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
        </nav>
      </header>
      <h1 className="hero-title">F<em>i</em>os Turquesa</h1>
      <span className="hero-dot" aria-hidden="true" />
      <a href="#pecas" className="scroll-link" aria-label="Rolar para ver as peças">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs><path id="scroll-ring" d="M32,32 m-23,0 a23,23 0 1,1 46,0 a23,23 0 1,1 -46,0" /></defs>
          <text><textPath href="#scroll-ring" textLength="143">VER PEÇAS · VER PEÇAS · </textPath></text>
          <g fill="none" stroke="currentColor" strokeWidth="1.25"><ellipse cx="32" cy="32" rx="5.5" ry="8"/><path d="M32 28v7m-2.5-2.5L32 35l2.5-2.5"/></g>
        </svg>
      </a>
    </section>
    <section id="pecas" className="mx-auto grid max-w-[1320px] gap-10 px-[7vw] py-18 md:grid-cols-2 md:gap-16 md:py-28">
      <Gallery />
      <article className="self-center">
        <p className="kicker">Blusas de crochê</p>
        <h2>Blusa Maré</h2>
        <p className="mt-4">Modelo ilustrativo · Valor sob consulta</p>
        <p className="my-7 max-w-prose">Pontos vazados, decote quadrado e ondas delicadas na barra. O tom turquesa destaca o desenho do crochê.</p>
        <a href={instagram} className="pill">Consultar a artesã</a>
        <details className="mt-8"><summary>Medidas e caimento</summary><p>Consulte as medidas de busto e comprimento da peça e compare com uma blusa sua.</p></details>
        <details><summary>Entrega e pagamento</summary><p>Informe seu bairro para combinar a entrega em Curitiba e região e o pagamento diretamente com a artesã.</p></details>
      </article>
    </section>
    <section id="atelie" className="grid gap-8 bg-mist px-[7vw] py-16 md:grid-cols-2 md:items-center">
      <div><p className="kicker">Curitiba e região</p><h2>O ateliê</h2></div>
      <div><img src="/marca.png" alt="Fios Turquesa Crochet" width="160" className="mb-5 mix-blend-multiply"/><p className="max-w-md">Uma artesã faz cada blusa à mão. Algumas já estão prontas. Outras começam com uma conversa sobre a cor e o caimento de quem vai vestir.</p></div>
    </section>
    <footer id="encomendas" className="bg-ink px-[7vw] py-16 text-white"><h2>Encomendas</h2><p className="my-5 max-w-lg">Conte qual modelo você imaginou. A artesã combina com você as medidas, o valor e o prazo.</p><a className="pill" href={instagram}>Conversar no Instagram</a></footer>
  </main>;
}
