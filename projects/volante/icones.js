const ic={defrost:'<path d="M4 17c5-3 19-3 24 0l-3-11c-5-2-13-2-18 0z"/><path d="M11 29c-2-2 2-3 0-6M16 29c-2-2 2-3 0-6M21 29c-2-2 2-3 0-6"/>',
dist:'<path d="M4 26l4-20M28 26l-4-20"/><path d="M10 24h12M11.500 17h9M13 11h6"/>',
speed:'<path d="M6 25a12 12 0 1 1 20 0"/><path d="M16 18l6-7"/><circle cx="16" cy="18" r="1.500"/>',
rain:'<path d="M9 19a6 6 0 0 1 1-12 8 8 0 0 1 14 3 5 5 0 0 1-1 9z"/><path d="M10 24l-2 5M17 24l-2 5M24 24l-2 5"/>',
temp:'<path d="M13 18V7a3 3 0 0 1 6 0v11a6 6 0 1 1-6 0z"/><path d="M16 12v10"/>',
msg:'<path d="M4 6h24v16H15l-6 6v-6H4z"/>',
table:'<path d="M9 4v10a3 3 0 0 0 3 3v11M6 4v7M12 4v7M23 28V4c-4 2-5 8-4 14h4"/>',
bolt:'<path d="M18 3L7 18h8l-2 11 12-16h-8z"/>',
check:'<path d="M6 17l7 7L27 8"/>',
x:'<path d="M8 8l16 16M24 8L8 24"/>',
up:'<path d="M6 21l10-10 10 10"/>',
down:'<path d="M6 11l10 10 10-10"/>',
home:'<path d="M5 15L16 5l11 10M8 13v14h16V13"/>',
nav:'<path d="M16 4l9 23-9-6-9 6z"/>',
music:'<path d="M12 24V7l14-3v17"/><circle cx="8" cy="24" r="4"/><circle cx="22" cy="21" r="4"/>',
phone:'<path d="M8 4l5 1 1 6-3 2c1 4 4 7 8 8l2-3 6 1 1 5c-1 3-4 4-7 3C12 25 6 17 5 9c0-3 1-4 3-5z"/>',
car:'<path d="M4 20l3-9c1-2 2-3 4-3h10c2 0 3 1 4 3l3 9v6h-4v-3H8v3H4z"/><path d="M8 15h16"/>',
mic:'<rect x="12" y="4" width="8" height="15" rx="4"/><path d="M7 15a9 9 0 0 0 18 0M16 24v5"/>',
prev:'<path d="M25 7v18L12 16zM8 7v18"/>',
next:'<path d="M7 7v18l13-9zM24 7v18"/>',
play:'<path d="M10 6v20l16-10z"/>',
pause:'<path d="M11 7v18M21 7v18"/>',
plus:'<path d="M16 7v18M7 16h18"/>',
minus:'<path d="M7 16h18"/>',
lights:'<path d="M14 7c9 0 12 4 12 9s-3 9-12 9c-3-5-3-13 0-18zM9 10H3M8 16H2M9 22H3"/>',
vol:'<path d="M5 12v8h5l7 6V6l-7 6z"/><path d="M21 12a6 6 0 0 1 0 8M24.500 8.500a11 11 0 0 1 0 15"/>',
mudo:'<path d="M5 12v8h5l7 6V6l-7 6z"/><path d="M21 13l6 6M27 13l-6 6"/>',
batt:'<path d="M4 10h21v12H4zM25 14h3v4h-3"/><path d="M8 14v4M12 14v4M16 14v4"/>'};
// versão em imagem, para superfícies em perspetiva
const png={};
export const prepara=()=>Promise.all(Object.keys(ic).map(async n=>{const g=new Image();g.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="192" height="192" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ic[n]}</svg>`);await g.decode();const c=document.createElement('canvas');c.width=c.height=192;c.getContext('2d').drawImage(g,0,0,192,192);png[n]=c.toDataURL();}));
export const imagem=(n,s,o=1)=>`<img alt="" src="${png[n]||''}" width="${s}" height="${s}" style="flex:none;opacity:${o}">`;
export const icone=(n,s=32)=>`<svg class="ic" aria-hidden="true" viewBox="0 0 32 32" width="${s}" height="${s}">${ic[n]}</svg>`;
