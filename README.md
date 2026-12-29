# Portfólio de Clistenys Eduardo

[Português](https://clistenys.github.io/) · [English](https://clistenys.github.io/en.html) · [Sphirit](https://clistenys.github.io/sphirit/)

O GitHub Pages publica a raiz da branch `master`. Todo o HTML já está versionado. O visitante pode abrir e compartilhar cada projeto por um endereço como `/super-dev/` ou `/super-dev/en.html`.

## Atualizar o catálogo

1. Edite [src/projects.mjs](src/projects.mjs). A ordem dos projetos define a grade. Os nove primeiros aparecem antes de expandir a lista. Os pares de textos seguem a ordem português e inglês.
2. Coloque a capa em `assets/<slug>.webp`. Use `video` para o ID do YouTube, `drive` para o ID de vídeo do Google Drive ou `shots` para as capturas numeradas em `assets/<slug>-<n>.webp`. A primeira captura também serve como capa. Marque ilustrações conceituais com `art: true`.
3. Defina fundo, destaque e cor secundária em [src/themes.mjs](src/themes.mjs). Os percursos de três fichas ficam em [src/tours.mjs](src/tours.mjs). As coleções de laboratórios, resíduos, ambientes e inspeções ficam em [src/collections.mjs](src/collections.mjs). O gerador das fichas é [src/gallery.mjs](src/gallery.mjs). Para combinar um vídeo e uma galeria, informe também as legendas em `captions` e, se desejar, uma imagem do vídeo em `poster`.
4. Edite a apresentação, a experiência, os links e a estrutura comum em [src/build.mjs](src/build.mjs). Os estilos e comportamentos das páginas novas ficam em [portfolio.css](portfolio.css) e [portfolio.js](portfolio.js). Os gráficos de [labs.js](labs.js) são exemplos didáticos independentes da aplicação VR.
5. Na raiz do repositório, execute os comandos abaixo com Node.js 20 ou mais recente. Não há pacotes a instalar.

```sh
node src/build.mjs
node src/check.mjs
```

O gerador escreve as duas versões da home e de cada projeto, exceto Sphirit. A verificação confere arquivos locais, âncoras, rotas e URLs canônicas. Revise com um servidor HTTP local na raiz, por exemplo `python -m http.server 8080 --bind 127.0.0.1`. Inclua o HTML gerado no mesmo commit das fontes e das mídias.

## Identidade visual e mídias

O tema em [sphirit/style.css](sphirit/style.css) define a paleta, a grade de pontos, a escala em pixels, os botões, as molduras e o brilho dos títulos. Tiny5, Space Grotesk e os ícones do menu são locais. A home e as páginas novas usam esses recursos diretamente.

[Sphirit](sphirit/) mantém a abertura animada, o teaser, as fichas e os GIFs próprios. Edite `sphirit/index.html` e `sphirit/en.html` diretamente. Ao alterar `sphirit/assets/devlog.json`, mantenha a cópia em `sphirit/offline-data.js` sincronizada. O endereço antigo `/sphirit/pt/` encaminha para `/sphirit/` e conserva a seção.

Os textos do catálogo vieram do [portfólio publicado no Notion](https://slash-fibula-7ce.notion.site/Portif-lio-Clistenys-13e355d7d4bb80a690ade1723dbb2a50). As prévias usam os vídeos dos projetos, as imagens do repositório e as capturas publicadas no itch.io. A bancada da home e as capas de ByLab Rooms, Laughtale, Rasgando os Céus e Showroom Hyundai são ilustrações geradas para o portfólio. Os players externos são carregados sob demanda.

Os ícones pixelados em `assets/icons-*.webp` são ilustrações geradas para os seletores do portfólio. As dez capturas do [Checklist Veicular VR](checklist-veicular-vr/) são do protótipo da Miniverso. As fichas separam as inspeções do protótipo das planejadas. A ilustração e o modelo da guia de Ayara vêm da [página no itch.io](https://ayarahealthtech.itch.io/ayara) e do [site da Ayara](https://www.ayarahealthtech.com/).

## Versões anteriores

A tag [estavel-portfolio-v1](https://github.com/clistenys/clistenys.github.io/tree/estavel-portfolio-v1) preserva a primeira home com 19 projetos, no commit `1e0cd25`. Para reverter apenas a atualização das paletas e galerias, reverta o commit dessa atualização em `master` e publique o novo commit.

A tag [estavel-antes-da-home](https://github.com/clistenys/clistenys.github.io/tree/estavel-antes-da-home) preserva o estado anterior à migração, no commit `89f59ac`. Para desfazer a publicação mantendo o histórico, use `git revert` no commit da migração e envie o novo commit para `master`.
