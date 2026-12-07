import "./globals.css";
import "./movimento.css";

export const metadata = {
  title: "Fios Turquesa Crochet | Ateliê em Curitiba",
  description: "Conheça as blusas de crochê feitas à mão pela Fios Turquesa, em Curitiba e região.",
};

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
