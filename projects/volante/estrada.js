// Estrada em tempo real, vista pelo para-brisas. Usa a mesma câmara das imagens do interior.
const FS = `#version 300 es
precision highp float;out vec4 O;
uniform vec2 R;uniform vec4 V;uniform vec3 W;uniform float Z,T,LEAD,RAIN,FOG,ACT;
#define sat(x) clamp(x,0.,1.)
const vec3 CP=vec3(-.16,1.22,-1.30),CT=vec3(-.16,.921,.17);
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
float b2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec3 lin(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}
vec3 LO,MI,HI,CL;
vec3 base(float y){y=max(y,0.);return mix(mix(LO,MI,smoothstep(0.,.11,y)),HI,smoothstep(.07,.36,y));}
vec3 sun(vec3 c,vec3 rd){float g=length(vec2(rd.x-.36,(rd.y-.02)*1.5));return c+dot(W,vec3(.25,1.1,.55))*(1.-RAIN*.9)*exp(-9.*g)*lin(1.,.78,.52)+dot(W,vec3(.3,1.2,.3))*(1.-RAIN)*exp(-38.*g)*vec3(1.,.8,.5);}
vec3 sky(vec3 rd){float y=max(rd.y,0.);vec3 c=base(y);vec2 u=vec2(rd.x*2.2+dot(W,vec3(5.1,8.8,12.5))+T*.004,y*9.5);float f=fb(u+fb(u*1.7)*.6);
 float a=mix(.46,.34,W.x)-RAIN*.25;c=mix(c,CL,smoothstep(a,a+.28,f)*mix(.6,.9,W.x)*smoothstep(0.,.05,y));return sun(c,rd);}
vec3 bg(vec3 ro,vec3 rd){
 vec3 c=sky(rd),hz=sun(base(.015),normalize(vec3(rd.x,.015,rd.z)));float ax=rd.x/rd.z,el=rd.y/rd.z;vec3 dk=base(.45)*.30;
 if(el<.14)for(int i=0;i<4;i++){float k=float(i);float h=.052-.013*k+(.042-.009*k)*(fb(vec2(ax*(2.2+k*1.5)+k*5.3+dot(W,vec3(3.,6.,9.))+Z*.00002*(k+1.),k))-.5)*1.7;if(i==3)h+=.0035*ns(vec2(ax*240.+Z*.02,1.))+.002*ns(vec2(ax*610.+Z*.05,4.));
  vec3 hc=mix(hz,dk,.34+.19*k);hc=mix(hc,hz,max(.38*(1.-smoothstep(0.,h,el))*(1.-.15*k),.80*(1.-smoothstep(-.002,.010,el))));hc=mix(hc,hz,RAIN*(.85-.12*k));c=mix(c,hc,smoothstep(.0012,-.0012,el-h));}
 float gy=-.22,fd=.0036+RAIN*.010;
 if(rd.y<0.){float t=(gy-ro.y)/rd.y;vec3 p=ro+rd*t;float z=p.z,x=p.x-.00018*z*z,aa=.012+.0014*t,w=z+Z,far=smoothstep(140.,25.,t);
  vec3 g=mix(lin(.20,.22,.17),lin(.31,.29,.21),fb(vec2(p.x*.25,w*.12)))*(.95+.5*(fb(vec2(p.x,w*.5)*3.)-.5)*far);
  vec3 as=lin(.27,.275,.30)*(.97+.3*(fb(vec2(x*3.,w*.12))-.5)*far)*(.99+.12*(ns(vec2(p.x*24.,w*6.))-.5)*far)*(1.-.35*RAIN);
  as=mix(as,base(-rd.y+.02),(mix(.20,.60,W.x)+.3*RAIN)*pow(1.+rd.y,8.));
  g=mix(g,as,smoothstep(aa,-aa,abs(x+2.4)-6.9));
  float l=smoothstep(aa,-aa,abs(x-1.85)-.07)+smoothstep(aa,-aa,abs(x+5.6)-.07)+smoothstep(aa,-aa,abs(x+1.85)-.07)*smoothstep(0.,.04,.40-fract(w/12.))*1.;
  g=mix(g,lin(.80,.80,.82),sat(l)*.75);c=mix(g,hz,1.-exp(-t*fd));}
 for(int s=0;s<2;s++){float X=s==0?4.9:-9.6;float t=(X-ro.x)/rd.x;vec3 p=ro+rd*t;if(t>0.&&t<330.&&p.z>4.){float yy=p.y-.40;float b=smoothstep(.155,.135,abs(yy));vec3 rl=lin(.46,.47,.50)*(.45+.75*smoothstep(-.12,.12,sin(yy*23.)))+.08*hz;float po=step(fract((p.z+Z)/4.),.03)*step(p.y,.4)*step(gy,p.y);c=mix(c,mix(rl*.75,hz,1.-exp(-t*(.0055+RAIN*.01))),max(b,po*.7*smoothstep(90.,30.,t))*smoothstep(330.,200.,t));}}
 for(int i=0;i<5;i++){float z=mod(80.+float(i)*97.-Z*2.05,470.)+22.;for(int k=0;k<2;k++){vec3 dl=normalize(vec3(-14.-float(i&1)*3.6+.00018*z*z+float(k)*1.4,.45,z)-ro);float a=length(cross(dl,rd));c+=vec3(1.,.93,.8)*smoothstep(490.,380.,z)*(1.6*smoothstep(.0014,.0005,a)+.10*exp(-a*420.));}}
 {float z=LEAD;float t=(z-ro.z)/rd.z;vec3 p=ro+rd*t;vec2 q=p.xy-vec2(.05+.00018*z*z,gy+.76);float e=.014+.0004*z;
  float sh=smoothstep(1.2,.0,length((q+vec2(0,.72))*vec2(.9,7.)));c*=1.-.65*sh;
  float b=b2(q+vec2(0,.20),vec2(.93,.40),.13),cab=b2(vec2(abs(q.x)+(q.y-.2)*.42,q.y-.42),vec2(.72,.33),.12),wh=b2(vec2(abs(q.x)-.68,q.y+.62),vec2(.13,.16),.03);
  vec3 o=c,bc=lin(.20,.215,.25)*(.6+.6*smoothstep(-.6,.3,q.y))+hz*.10*smoothstep(.0,.2,q.y);
  c=mix(c,vec3(.008),smoothstep(e,-e,wh));c=mix(c,bc,smoothstep(e,-e,min(b,cab)));c=mix(c,mix(vec3(.02),hz,.35),smoothstep(e,-e,b2(vec2(abs(q.x)+(q.y-.4)*.42,q.y-.44),vec2(.56,.21),.08)));
  c=mix(c,lin(.75,.75,.75),smoothstep(e,-e,b2(q+vec2(0,.16),vec2(.24,.055),.01)));c=mix(c,hz,RAIN*.35*step(min(min(b,cab),wh),0.));
  vec2 l=vec2(abs(q.x)-.66,q.y-.02);float L=min(b2(l,vec2(.20,.028),.02),b2(l-vec2(.16,-.04),vec2(.04,.06),.02));c+=vec3(1.5,.035,.025)*(smoothstep(e,-e,L)+(.04+.10*RAIN)*exp(-12.*max(L,0.)));
  float sp=RAIN*.5*exp(-3.*abs(q.x))*smoothstep(-.8,-.5,q.y)*smoothstep(.5,-.5,q.y)*fb(vec2(q.x*3.,q.y*3.-T*4.));c=mix(c,hz,sp);}
 // projeção no vidro: distância ao carro da frente
 if(rd.y<0.){float t=(gy-ro.y)/rd.y;vec3 p=ro+rd*t;float z=p.z,x=p.x-.00018*z*z,aa=.01+.0011*t,E=LEAD-6.;if(z>17.&&z<E){float P=mix(9.,6.,W.x),C=mod(z+abs(x)*2.4,P),q=P*.30;float h=smoothstep(aa,-aa,abs(x)-1.1)*smoothstep(q,q-.2,C)*smoothstep(0.,.2,C)*smoothstep(17.,21.,z)*smoothstep(E,E-6.,z);c+=h*mix(vec3(.62,.78,1.05),vec3(.08,.40,1.5),max(W.x,ACT));}}
 return c;}
// escovas: há quanto tempo a borracha passou neste ponto do vidro
float wiped(vec2 s,vec2 o,float per,out float arm){vec2 d=s-o;float a=atan(d.x,d.y),l=length(d);float ph=T*6.2831/per,A=.62;float now=A*sin(ph)-.10;arm=smoothstep(.011,.004,abs(sin(a-now))*l)*step(l,1.42)*step(.2,l)*step(0.,cos(a-now));
 float r=(a+.10)/A;if(abs(r)>1.||l>1.42||l<.2)return 9.;float k=asin(r),t1=mod(ph-k,6.2831),t2=mod(ph-(3.14159-k),6.2831);return min(t1,t2)/6.2831*per;}
void main(){
 vec2 st=V.xy+vec2(gl_FragCoord.x/R.x,1.-gl_FragCoord.y/R.y)*V.zw;vec2 sc=vec2((2.*st.x-2400.)/1500.,1.-2.*st.y/1500.);
 LO=W.x*lin(.80,.74,.73)+W.y*lin(1.,.76,.58)+W.z*lin(.93,.60,.47);MI=W.x*lin(.47,.52,.60)+W.y*lin(.76,.68,.74)+W.z*lin(.50,.45,.56);HI=W.x*lin(.24,.29,.38)+W.y*lin(.36,.47,.66)+W.z*lin(.16,.22,.36);
 LO=mix(LO,lin(.56,.60,.65),RAIN);MI=mix(MI,lin(.44,.49,.55),RAIN);HI=mix(HI,lin(.27,.31,.37),RAIN);CL=W.x*HI*.62+W.y*lin(.52,.50,.56)+W.z*lin(.30,.27,.38);
 vec3 f=normalize(CT-CP),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);float tf=.315299;
 vec2 o=vec2(0);float e=0.,hi=0.,dn=W.x*.35+RAIN*.65,ar=0.,a2=0.,tw=9.;
 if(RAIN>.02){tw=min(wiped(sc,vec2(-.95,-.12),1.5,ar),wiped(sc,vec2(.42,-.12),1.5,a2));ar=max(ar,a2)*RAIN;}
 if(dn>.01)for(int L=0;L<3;L++){float k=float(L),cy=floor(T/1.5*(RAIN>.02?1.:0.));vec2 U=sc*(15.+k*15.)+k*3.7;vec2 i=floor(U),q0=fract(U)-.5;float s=h1(i+k*17.+cy*3.1),th=mix(.97,mix(.79,.45,RAIN),dn);if(s>th){float born=RAIN>.02?h1(i+cy+2.)*1.3:0.;if(tw>born*step(tw,8.)){vec2 q=q0-vec2(h1(i+3.)-.5,h1(i+9.)-.5)*.5;q.y*=.82;q+=.05*(vec2(ns(U*5.),ns(U*5.+9.))-.5);float R0=.07+.17*h1(i+5.),d=length(q)/R0;if(d<1.){o+=q/R0*(.09*d*d+.03);e=max(e,smoothstep(.7,1.,d)*.30);hi+=.10*smoothstep(.3,.0,length(q/R0-vec2(-.3,.4)));}}}}
 vec3 rd=normalize(f+tf*(sc.x*r+sc.y*u)+-2.2*(o.x*r+o.y*u));
 vec3 c=bg(CP,rd)*(1.-e)+hi*.3;
 // riscos de chuva no ar
 if(RAIN>.02)for(int L=0;L<2;L++){float k=float(L);vec2 q=vec2(sc.x*(95.+k*70.)+sc.y*9.,sc.y*(1.3+k*.6)+T*(6.+k*2.));q.y+=h1(vec2(floor(q.x),k))*9.;float s=h1(floor(q)+k*7.);vec2 g=abs(fract(q)-.5);c+=RAIN*.055*step(.72,s)*smoothstep(.45,.05,g.x)*smoothstep(.5,.1,g.y);}
 // vidro embaciado: entra pelos lados e por baixo
 {float m=smoothstep(.15,1.05,FOG*(1.15+.55*abs(sc.x+.15)-.75*(sc.y-.36)+.35*(fb(sc*2.4)-.5)));vec3 fg=mix(LO,MI,.55)*.92+.03*ns(sc*380.)*LO;c=mix(c,fg+c*.10,m*.94);}
 c=mix(c,vec3(.006),ar*.96);
 c*=1.12;c=sat((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14));O=vec4(pow(c,vec3(1./2.2)),1.);}`;
const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

export function estrada(canvas) {
  const g = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!g) return null;
  const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); return o; };
  const P = g.createProgram();
  g.attachShader(P, sh(g.VERTEX_SHADER, VS)); g.attachShader(P, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(P);
  if (!g.getProgramParameter(P, g.LINK_STATUS)) return null;
  g.useProgram(P);
  const u = Object.fromEntries(['R', 'V', 'W', 'Z', 'T', 'LEAD', 'RAIN', 'FOG', 'ACT'].map(n => [n, g.getUniformLocation(P, n)]));
  let q = 1, last = 0, slow = 0, n = 0;
  // vista = retângulo da cena (2400×1500) que está visível; w,h = tamanho em px no ecrã
  return function desenha(v, w, h, s) {
    const H = Math.max(1, Math.min(h, (640 - v.y) / v.h * h));                 // só a parte do vidro
    const k = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(900000 / (w * H))) * q;
    const W = Math.round(w * k), HH = Math.round(H * k);
    if (canvas.width !== W || canvas.height !== HH) { canvas.width = W; canvas.height = HH; canvas.style.height = H + 'px'; }
    g.viewport(0, 0, W, HH);
    g.uniform2f(u.R, W, HH); g.uniform4f(u.V, v.x, v.y, v.w, v.h * H / h); g.uniform3f(u.W, ...s.w);
    g.uniform1f(u.Z, s.z % 6000); g.uniform1f(u.T, s.t % 900); g.uniform1f(u.LEAD, s.lead); g.uniform1f(u.RAIN, s.rain); g.uniform1f(u.FOG, s.fog); g.uniform1f(u.ACT, s.act);
    g.drawArrays(g.TRIANGLES, 0, 3);
    // se o aparelho não acompanhar, baixa a resolução da estrada
    const now = performance.now(); if (last && ++n > 20) { slow = slow * .95 + (now - last) * .05; if (slow > 26 && q > .5) { q *= .85; slow = 16; n = 0; } } last = now;
  };
}
