"use client";
import { useEffect, useRef, useState } from "react";
import { categorias, imagens, pecas, series } from "./catalogo";
import { iniciarMovimento } from "./movimento";

const instagram = "https://www.instagram.com/fiosturquesa.crochet/";
const emailAtelie = "marciadenise.s@gmail.com";

function solicitarNovidades(event) {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get("email").trim();
  const mensagem = "Olá! Gostaria de receber novidades da Fios Turquesa em " + email + ".";
  window.location.href = "mailto:" + emailAtelie + "?subject=Novidades%20da%20Fios%20Turquesa&body=" + encodeURIComponent(mensagem);
}
const valor = p => p.preco ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(p.preco) : "Sob consulta";
const foto = nome => imagens + nome + ".jpg";

export default function Home() {
  const [painel, abrir] = useState("");
  const [termo, buscar] = useState("");
  const [filtro, filtrar] = useState("");
  const [ativa, selecionar] = useState(null);
  const [sacola, atualizar] = useState([]);
  const modal = useRef(null);
  useEffect(iniciarMovimento, []);
  const trilho = useRef(null);
  useEffect(() => {
    try {
      const dados = JSON.parse(localStorage.getItem("ft-selecao") || "[]");
      if (Array.isArray(dados)) atualizar(dados.filter(id => pecas.some(p => p.codigo === id)));
    } catch {}
  }, []);
  useEffect(() => {
    if (painel && !modal.current.open) modal.current.showModal();
    if (!painel && modal.current.open) modal.current.close();
  }, [painel]);
  function salvar(lista) {
    atualizar(lista);
    try { localStorage.setItem("ft-selecao", JSON.stringify(lista)); } catch {}
  }
  function verPeca(p) { selecionar(p); abrir("Peça"); }
  function escolher(nome) {
    filtrar(nome); abrir("");
    trilho.current?.scrollTo({ left: 0 });
    requestAnimationFrame(() => document.getElementById("pecas")?.scrollIntoView());
  }
  const destaques = filtro ? pecas.filter(p => p.categoria === filtro || p.serie === filtro) : pecas.slice(0,5);
  const resultados = pecas.filter(p => [p.nome,p.serie,p.codigo,p.categoria].join(" ").toLowerCase().includes(termo.trim().toLowerCase()));
  return <main id="inicio">
    <header className="cab">
      <nav className="principal" aria-label="Navegação principal"><button className="movel" onClick={()=>abrir("Menu")}>Menu</button><button onClick={()=>abrir("Categorias")}>Categorias</button><button onClick={()=>abrir("Coleções")}>Coleções</button><a href="#pecas" onClick={()=>filtrar("")}>Peças</a><a href="#atelie">O ateliê</a></nav>
      <a className="selo" href="#inicio" aria-label="FIOS TURQUESA, início">ft</a>
      <nav aria-label="Ferramentas"><span className="local">Curitiba · Brasil</span><button onClick={()=>abrir("Buscar")}>Buscar</button><button onClick={()=>abrir("Sacola")}>Sacola ({sacola.length})</button></nav>
    </header>
    <section className="campanha">
      <picture><source media="(max-width: 600px)" srcSet={foto("mobile")}/><img src={foto("campanha")} alt="Campanha editorial de joias com mãos e anéis" fetchPriority="high"/></picture>
      <div className="assinatura"><h1>FIOS TURQUESA</h1><div><i>Crochê artesanal</i><strong>ATELIÊ</strong><small>CURITIBA</small></div></div>
      <a className="descer" href="#categorias" aria-label="Explorar categorias">↓</a>
    </section>
    <section id="categorias" className="grade" aria-label="Categorias">{categorias.map(c=><button className="tile" key={c.nome} onClick={()=>escolher(c.nome)}><img src={foto(c.foto)} alt=""/><img className="hover" src={foto(c.detalhe)} alt="" loading="lazy"/><span>{c.nome}</span></button>)}</section>
    <section id="pecas" aria-label="Peças em destaque" className="selecao">
      <div className="barra"><h2>{filtro || "Peças em destaque"}</h2><div>{filtro && <button onClick={()=>filtrar("")}>Ver todas</button>}<button aria-label="Peças anteriores" onClick={()=>trilho.current.scrollBy({left:-trilho.current.clientWidth,behavior:"smooth"})}>←</button><button aria-label="Próximas peças" onClick={()=>trilho.current.scrollBy({left:trilho.current.clientWidth,behavior:"smooth"})}>→</button></div></div>
      <div ref={trilho} className="trilho">{destaques.map(p=><button className="produto" key={p.codigo} onClick={()=>verPeca(p)}><img src={foto(p.foto)} alt={p.nome} loading="lazy"/><small>{p.serie} Series</small><b>{p.codigo}</b><span>{valor(p)}</span></button>)}</div>
    </section>
    <section className="manifesto" id="atelie">
      <h2>FIOS QUE<br/>GANHAM FORMA<br/><em>feitos à mão.</em></h2>
      <p>Em Curitiba, cada peça da Fios Turquesa nasce ponto a ponto. Conheça o ateliê e converse com a artesã sobre modelos à pronta entrega e encomendas.</p>
      <a href={instagram}>
        <span className="janela"><span className="rotulo">
          <span>Conhecer o ateliê</span>
          <span aria-hidden="true">Conhecer o ateliê</span>
        </span></span>
      </a>
    </section>
    <section className="grade" aria-label="Séries">{series.map(s=><button className="tile" key={s} onClick={()=>escolher(s)}><img loading="lazy" src={foto(s.toLowerCase()+"-series")} alt=""/><span>{s} Series</span></button>)}</section>
    <footer className="rodape">
      <img className="rodape-marca" src="/assinatura-rodape.svg" width="1400" height="420" alt="FIOS TURQUESA ATELIÊ" />
      <section className="rodape-contato" aria-label="Contato">
        <a href={instagram}>Instagram</a>
        <a href={"mailto:" + emailAtelie}>Contato</a>
        <p>Conheça o universo Fios Turquesa</p>
        <form className="rodape-email" onSubmit={solicitarNovidades}>
          <input type="email" name="email" required autoComplete="email" aria-label="Seu e-mail" placeholder="Seu e-mail" />
          <button type="submit" aria-label="Solicitar novidades pelo aplicativo de e-mail" title="Abrir pedido no seu aplicativo de e-mail"><span aria-hidden="true"/></button>
        </form>
      </section>
      <small className="rodape-direitos">© {new Date().getFullYear()} Fios Turquesa — Todos os direitos reservados.</small>
    </footer>
    <dialog ref={modal} onClose={()=>abrir("")} onClick={e=>{if(e.target===modal.current) abrir("");}} aria-labelledby="dialog-title"><section className="gaveta"><div className="barra"><h2 id="dialog-title">{painel}</h2><button aria-label="Fechar" onClick={()=>abrir("")}>Fechar ×</button></div>
      {["Menu","Categorias","Coleções"].includes(painel) && <div className="opcoes">{(painel==="Categorias"?categorias.map(c=>c.nome):painel==="Coleções"?series:[...categorias.map(c=>c.nome),...series]).map(s=><button key={s} onClick={()=>escolher(s)}>{s}</button>)}<a href="#atelie" onClick={()=>abrir("")}>O ateliê</a></div>}
      {painel==="Buscar" && <><input autoFocus type="search" value={termo} placeholder="Buscar por peça, código ou série" aria-label="Buscar peças" onChange={e=>buscar(e.target.value)}/><div className="opcoes">{resultados.map(p=><button key={p.codigo} onClick={()=>verPeca(p)}>{p.nome}</button>)}{!resultados.length && <p>Nenhuma peça encontrada.</p>}</div></>}
      {painel==="Peça" && ativa && <><img className="detalhe" src={foto(ativa.foto)} alt={ativa.nome}/><small>{ativa.serie} Series · {ativa.codigo}</small><h3>{ativa.nome}</h3><p>{valor(ativa)} · Peça demonstrativa</p><button className="acao" onClick={()=>{salvar([...sacola,ativa.codigo]);abrir("Sacola");}}>Adicionar à sacola</button></>}
      {painel==="Sacola" && <>{!sacola.length && <p>Sua sacola está vazia.</p>}{sacola.map((id,i)=>{const p=pecas.find(item=>item.codigo===id);return <div className="linha" key={id+"-"+i}><img src={foto(p.foto)} alt=""/><span>{p.nome}<br/>{valor(p)}</span><button onClick={()=>salvar(sacola.filter((_,n)=>n!==i))}>Remover</button></div>;})}<p className="nota">Seleção demonstrativa. Para encomendar crochê, fale com o ateliê.</p><a className="acao" href={instagram}>Consultar no Instagram</a></>}
    </section></dialog>
  </main>;
}
