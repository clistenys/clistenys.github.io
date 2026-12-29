import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { projects } from './projects.mjs';
import { themes } from './themes.mjs';
import { collections } from './collections.mjs';
import { gallery } from './gallery.mjs';

const root = new URL('../', import.meta.url);
function versioned(file) {
  const content = readFileSync(new URL(file, root),'utf8').replaceAll('\r','');
  return file + '?v=' + createHash('sha256').update(content).digest('hex').slice(0,10);
}
const css = versioned('portfolio.css');
const js = versioned('portfolio.js');
const labScript = versioned('labs.js');
const site = 'https://clistenys.github.io/';
const email = 'eduardoclistenys@gmail.com';
const icons = JSON.parse(readFileSync(new URL('sphirit/assets/icons.json', root)));
Object.assign(icons, {
  mail: ['###########', '##.......##', '#.#.....#.#', '#..#...#..#', '#...###...#', '#.........#', '###########'],
  down: ['....#....','....#....','....#....','....#....','#...#...#','.#..#..#.','..#.#.#..','...###...','....#....'],
  right: ['.....#...','......#..','.......#.','#########','.......#.','......#..','.....#...'],
  mobile: ['#######','#.....#','#.....#','#.....#','#.....#','#.....#','#.....#','#.....#','#######','#..#..#','#######'],
  vr: ['.#########.', '###########', '#.........#', '#..#...#..#', '#.........#', '#...###...#', '.###...###.'],
  menu: ['#########','.........','.........','#########','.........','.........','#########']
});

function icon(name) {
  const rows = icons[name];
  const path = rows.flatMap((row,y) => [...row].map((c,x) => c === '#' ? `M${x} ${y}h1v1h-1z` : '')).join('');
  return `<svg class="glyph" viewBox="0 0 ${rows[0].length} ${rows.length}" aria-hidden="true"><path fill="currentColor" d="${path}"/></svg>`;
}

const social = `<a class="btn btn-ghost network" href="https://github.com/clistenys" aria-label="GitHub" title="GitHub">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.4 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 5.9 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/></svg></a>
  <a class="btn btn-ghost network" href="https://www.linkedin.com/in/clistenys-eduardo/" aria-label="LinkedIn" title="LinkedIn">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1 1h22v22H1zM4 9h3.5v11H4zm1.75-5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 9v11h3.5v-5.5c0-3.2 3.5-3.6 3.5 0V20h3.5v-6.7c0-5.2-5-5.4-7-2.9V9Z"/></svg></a>`;

const jobs = [
  ['Globaltec Educacional', '2024', 'Desenvolvedor Unity 3D', 'Unity 3D Developer', 'Laboratórios virtuais, simulação de física e multiplayer em rede local.', 'Virtual labs, physics simulation and local multiplayer.'],
  ['Miniverso', '2024', 'Líder técnico e fundador', 'Technical Lead & Founder', 'Experiências em VR, arquitetura modular e coordenação técnica.', 'VR experiences, modular architecture and technical leadership.'],
  ['Luby', '2023 – 2024', 'Desenvolvedor C# .NET', 'C# .NET Developer', 'Jogos em VR, componentes reutilizáveis e editor de texto em Unity Web.', 'VR games, reusable components and a Unity Web text editor.'],
  ['Burger King do Brasil', '2022 – 2023', 'Desenvolvedor C# .NET e XR', 'C# .NET and XR Developer', 'BKVerso, serviços de pedidos e integração com delivery.', 'BKVerso, ordering services and delivery integration.'],
  ['IBM', '2021 – 2022', 'Desenvolvedor de aplicações .NET', '.NET Application Developer', 'Microsserviços, integrações, testes e CI/CD.', 'Microservices, integrations, testing and CI/CD.'],
  ['Educ VR', '2019 – 2020', 'Desenvolvedor Unity C# júnior', 'Junior Unity C# Developer', 'Aplicativos em realidade virtual para Oculus Go e Quest.', 'Virtual reality apps for Oculus Go and Quest.'],
  ['Ops! Game Studio', '2019 – 2020', 'Desenvolvedor Unity C# júnior', 'Junior Unity C# Developer', 'Programação, balanceamento e análise de desempenho de Super Dev.', 'Gameplay programming, balancing and profiling for Super Dev.']
];

const imagePath = (p, shot = p.shots?.[0]) => p.cover || `assets/${p.slug}${shot ? '-' + shot : ''}.webp`;
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const total = projects.length;

for (const en of [false, true]) {
  const t = (pt,eng) => en ? eng : pt;
  const local = pair => pair[Number(en)];
  const file = t('index.html', 'en.html');
  const home = t('', 'en.html');
  const listing = t('Projetos', 'Projects');
  const contact = t('Contato', 'Contact');

  function page(body, project) {
    const theme = project?.slug || 'home';
    const [bg, primary, highlight] = themes[theme];
    const base = project ? '../' : './';
    const dir = project ? project.slug + '/' : '';
    const url = site + dir;
    const title = project ? `${project.title} · Clistenys Eduardo` : `Clistenys Eduardo · ${t('Desenvolvedor de jogos', 'Game Developer')} | Unity & C#`;
    const description = escape(project ? local(project.summary) : t('Portfólio de Clistenys Eduardo. Jogos, simulações e experiências em realidade virtual com Unity e C#.', 'Game development portfolio of Clistenys Eduardo. Games, simulations and virtual reality experiences in Unity and C#.'));
    const preview = site + (project ? imagePath(project) : t('assets/clistenys-pt.jpg','assets/clistenys-en.jpg'));
    const previewAlt = t('Clistenys Eduardo, desenvolvedor de jogos, e sua bancada em pixel art.', 'Clistenys Eduardo, game developer, and his pixel art desk.');
    const jump = project ? '../' + home : '';
    const html = `<!doctype html>
<html lang="${t('pt-BR','en')}" data-theme="${theme}" style="--fundo:${bg};--acento:${primary};--acento-claro:${highlight}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${bg}">
<link rel="canonical" href="${url + home}">
<link rel="alternate" hreflang="pt-BR" href="${url}">
<link rel="alternate" hreflang="en" href="${url}en.html">
<link rel="alternate" hreflang="x-default" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t('pt_BR','en_US')}">
<meta property="og:url" content="${url + home}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${preview}">${project ? '' : `
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${previewAlt}">
<meta name="twitter:image" content="${preview}">
<meta name="twitter:image:alt" content="${previewAlt}">`}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/controle.svg">
<link rel="preload" href="${base}sphirit/assets/fonts/Tiny5-Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="${base}sphirit/assets/fonts/space.css">
<link rel="stylesheet" href="${base}sphirit/style.css">
<link rel="stylesheet" href="${base}${css}">
<script defer src="${base}${js}"></script>${project?.secondVideo ? `\n<script defer src="../${labScript}"></script>` : ''}
</head>
<body id="top">
<div class="dots" aria-hidden="true"></div>
<a class="skip" href="${project ? '#projeto' : '#projetos'}">${t('Pular para o conteúdo','Skip to content')}</a>
<header class="mast">
  <div class="wrap mast-inner">
    <a class="signature" href="${project ? base+home : '#top'}">Clistenys<span aria-hidden="true">_</span></a>
    <nav id="nav" aria-label="${t('Menu principal','Main menu')}">
      <a href="${jump}#projetos">${listing}</a>
      <a href="${jump}#sobre">${t('Sobre','About')}</a>
      <a href="${jump}#experiencia">${t('Experiência','Experience')}</a>
    </nav>
    <a class="language btn btn-ghost" href="${t('./en.html','./')}" hreflang="${t('en','pt-BR')}" lang="${t('en','pt-BR')}" aria-label="${t('View in English','Ver em português')}">${t('EN','PT')}</a>
    <a class="btn btn-cta contact" href="#contato">${icon('mail')} ${contact}</a>
    <button hidden class="btn btn-ghost mobile-toggle" aria-controls="nav" aria-label="Menu" aria-expanded="false">${icon('menu')}</button>
  </div>
</header>
<main>${body}</main>
<footer class="wrap block" id="contato">
  <h2 class="title">${t('Vamos conversar?', 'Let’s talk')}</h2>
  <div class="foot-links">
    <a href="mailto:${email}">${icon('mail')} ${email}</a>
    <a href="https://www.linkedin.com/in/clistenys-eduardo/">LinkedIn ${icon('externo')}</a>
    <a href="https://github.com/clistenys">GitHub ${icon('externo')}</a>
    <a href="#top">${t('Voltar ao topo','Back to top')} ${icon('down')}</a>
  </div>
</footer>
</body>
</html>
`;
    if (dir) mkdirSync(new URL(dir, root), {recursive: true});
    writeFileSync(new URL(dir + file, root), html.replace(/^[ \t]+$/gm, ''));
  }

  function card(p, base = './') {
    return `<a class="tile project" href="${base + p.slug}/${home}" data-platform="${p.platform}" data-slug="${p.slug}">
      <div class="cover"><img loading="lazy" src="${base + imagePath(p)}" alt="">${p.art ? `<span>${t('Ilustração','Illustration')}</span>` : ''}</div>
      <div class="card-body">
        <p class="meta">${p.platform} <span>·</span> ${local(p.genre)}</p>
        <h3>${p.title} ${icon('right')}</h3>
        <p class="tile-sub">${local(p.summary)}</p>
      </div>
    </a>`;
  }
  const about = t('Sobre mim', 'About me');
  const history = t('Experiência', 'Experience');
  const filters = [[t('Todos','All'),'',''], ['PC','PC','monitor'], ['Mobile','Mobile','mobile'], ['VR','VR','vr']];
  page(`
  <section class="wrap welcome">
    <div class="identity">
      <p class="label"><span class="bar" aria-hidden="true"></span>${t('Desenvolvedor de jogos','Game developer')}</p>
      <h1 class="sphirit-title">Clistenys <span>Eduardo</span></h1>
      <p class="bio">${t('Programo jogos em Unity e C#, de desafios para celular a corridas multiplayer em realidade virtual.', 'I build games in Unity and C#, from mobile challenges to multiplayer racing in virtual reality.')}</p>
      <div class="actions"><a class="btn btn-cta" href="#projetos">${t('Ver projetos','View projects')} ${icon('down')}</a>${social}</div>
    </div>
    <div class="studio"><img src="./assets/estudio.webp" width="1536" height="1024" alt="" fetchpriority="high"></div>
  </section>
  <section class="wrap block" id="projetos">
    <div class="list-head">
      <h2 class="title">${listing} <span class="count" aria-live="polite">${total}</span></h2>
      <div hidden class="filters" role="group" aria-label="${t('Filtrar por plataforma','Filter by platform')}">
        ${filters.map(([label,value,pic]) => `<button class="btn btn-ghost" data-filter="${value}" aria-pressed="${!value}">${pic ? icon(pic) : ''}${label}</button>`).join('\n        ')}
      </div>
    </div>
    <div class="grid" id="catalog">${projects.map(p=>card(p)).join('\n    ')}</div>
    <button class="btn btn-ghost more" hidden aria-controls="catalog" aria-expanded="false">${t('Ver todos os projetos','View all projects')} ${icon('down')}</button>
  </section>
  <section class="wrap block" id="sobre">
    <header class="head"><h2 class="title">${about}</h2><span class="bar"></span></header>
    <div class="about">
      <div>
        <p>${t('Sou Clistenys Eduardo, de São Luís, Maranhão. Trabalho com software desde 2018 e com Unity e C# desde 2019. Participei da publicação de jogos na Google Play e na Steam. Hoje desenvolvo laboratórios virtuais na Globaltec Educacional e sou fundador e líder técnico da Miniverso.', 'I’m Clistenys Eduardo, based in São Luís, Brazil. I’ve worked in software since 2018 and with Unity and C# since 2019. I’ve helped ship games on Google Play and Steam. Today I develop virtual labs at Globaltec Educacional and lead the technical team at Miniverso, which I founded.')}</p>
        <p>${t('Também ajudei a organizar a Global Game Jam local em 2020 e a UNDB Game Jam em 2023. Em 2024, participei do Maranhão Games Direct e a Miniverso ficou entre as mil selecionadas do Prêmio Sebrae Startups.', 'I helped organize the local 2020 Global Game Jam and the 2023 UNDB Game Jam. In 2024 I participated in Maranhão Games Direct, and Miniverso made the top 1,000 in the Sebrae Startups awards.')}</p>
      </div>
      <dl class="facts">
        <dt>${t('Formação','Education')}</dt><dd>${t('Engenharia da Computação','Computer Engineering')} · UEMA · 2026</dd>
        <dt>${t('Idiomas','Languages')}</dt><dd>${t('Português nativo, inglês avançado e espanhol básico a intermediário.', 'Native Portuguese, advanced English and basic to intermediate Spanish.')}</dd>
        <dt>${t('Tecnologias','Technologies')}</dt><dd>Unity · C# · .NET · OpenXR · Netcode for GameObjects · Cinemachine · Firebase · Azure · AWS</dd>
      </dl>
    </div>
  </section>
  <section class="wrap block" id="experiencia">
    <header class="head"><h2 class="title">${history}</h2><span class="bar"></span></header>
    <div class="jobs">${jobs.map(([org,period,pt,eng,desc,english])=>`
      <article><p class="meta">${period.length===4 ? t('Desde ','Since ')+period : period}</p><h3>${org}</h3><div>${t(pt,eng)}<p class="tile-sub">${t(desc,english)}</p></div></article>`).join('')}
    </div>
  </section>
`);

  function media(p) {
    const drive = p.drive;
    const video = p.video || drive;
    const label = t('Assistir à demonstração','Watch demo');
    const screenshot = t('Captura de jogo', 'Gameplay screenshot');
    const play = (id, caption, img) => {
      const ext = drive ? `https://drive.google.com/file/d/${id}/view` : `https://youtu.be/${id}`;
      const player = drive ? `https://drive.google.com/file/d/${id}/preview` : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&amp;rel=0`;
      return `<figure class="screen">
        <div class="sel"><a class="cover play" href="${ext}" data-embed="${player}" aria-label="${caption} · ${p.title}">
          <img src="../${img}" alt=""><span class="play-glyph">${icon('play_p')}</span></a></div>
        <figcaption class="trailer-cap">${caption}<a href="${ext}">${drive ? 'Google Drive':'YouTube'} ${icon('externo')}</a></figcaption>
      </figure>`;
    };
    if (video) return play(video,p.secondVideo ? t('Experimentos de física','Physics experiments') : label,p.poster || imagePath(p));
    const caption = p.art ? t('Ilustração conceitual · não é uma captura do jogo', 'Concept illustration · not a gameplay screenshot') : p.captions ? local(p.captions[0]) : screenshot;
    return `<figure class="screen">
      <div class="sel"><div class="cover"><img src="../${imagePath(p)}" alt="${p.title}"></div></div>
      <figcaption>${caption}</figcaption>
      ${p.shots ? `<div class="shots">${p.shots.map((s,i)=>`<a href="../${imagePath(p,s)}" aria-current="${i===0}" aria-label="${p.captions ? local(p.captions[i]) : screenshot+' '+(i+1)}"><img src="../${imagePath(p,s)}" alt=""></a>`).join('')}</div>` : ''}
    </figure>`;
  }

  function photoAlbum(p) {
    const initial = local(p.captions[0]);
    return `<section class="wrap block album" id="galeria">
      <header class="head"><h2 class="title">${t('Galeria', 'Gallery')} <span class="count">${p.shots.length}</span></h2><span class="bar"></span></header>
      <figure class="screen">
        <div class="sel"><a class="cover full-shot" href="../${imagePath(p)}" title="${t('Abrir em tamanho original','Open full size')}">
          <img loading="lazy" src="../${imagePath(p)}" alt="${initial}">${icon('externo')}</a></div>
        <div class="shots">${p.shots.map((s,i)=>`<a href="../${imagePath(p,s)}" aria-current="${i===0}" aria-label="${local(p.captions[i])}"><img loading="lazy" src="../${imagePath(p,s)}" alt=""></a>`).join('')}</div>
        <figcaption aria-live="polite">1 / ${p.shots.length} · ${initial}</figcaption>
      </figure>
    </section>`;
  }

  for (const p of projects) {
    if (p.slug === 'sphirit') continue;
    const words = p.title.split(' ');
    const last = words.pop();
    const accent = words.length ? words.join(' ') + ' ' : last.slice(0,Math.ceil(last.length/2));
    const details = t('Por dentro do projeto','Inside the project');
    const groups = collections(p.slug, t);
    const related = projects.filter(q=>q.platform===p.platform && q!==p).slice(0,3);
    page(`
    <section class="wrap detail" id="projeto" data-slug="${p.slug}">
      <a class="return" href="../${home}#projetos">${icon('voltar')} ${listing}</a>
      <header class="head">
        <p class="label">${local(p.genre)} · ${p.platform}</p>
        <h1 class="sphirit-title">${accent}<span>${p.title.slice(accent.length)}</span></h1>
        <span class="bar"></span>
      </header>
      <div class="hero-grid">
        ${media(p)}
        <div class="hero-menu">
          <div class="tile project-summary">
            <p class="meta">${p.studio}${p.year ? ' · '+p.year : ''}</p>
            <h2>${local(p.summary)}</h2>
          </div>
          <p class="lede">${local(p.intro)}</p>
          <div class="actions">
            ${groups.map(group=>`<a class="btn btn-cta" href="#${group.id}">${groups.length > 1 ? group.title : t('Explorar','Explore')} ${icon('down')}</a>`).join('')}
            ${p.shots && p.video ? `<a class="btn btn-ghost" href="#galeria">${t('Galeria','Gallery')} ${icon('down')}</a>` : ''}
            ${p.link ? `<a class="btn btn-ghost" href="${p.link[2]}">${local(p.link)} ${icon('externo')}</a>` : ''}
          </div>
        </div>
      </div>
    </section>
    ${groups.map(group=>gallery(group,t)).join('\n    ')}
    ${p.shots && p.video ? photoAlbum(p) : ''}
    ${p.topics ? `<section class="wrap block" id="detalhes">
      <header class="head"><h2 class="title">${details}</h2><span class="bar"></span></header>
      <div class="topics">${p.topics.map(([pic,pt,eng,body,english])=>`
        <article class="tile">${icon(pic)}<h3>${t(pt,eng)}</h3><p class="tile-sub">${t(body,english)}</p></article>`).join('')}
      </div>
    </section>` : ''}
    ${p.secondVideo ? `<section class="wrap block extra">
      <header class="head"><h2 class="title">${t('Experimentos de matemática','Math experiments')}</h2><span class="bar"></span></header>
      ${media({...p,video:p.secondVideo,secondVideo:null,cover:'assets/matematica.webp'})}
    </section>` : ''}
    <section class="wrap block">
      <header class="head"><h2 class="title">${t('Mais projetos','More projects')}</h2><span class="bar"></span></header>
      <div class="grid">${related.map(q=>card(q,'../')).join('\n        ')}</div>
      <a class="return" href="../${home}#projetos">${icon('voltar')} ${t('Todos os projetos','All projects')}</a>
    </section>
`, p);
  }
}
