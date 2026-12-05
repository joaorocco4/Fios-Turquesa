import Gallery from "./gallery";

const instagram = "https://www.instagram.com/fiosturquesa.crochet/";
const links = [["Peças", "#pecas"], ["O ateliê", "#atelie"], ["Encomendas", "#encomendas"], ["Instagram", instagram]];

export default function Home() {
  return <main>
    <section aria-label="Fios Turquesa Crochet" className="hero relative isolate overflow-hidden text-white">
      <div className="ocean" aria-hidden="true"><div className="orb" /></div>
      <header className="absolute inset-x-0 top-0 z-10 flex items-start justify-between px-[7vw] py-8 md:px-[11vw] md:py-10">
        <a href="#inicio" className="brand">fios turquesa <small>crochet</small></a>
        <nav aria-label="Menu principal" className="flex flex-col items-end gap-1 text-xs uppercase tracking-wider">
          {links.map(([label, url]) => <a className="px-1 py-1 hover:underline" key={label} href={url}>{label}</a>)}
        </nav>
      </header>
      <div id="inicio" className="absolute inset-0 grid place-content-center text-center">
        <h1 className="hero-title">Fios <em>Turquesa</em></h1>
        <span aria-hidden="true" className="mx-auto mt-8 size-1.5 rounded-full bg-white"/>
      </div>
      <a href="#pecas" className="scroll-link absolute bottom-[8%] left-[7vw] flex items-center gap-3 md:left-[11vw]"><span className="scroll-icon" aria-hidden="true">↓</span>Ver peças</a>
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
