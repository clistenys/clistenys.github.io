const num = i => String(i).padStart(2, '0');

function sprite(sheet, i) {
  const compact = ['miniverso','garage'].includes(sheet);
  const cols = compact ? 3 : sheet === 'labs' ? 4 : 5;
  const rows = compact ? 2 : sheet === 'waste' ? 4 : 3;
  const x = 100 * (i % cols) / (cols - 1);
  const y = 100 * Math.floor(i / cols) / (rows - 1);
  return `<span class="sprite" aria-hidden="true" style="background-image:url('../assets/icons-${sheet}.webp');background-size:${cols*100}% ${rows*100}%;background-position:${x}% ${y}%"></span>`;
}

export function gallery({id, sheet, title, items, hint}, t) {
  function panel(item, i) {
    const {name, subtitle, body, control, bin, matches} = item;
    let visual = sheet ? sprite(sheet, item.sprite) : '<img src="../assets/ayara-guia.webp" alt="Ayara" loading="lazy" width="534" height="950">';
    let extra = '';
    if (item.photo) {
      visual = `<a class="inspection-shot" href="#galeria" data-photo="${item.photo-1}">
        <img loading="lazy" src="../assets/checklist-veicular-vr-${item.photo}.webp" alt="${name}" width="1920" height="1080">
        <span>${t('Ver na galeria','View in gallery')} ↓</span>
      </a>`;
    }
    if (control) {
      const {label,min,max,value}=control;
      visual = `<div class="experiment" data-lab="${item.sprite}" hidden>
        <svg viewBox="0 0 320 154" aria-hidden="true"></svg>
        <label for="range-${item.sprite}">${label} <span></span></label>
        <input type="range" id="range-${item.sprite}" min="${min}" max="${max}" value="${value}">
        <output for="range-${item.sprite}"></output>
      </div>${visual}`;
    }
    if (matches) extra = `<div class="matches">${matches.map(obj=>`<a href="#residuos" data-choice="${obj.sprite-5}">${sprite(sheet,obj.sprite)}${obj.name}</a>`).join('')}</div>`;
    if (bin !== undefined) {
      visual = `<div class="pair">${visual}<span aria-hidden="true">→</span>${sprite(sheet,bin)}</div>`;
      extra = `<a class="back-bin" href="#lixeiras" data-choice="${bin}">${t('Ver outros objetos desta lixeira','See other items in this bin')} ↑</a>`;
    }
    if (id === 'parque') extra = `<a class="back-bin" href="https://www.ayarahealthtech.com/">${t('Site oficial da Ayara','Official Ayara website')} ↗</a>`;
    return `<article class="entry" id="${id}-${i}"${item.tint ? ` style="--accent:${item.tint}"` : ''}>
        <div class="stage">${visual}</div>
        <div class="entry-info">
          <p class="meta">${num(i+1)} / ${num(items.length)} · ${subtitle || title}</p>
          <h3>${item.title || name}</h3>
          ${body ? `<p>${body}</p>` : ''}
          ${extra}
        </div>
      </article>`;
  }
  return `<section class="wrap block collection" id="${id}">
      <header class="head">
        <h2 class="title" id="t-${id}">${title} <span class="count">${items.length}</span></h2>
        <span class="bar"></span>
        ${hint ? `<p class="lede">${hint}</p>` : ''}
      </header>
      <div class="choices" hidden role="tablist" aria-labelledby="t-${id}" style="--cols:${items.length===14?7:Math.min(items.length,6)}">
        ${items.map(({name,sprite:n,tint},i)=>`<button type="button" role="tab" id="tab-${id}-${i}" aria-controls="${id}-${i}"${tint?` style="--accent:${tint}"`:''}>
          ${sheet?sprite(sheet,n):`<span class="area-num">${num(i+1)}</span>`}<span class="choice-name">${name}</span>
        </button>`).join('\n        ')}
      </div>
      <div class="entries">${items.map(panel).join('\n      ')}</div>
      ${id==='residuos'?`<aside class="eco">${sprite('waste',19)}
        <div><h3>Eco Box</h3><p>${t('Um acerto vale 100 pontos e um erro tira 50. A Eco Box dobra os pontos dos acertos por 15 segundos. Outra caixa renova o tempo do bônus.', 'A correct throw earns 100 points and a miss costs 50. The Eco Box doubles points on correct throws for 15 seconds. Another box refreshes the bonus timer.')}</p></div>
      </aside>`:''}
    </section>`;
}
