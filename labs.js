// Small illustrative models for the portfolio, independent of the VR player.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = (pt, eng) => en ? eng : pt;
  const format = n => n.toLocaleString(en?'en-US':'pt-BR', {maximumFractionDigits:2});
  const path = (d, cls='') => `<path d="${d}" class="${cls}"/>`;
  const dot = (x,y,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
  const rect = (x,y,w,h,cls='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}"/>`;
  const draw = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const axes = path('M10 77H310M160 5V149','guide');
  const degrees = Math.PI/180;
  const models = [
    angle => {
      // Ideal projectile at 20 m/s, with a common horizontal and vertical scale.
      const range = 400*Math.sin(2*angle*degrees)/9.81;
      const height = 200*Math.sin(angle*degrees)**2/9.81;
      const end = 20 + range*6.3;
      const arc = path(`M20 139 Q${(end+20)/2} ${139-height*12.6} ${end} 139`);
      return [path('M8 139H312','guide') + arc + dot(20,139)+dot(end,139),angle+'°',
        t('Alcance','Range')+' · '+format(range)+' m'];
    },
    angle => {
      const slope = angle*degrees;
      const length = 150;
      const x=218-length*Math.cos(slope), y=140-length*Math.sin(slope);
      const ramp = path(`M218 140H${x}V${y}Z`,'shade');
      const block = `<g transform="translate(218 140) rotate(${angle})">${rect(-110,-30,40,30,'solid')}</g>`;
      return [ramp+block,angle+'°',t('Peso ao longo da rampa','Weight along slope')+' · '+format(100*Math.sin(slope))+'%'];
    },
    radius => {
      const r = 12*radius;
      const orbit = `<circle cx="160" cy="77" r="${r}" class="guide"/>`;
      return [orbit+dot(160,77,6)+dot(160+r,77,4),radius+' × R',t('Período relativo','Relative period')+' · '+format(radius**1.5)+' × T'];
    },
    resistance => {
      const circuit=path('M65 90V35H115L124 23L142 47L160 23L178 47L196 23L205 35H255V122H65V104M42 90H88M53 104H77');
      return [circuit+dot(255,77,4+12/Math.sqrt(resistance)),resistance+' Ω',
        t('Corrente','Current')+' · '+format(12/resistance)+' A'];
    },
    volume => {
      const h=volume*15;
      const gas=rect(71,138-h,178,h,'shade')+draw(20,i=>dot(88+(i%5)*36,138-(Math.floor(i/5)+0.5)*h/4,1.7));
      return [gas+path('M70 8V139H250V8')+rect(70,131-h,180,7,'solid'),volume+' L',
        t('Pressão','Pressure')+' · '+format(8/volume)+' atm'];
    },
    frequency => {
      const wave=draw(289,i=>`${i?'L':'M'}${i+16} ${77-51*Math.sin(i/288*2*Math.PI*frequency)}`);
      return [path('M16 77H304','guide')+path(wave),frequency+' Hz',
        t('Comprimento de onda','Wavelength')+' · '+format(12/frequency)+' m'];
    },
    edge => {
      const w=edge*16, d=w*.35;
      const cube=rect(0,0,w,w,'shade')+path(`M0 0l${d} -${d}h${w}v${w}l-${d} ${d}M${w} 0l${d} -${d}`);
      return [`<g transform="translate(${160-(w+d)/2} ${77-(w-d)/2})">${cube}</g>`,edge+' cm','Volume · '+edge**3+' cm³'];
    },
    a => {
      const curve=path(`M40 ${77-360*a}Q160 ${77+360*a} 280 ${77-360*a}`);
      return [axes+curve, String(a),a===0?'y = 0':`y = ${a}x²`];
    },
    limit => {
      const faces=draw(6,i=>rect(13+i*50,55,43,43,i<limit?'shade':'guide')+
        `<text x="${34+i*50}" y="85">${i+1}</text>`);
      return [faces,String(limit),`${limit}/6 · ${format(100*limit/6)}%`];
    },
    x => [axes+path(`M160 37H${160+20*x}V77`,'guide')+dot(160+x*20,37,7),String(x),`P = (${x}, 2)`],
    height => {
      const guide=rect(80,136-20*height,160,height*20,'guide');
      return [guide+path(`M80 136H240L80 ${136-height*20}Z`,'shade'),height+' cm',t('Área','Area')+' · '+height*4+' cm²'];
    },
    slices => {
      const pie=draw(8,i=>`<path transform="rotate(${45*i} 160 77)" d="M160 77V13A64 64 0 0 1 205.255 31.745Z" class="${i<slices?'solid':'guide'}"/>`);
      return [pie, String(slices),`${slices}/8 · ${format(slices*12.5)}%`];
    }
  ];
  for (const demo of document.querySelectorAll('.experiment')) {
    const slider=demo.querySelector('input');
    const model=models[Number(demo.dataset.lab)];
    function update() {
      const [image,value,result]=model(slider.valueAsNumber);
      demo.querySelector('svg').innerHTML=image;
      demo.querySelector('label span').textContent=value;
      slider.setAttribute('aria-valuetext',value);
      demo.querySelector('output').value=result;
    }
    slider.addEventListener('input',update);
    update();
    demo.hidden=false;
  }
})();
