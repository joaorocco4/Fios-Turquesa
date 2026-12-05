# Fios Turquesa Crochet

Use Node.js 22. Instale as dependências com `npm ci`, execute `npm run dev` e abra http://localhost:3000. Para produção com servidor Next.js, execute `npm run build` e depois `npm start`.

Edite os textos, links e seções em `app/page.jsx`. A abertura abstrata e a paleta ficam em `app/globals.css`, junto ao tema do Tailwind. A galeria React fica em `app/gallery.jsx` e as imagens em `public/`.

A vitrine usa dados locais e encaminha consultas ao Instagram. O Django está previsto para uma etapa futura. Para gerar os arquivos estáticos da prévia em PowerShell, execute `$env:SITE_EXPORT="1"` e `npm run build`. O resultado fica em `out/`.
