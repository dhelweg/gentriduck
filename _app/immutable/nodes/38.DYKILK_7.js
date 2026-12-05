import{s as yn,d as t,i as a,a as ua,b as x,c as u,h as bn,e as _,f as gt,k as L,l as f,m as k,n as dn,o as _n,p as kn,q as $n,r as xn,u as ie,j as F,t as K,g as Cn}from"../chunks/scheduler.wXRIqz25.js";import{S as Ln,i as Tn,d as q,t as T,a as C,c as ft,m as z,b as P,e as B,g as pt}from"../chunks/index.uz5rP6Z2.js";import{F as An}from"../chunks/FooterNav.REYSnvqk.js";import{H as Rn}from"../chunks/Hero.C0o6T8tj.js";import{D as On,C as bt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{w as qn}from"../chunks/entry.D70xqLjQ.js";import{A as Le}from"../chunks/Alert.B8qUuXfp.js";import{e as zn,s as Pn,Q as ha,p as Bn,a as mn,r as cn,C as Dn}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as rt}from"../chunks/setTrackProxy.Cyfckp0w.js";import{D as fa,a as W}from"../chunks/Dropdown.Cne6NDcT.js";import{p as Hn}from"../chunks/stores.B9edxtqY.js";import{Q as pa}from"../chunks/QueryViewer.JI7xtbep.js";import{B as Mn}from"../chunks/BarChart.m9qzGDhR.js";import{p as In}from"../chunks/profile.BW8tN6E9.js";function Sn($){let n,c=U.title+"",o;return{c(){n=k("h1"),o=K(c),this.h()},l(r){n=_(r,"H1",{class:!0});var h=Cn(n);o=F(h,c),h.forEach(t),this.h()},h(){x(n,"class","title")},m(r,h){a(r,n,h),ua(n,o)},p:ie,d(r){r&&t(n)}}}function Nn($){return{c(){this.h()},l(n){this.h()},h(){document.title="Evidence"},m:ie,p:ie,d:ie}}function En($){let n,c,o,r,h;return document.title=n=U.title,{c(){c=f(),o=k("meta"),r=f(),h=k("meta"),this.h()},l(p){c=u(p),o=_(p,"META",{property:!0,content:!0}),r=u(p),h=_(p,"META",{name:!0,content:!0}),this.h()},h(){var p,l;x(o,"property","og:title"),x(o,"content",((p=U.og)==null?void 0:p.title)??U.title),x(h,"name","twitter:title"),x(h,"content",((l=U.og)==null?void 0:l.title)??U.title)},m(p,l){a(p,c,l),a(p,o,l),a(p,r,l),a(p,h,l)},p(p,l){l&0&&n!==(n=U.title)&&(document.title=n)},d(p){p&&(t(c),t(o),t(r),t(h))}}}function Qn($){var h,p;let n,c,o=(U.description||((h=U.og)==null?void 0:h.description))&&jn(),r=((p=U.og)==null?void 0:p.image)&&Gn();return{c(){o&&o.c(),n=f(),r&&r.c(),c=gt()},l(l){o&&o.l(l),n=u(l),r&&r.l(l),c=gt()},m(l,A){o&&o.m(l,A),a(l,n,A),r&&r.m(l,A),a(l,c,A)},p(l,A){var R,w;(U.description||(R=U.og)!=null&&R.description)&&o.p(l,A),(w=U.og)!=null&&w.image&&r.p(l,A)},d(l){l&&(t(n),t(c)),o&&o.d(l),r&&r.d(l)}}}function jn($){let n,c,o,r,h;return{c(){n=k("meta"),c=f(),o=k("meta"),r=f(),h=k("meta"),this.h()},l(p){n=_(p,"META",{name:!0,content:!0}),c=u(p),o=_(p,"META",{property:!0,content:!0}),r=u(p),h=_(p,"META",{name:!0,content:!0}),this.h()},h(){var p,l,A;x(n,"name","description"),x(n,"content",U.description??((p=U.og)==null?void 0:p.description)),x(o,"property","og:description"),x(o,"content",((l=U.og)==null?void 0:l.description)??U.description),x(h,"name","twitter:description"),x(h,"content",((A=U.og)==null?void 0:A.description)??U.description)},m(p,l){a(p,n,l),a(p,c,l),a(p,o,l),a(p,r,l),a(p,h,l)},p:ie,d(p){p&&(t(n),t(c),t(o),t(r),t(h))}}}function Gn($){let n,c,o;return{c(){n=k("meta"),c=f(),o=k("meta"),this.h()},l(r){n=_(r,"META",{property:!0,content:!0}),c=u(r),o=_(r,"META",{name:!0,content:!0}),this.h()},h(){var r,h;x(n,"property","og:image"),x(n,"content",mn((r=U.og)==null?void 0:r.image)),x(o,"name","twitter:image"),x(o,"content",mn((h=U.og)==null?void 0:h.image))},m(r,h){a(r,n,h),a(r,c,h),a(r,o,h)},p:ie,d(r){r&&(t(n),t(c),t(o))}}}function Fn($){let n,c="Pass 2 of 2 — live data is wired; §4/§5 now live on each area's own page (#298, I21-d).",o,r,h="mart_poi_oa_methods",p,l,A=`district, Bezirksregion, and
  Prognoseraum`,R,w,y="Ortsteil",O,m,N="still not",S,H,j="POI & Offering Advantage map",G,b,Z="per-cell",E,v,D="ADR-0025",V;return{c(){n=k("b"),n.textContent=c,o=K(`
  The §2 nine-methods table below still queries `),r=k("code"),r.textContent=h,p=K(` live, for one Kiez
  at a time. The OA-across-area-scales figure (formerly §4's live map) and the within-group
  dominance table (formerly §5's live table) have moved to headline/context-only grain on each
  area's own canonical page — `),l=k("a"),l.textContent=A,R=K(` (reachable via a district page, then one of its Prognoseräume), and (dominance
  only — see §4's own note below) `),w=k("a"),w.textContent=y,O=K(` — so the
  figure lives where it's about one specific place, not duplicated here. §4/§5 below keep the
  explainer prose and a link to "see this on your area's page." What's `),m=k("b"),m.textContent=N,S=K(` live
  anywhere: a PLR-grain choropleth for the eight non-canonical methods (the canonical nested-LQ PLR
  map already exists on the `),H=k("a"),H.textContent=j,G=K(`), a
  category/type drill-down for the nine-methods table (domain grain only), a live re-run of the
  OA-D5 comparison study (§7 stays a static findings restatement, now covering the full nine-method
  family per #285), a year-over-year delta view for density/per-capita (§7's extended completeness
  gate tested this citywide and density passes it, but no `),b=k("b"),b.textContent=Z,E=K(` completeness badge exists
  yet to gate an individual figure — see that subsection's own caveat), and Getis-Ord Gi* hotspot
  clustering (still gated behind
  `),v=k("a"),v.textContent=D,V=K(`,
  proposed).`),this.h()},l(s){n=_(s,"B",{"data-svelte-h":!0}),L(n)!=="svelte-k8e9bm"&&(n.textContent=c),o=F(s,`
  The §2 nine-methods table below still queries `),r=_(s,"CODE",{"data-svelte-h":!0}),L(r)!=="svelte-131h1"&&(r.textContent=h),p=F(s,` live, for one Kiez
  at a time. The OA-across-area-scales figure (formerly §4's live map) and the within-group
  dominance table (formerly §5's live table) have moved to headline/context-only grain on each
  area's own canonical page — `),l=_(s,"A",{href:!0,"data-svelte-h":!0}),L(l)!=="svelte-15jpy1f"&&(l.textContent=A),R=F(s,` (reachable via a district page, then one of its Prognoseräume), and (dominance
  only — see §4's own note below) `),w=_(s,"A",{href:!0,"data-svelte-h":!0}),L(w)!=="svelte-1bwc8in"&&(w.textContent=y),O=F(s,` — so the
  figure lives where it's about one specific place, not duplicated here. §4/§5 below keep the
  explainer prose and a link to "see this on your area's page." What's `),m=_(s,"B",{"data-svelte-h":!0}),L(m)!=="svelte-k1mc53"&&(m.textContent=N),S=F(s,` live
  anywhere: a PLR-grain choropleth for the eight non-canonical methods (the canonical nested-LQ PLR
  map already exists on the `),H=_(s,"A",{href:!0,"data-svelte-h":!0}),L(H)!=="svelte-stjhha"&&(H.textContent=j),G=F(s,`), a
  category/type drill-down for the nine-methods table (domain grain only), a live re-run of the
  OA-D5 comparison study (§7 stays a static findings restatement, now covering the full nine-method
  family per #285), a year-over-year delta view for density/per-capita (§7's extended completeness
  gate tested this citywide and density passes it, but no `),b=_(s,"B",{"data-svelte-h":!0}),L(b)!=="svelte-1397ki"&&(b.textContent=Z),E=F(s,` completeness badge exists
  yet to gate an individual figure — see that subsection's own caveat), and Getis-Ord Gi* hotspot
  clustering (still gated behind
  `),v=_(s,"A",{href:!0,"data-svelte-h":!0}),L(v)!=="svelte-1x6c4ih"&&(v.textContent=D),V=F(s,`,
  proposed).`),this.h()},h(){x(l,"href","/gentriduck/berlin/area/bezirk"),x(w,"href","/gentriduck/berlin/area/ortsteil"),x(H,"href","/gentriduck/berlin/poi-map"),x(v,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0025-getis-ord-gistar-esda-mart-handoff.md")},m(s,I){a(s,n,I),a(s,o,I),a(s,r,I),a(s,p,I),a(s,l,I),a(s,R,I),a(s,w,I),a(s,O,I),a(s,m,I),a(s,S,I),a(s,H,I),a(s,G,I),a(s,b,I),a(s,E,I),a(s,v,I),a(s,V,I)},p:ie,d(s){s&&(t(n),t(o),t(r),t(p),t(l),t(R),t(w),t(O),t(m),t(S),t(H),t(G),t(b),t(E),t(v),t(V))}}}function Kn($){let n,c=`Density and per-capita are not location quotients and must never share an axis, legend, or
  colour scale with the ratio-family methods above.`,o,r,h="OA-D0 domain sign-off, Condition C",p,l,A=`itself changed by
  displacement`,R,w,y="or",O;return{c(){n=k("b"),n.textContent=c,o=K(` They answer a provision/centrality
  question ("how much commerce is here"), not an offering-advantage question ("is this type
  over-represented here") — plotting them on the same scale as a location quotient invites reading
  a dense, central district as "gentrified" when it may simply be busy
  (`),r=k("a"),r.textContent=h,p=K(`).
  Per-capita carries a further caveat: its population denominator is `),l=k("b"),l.textContent=A,R=K(" — a rising per-capita figure can mean new businesses arrived, "),w=k("i"),w.textContent=y,O=K(` that
  residents left. A falling per-capita figure is not, by itself, evidence of disinvestment.`),this.h()},l(m){n=_(m,"B",{"data-svelte-h":!0}),L(n)!=="svelte-1ps1u00"&&(n.textContent=c),o=F(m,` They answer a provision/centrality
  question ("how much commerce is here"), not an offering-advantage question ("is this type
  over-represented here") — plotting them on the same scale as a location quotient invites reading
  a dense, central district as "gentrified" when it may simply be busy
  (`),r=_(m,"A",{href:!0,"data-svelte-h":!0}),L(r)!=="svelte-55y1sa"&&(r.textContent=h),p=F(m,`).
  Per-capita carries a further caveat: its population denominator is `),l=_(m,"B",{"data-svelte-h":!0}),L(l)!=="svelte-nms397"&&(l.textContent=A),R=F(m," — a rising per-capita figure can mean new businesses arrived, "),w=_(m,"I",{"data-svelte-h":!0}),L(w)!=="svelte-1eno8pb"&&(w.textContent=y),O=F(m,` that
  residents left. A falling per-capita figure is not, by itself, evidence of disinvestment.`),this.h()},h(){x(r,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md")},m(m,N){a(m,n,N),a(m,o,N),a(m,r,N),a(m,p,N),a(m,l,N),a(m,R,N),a(m,w,N),a(m,O,N)},p:ie,d(m){m&&(t(n),t(o),t(r),t(p),t(l),t(R),t(w),t(O))}}}function Wn($){let n,c='The binomial z-score borrows the word "significance," and that word is easy to misread here.',o,r,h="|z|",p,l,A="not",R,w,y="|z|",O,m,N="|z|",S,H,j="alongside",G,b,Z="OA-D3b domain sign-off",E;return{c(){n=k("b"),n.textContent=c,o=K(`
  A high `),r=k("code"),r.textContent=h,p=K(` means "this over/under-representation is unlikely to be sampling noise
  given the local sample size" — it does `),l=k("b"),l.textContent=A,R=K(` mean "this area is significantly gentrifying,"
  and it is not a hypothesis test with any multiple-comparison correction applied. Because a
  large, well-mapped area can produce a large `),w=k("code"),w.textContent=y,O=K(` for an unremarkable ratio purely
  from its bigger sample, while a thinly-mapped area (often a lower-income Kiez — see §6 below)
  produces a smaller `),m=k("code"),m.textContent=N,S=K(` even at an equally extreme true ratio, this score must always
  be read `),H=k("b"),H.textContent=j,G=K(` its nested-LQ value, never alone
  (`),b=k("a"),b.textContent=Z,E=K(")."),this.h()},l(v){n=_(v,"B",{"data-svelte-h":!0}),L(n)!=="svelte-1q03czv"&&(n.textContent=c),o=F(v,`
  A high `),r=_(v,"CODE",{"data-svelte-h":!0}),L(r)!=="svelte-1gknp7c"&&(r.textContent=h),p=F(v,` means "this over/under-representation is unlikely to be sampling noise
  given the local sample size" — it does `),l=_(v,"B",{"data-svelte-h":!0}),L(l)!=="svelte-1ob75vd"&&(l.textContent=A),R=F(v,` mean "this area is significantly gentrifying,"
  and it is not a hypothesis test with any multiple-comparison correction applied. Because a
  large, well-mapped area can produce a large `),w=_(v,"CODE",{"data-svelte-h":!0}),L(w)!=="svelte-1gknp7c"&&(w.textContent=y),O=F(v,` for an unremarkable ratio purely
  from its bigger sample, while a thinly-mapped area (often a lower-income Kiez — see §6 below)
  produces a smaller `),m=_(v,"CODE",{"data-svelte-h":!0}),L(m)!=="svelte-1gknp7c"&&(m.textContent=N),S=F(v,` even at an equally extreme true ratio, this score must always
  be read `),H=_(v,"B",{"data-svelte-h":!0}),L(H)!=="svelte-12f7xzq"&&(H.textContent=j),G=F(v,` its nested-LQ value, never alone
  (`),b=_(v,"A",{href:!0,"data-svelte-h":!0}),L(b)!=="svelte-9671f3"&&(b.textContent=Z),E=F(v,")."),this.h()},h(){x(b,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D3b-zscore-domain-signoff.md")},m(v,D){a(v,n,D),a(v,o,D),a(v,r,D),a(v,p,D),a(v,l,D),a(v,R,D),a(v,w,D),a(v,O,D),a(v,m,D),a(v,S,D),a(v,H,D),a(v,G,D),a(v,b,D),a(v,E,D)},p:ie,d(v){v&&(t(n),t(o),t(r),t(p),t(l),t(R),t(w),t(O),t(m),t(S),t(H),t(G),t(b),t(E))}}}function Zn($){let n,c,o,r,h,p,l,A,R,w,y,O,m,N,S,H,j,G,b,Z,E,v,D,V;return n=new W({props:{value:"01",valueLabel:"01 · Mitte"}}),o=new W({props:{value:"02",valueLabel:"02 · Friedrichshain-Kreuzberg"}}),h=new W({props:{value:"03",valueLabel:"03 · Pankow"}}),l=new W({props:{value:"04",valueLabel:"04 · Charlottenburg-Wilmersdorf"}}),R=new W({props:{value:"05",valueLabel:"05 · Spandau"}}),y=new W({props:{value:"06",valueLabel:"06 · Steglitz-Zehlendorf"}}),m=new W({props:{value:"07",valueLabel:"07 · Tempelhof-Schöneberg"}}),S=new W({props:{value:"08",valueLabel:"08 · Neukölln"}}),j=new W({props:{value:"09",valueLabel:"09 · Treptow-Köpenick"}}),b=new W({props:{value:"10",valueLabel:"10 · Marzahn-Hellersdorf"}}),E=new W({props:{value:"11",valueLabel:"11 · Lichtenberg"}}),D=new W({props:{value:"12",valueLabel:"12 · Reinickendorf"}}),{c(){B(n.$$.fragment),c=f(),B(o.$$.fragment),r=f(),B(h.$$.fragment),p=f(),B(l.$$.fragment),A=f(),B(R.$$.fragment),w=f(),B(y.$$.fragment),O=f(),B(m.$$.fragment),N=f(),B(S.$$.fragment),H=f(),B(j.$$.fragment),G=f(),B(b.$$.fragment),Z=f(),B(E.$$.fragment),v=f(),B(D.$$.fragment)},l(s){P(n.$$.fragment,s),c=u(s),P(o.$$.fragment,s),r=u(s),P(h.$$.fragment,s),p=u(s),P(l.$$.fragment,s),A=u(s),P(R.$$.fragment,s),w=u(s),P(y.$$.fragment,s),O=u(s),P(m.$$.fragment,s),N=u(s),P(S.$$.fragment,s),H=u(s),P(j.$$.fragment,s),G=u(s),P(b.$$.fragment,s),Z=u(s),P(E.$$.fragment,s),v=u(s),P(D.$$.fragment,s)},m(s,I){z(n,s,I),a(s,c,I),z(o,s,I),a(s,r,I),z(h,s,I),a(s,p,I),z(l,s,I),a(s,A,I),z(R,s,I),a(s,w,I),z(y,s,I),a(s,O,I),z(m,s,I),a(s,N,I),z(S,s,I),a(s,H,I),z(j,s,I),a(s,G,I),z(b,s,I),a(s,Z,I),z(E,s,I),a(s,v,I),z(D,s,I),V=!0},p:ie,i(s){V||(C(n.$$.fragment,s),C(o.$$.fragment,s),C(h.$$.fragment,s),C(l.$$.fragment,s),C(R.$$.fragment,s),C(y.$$.fragment,s),C(m.$$.fragment,s),C(S.$$.fragment,s),C(j.$$.fragment,s),C(b.$$.fragment,s),C(E.$$.fragment,s),C(D.$$.fragment,s),V=!0)},o(s){T(n.$$.fragment,s),T(o.$$.fragment,s),T(h.$$.fragment,s),T(l.$$.fragment,s),T(R.$$.fragment,s),T(y.$$.fragment,s),T(m.$$.fragment,s),T(S.$$.fragment,s),T(j.$$.fragment,s),T(b.$$.fragment,s),T(E.$$.fragment,s),T(D.$$.fragment,s),V=!1},d(s){s&&(t(c),t(r),t(p),t(A),t(w),t(O),t(N),t(H),t(G),t(Z),t(v)),q(n,s),q(o,s),q(h,s),q(l,s),q(R,s),q(y,s),q(m,s),q(S,s),q(j,s),q(b,s),q(E,s),q(D,s)}}}function Un($){let n,c,o,r,h,p,l,A,R,w,y,O,m,N,S,H,j,G,b,Z,E,v,D,V,s,I;return n=new W({props:{value:"Entertainment",valueLabel:"Entertainment"}}),o=new W({props:{value:"Gastronomy",valueLabel:"Gastronomy"}}),h=new W({props:{value:"Mobility",valueLabel:"Mobility"}}),l=new W({props:{value:"Office",valueLabel:"Office"}}),R=new W({props:{value:"Other",valueLabel:"Other"}}),y=new W({props:{value:"Public Service",valueLabel:"Public Service"}}),m=new W({props:{value:"Public Space",valueLabel:"Public Space"}}),S=new W({props:{value:"Religion",valueLabel:"Religion"}}),j=new W({props:{value:"Retail",valueLabel:"Retail"}}),b=new W({props:{value:"Services",valueLabel:"Services"}}),E=new W({props:{value:"Sports and Recreation",valueLabel:"Sports and Recreation"}}),D=new W({props:{value:"Tourism",valueLabel:"Tourism"}}),s=new W({props:{value:"Vacancy",valueLabel:"Vacancy"}}),{c(){B(n.$$.fragment),c=f(),B(o.$$.fragment),r=f(),B(h.$$.fragment),p=f(),B(l.$$.fragment),A=f(),B(R.$$.fragment),w=f(),B(y.$$.fragment),O=f(),B(m.$$.fragment),N=f(),B(S.$$.fragment),H=f(),B(j.$$.fragment),G=f(),B(b.$$.fragment),Z=f(),B(E.$$.fragment),v=f(),B(D.$$.fragment),V=f(),B(s.$$.fragment)},l(g){P(n.$$.fragment,g),c=u(g),P(o.$$.fragment,g),r=u(g),P(h.$$.fragment,g),p=u(g),P(l.$$.fragment,g),A=u(g),P(R.$$.fragment,g),w=u(g),P(y.$$.fragment,g),O=u(g),P(m.$$.fragment,g),N=u(g),P(S.$$.fragment,g),H=u(g),P(j.$$.fragment,g),G=u(g),P(b.$$.fragment,g),Z=u(g),P(E.$$.fragment,g),v=u(g),P(D.$$.fragment,g),V=u(g),P(s.$$.fragment,g)},m(g,Q){z(n,g,Q),a(g,c,Q),z(o,g,Q),a(g,r,Q),z(h,g,Q),a(g,p,Q),z(l,g,Q),a(g,A,Q),z(R,g,Q),a(g,w,Q),z(y,g,Q),a(g,O,Q),z(m,g,Q),a(g,N,Q),z(S,g,Q),a(g,H,Q),z(j,g,Q),a(g,G,Q),z(b,g,Q),a(g,Z,Q),z(E,g,Q),a(g,v,Q),z(D,g,Q),a(g,V,Q),z(s,g,Q),I=!0},p:ie,i(g){I||(C(n.$$.fragment,g),C(o.$$.fragment,g),C(h.$$.fragment,g),C(l.$$.fragment,g),C(R.$$.fragment,g),C(y.$$.fragment,g),C(m.$$.fragment,g),C(S.$$.fragment,g),C(j.$$.fragment,g),C(b.$$.fragment,g),C(E.$$.fragment,g),C(D.$$.fragment,g),C(s.$$.fragment,g),I=!0)},o(g){T(n.$$.fragment,g),T(o.$$.fragment,g),T(h.$$.fragment,g),T(l.$$.fragment,g),T(R.$$.fragment,g),T(y.$$.fragment,g),T(m.$$.fragment,g),T(S.$$.fragment,g),T(j.$$.fragment,g),T(b.$$.fragment,g),T(E.$$.fragment,g),T(D.$$.fragment,g),T(s.$$.fragment,g),I=!1},d(g){g&&(t(c),t(r),t(p),t(A),t(w),t(O),t(N),t(H),t(G),t(Z),t(v),t(V)),q(n,g),q(o,g),q(h,g),q(l,g),q(R,g),q(y,g),q(m,g),q(S,g),q(j,g),q(b,g),q(E,g),q(D,g),q(s,g)}}}function Vn($){let n,c,o,r,h,p,l,A,R,w,y,O,m,N,S,H,j,G,b,Z,E,v,D,V,s,I,g,Q,se,ce,X,ue,de,Y,J,re,me,le;return n=new W({props:{value:"2008",valueLabel:"2008"}}),o=new W({props:{value:"2009",valueLabel:"2009"}}),h=new W({props:{value:"2010",valueLabel:"2010"}}),l=new W({props:{value:"2011",valueLabel:"2011"}}),R=new W({props:{value:"2012",valueLabel:"2012"}}),y=new W({props:{value:"2013",valueLabel:"2013"}}),m=new W({props:{value:"2014",valueLabel:"2014"}}),S=new W({props:{value:"2015",valueLabel:"2015"}}),j=new W({props:{value:"2016",valueLabel:"2016"}}),b=new W({props:{value:"2017",valueLabel:"2017"}}),E=new W({props:{value:"2018",valueLabel:"2018"}}),D=new W({props:{value:"2019",valueLabel:"2019"}}),s=new W({props:{value:"2020",valueLabel:"2020"}}),g=new W({props:{value:"2021",valueLabel:"2021"}}),se=new W({props:{value:"2022",valueLabel:"2022"}}),X=new W({props:{value:"2023",valueLabel:"2023"}}),de=new W({props:{value:"2024",valueLabel:"2024"}}),J=new W({props:{value:"2025",valueLabel:"2025"}}),me=new W({props:{value:"2026",valueLabel:"2026"}}),{c(){B(n.$$.fragment),c=f(),B(o.$$.fragment),r=f(),B(h.$$.fragment),p=f(),B(l.$$.fragment),A=f(),B(R.$$.fragment),w=f(),B(y.$$.fragment),O=f(),B(m.$$.fragment),N=f(),B(S.$$.fragment),H=f(),B(j.$$.fragment),G=f(),B(b.$$.fragment),Z=f(),B(E.$$.fragment),v=f(),B(D.$$.fragment),V=f(),B(s.$$.fragment),I=f(),B(g.$$.fragment),Q=f(),B(se.$$.fragment),ce=f(),B(X.$$.fragment),ue=f(),B(de.$$.fragment),Y=f(),B(J.$$.fragment),re=f(),B(me.$$.fragment)},l(d){P(n.$$.fragment,d),c=u(d),P(o.$$.fragment,d),r=u(d),P(h.$$.fragment,d),p=u(d),P(l.$$.fragment,d),A=u(d),P(R.$$.fragment,d),w=u(d),P(y.$$.fragment,d),O=u(d),P(m.$$.fragment,d),N=u(d),P(S.$$.fragment,d),H=u(d),P(j.$$.fragment,d),G=u(d),P(b.$$.fragment,d),Z=u(d),P(E.$$.fragment,d),v=u(d),P(D.$$.fragment,d),V=u(d),P(s.$$.fragment,d),I=u(d),P(g.$$.fragment,d),Q=u(d),P(se.$$.fragment,d),ce=u(d),P(X.$$.fragment,d),ue=u(d),P(de.$$.fragment,d),Y=u(d),P(J.$$.fragment,d),re=u(d),P(me.$$.fragment,d)},m(d,M){z(n,d,M),a(d,c,M),z(o,d,M),a(d,r,M),z(h,d,M),a(d,p,M),z(l,d,M),a(d,A,M),z(R,d,M),a(d,w,M),z(y,d,M),a(d,O,M),z(m,d,M),a(d,N,M),z(S,d,M),a(d,H,M),z(j,d,M),a(d,G,M),z(b,d,M),a(d,Z,M),z(E,d,M),a(d,v,M),z(D,d,M),a(d,V,M),z(s,d,M),a(d,I,M),z(g,d,M),a(d,Q,M),z(se,d,M),a(d,ce,M),z(X,d,M),a(d,ue,M),z(de,d,M),a(d,Y,M),z(J,d,M),a(d,re,M),z(me,d,M),le=!0},p:ie,i(d){le||(C(n.$$.fragment,d),C(o.$$.fragment,d),C(h.$$.fragment,d),C(l.$$.fragment,d),C(R.$$.fragment,d),C(y.$$.fragment,d),C(m.$$.fragment,d),C(S.$$.fragment,d),C(j.$$.fragment,d),C(b.$$.fragment,d),C(E.$$.fragment,d),C(D.$$.fragment,d),C(s.$$.fragment,d),C(g.$$.fragment,d),C(se.$$.fragment,d),C(X.$$.fragment,d),C(de.$$.fragment,d),C(J.$$.fragment,d),C(me.$$.fragment,d),le=!0)},o(d){T(n.$$.fragment,d),T(o.$$.fragment,d),T(h.$$.fragment,d),T(l.$$.fragment,d),T(R.$$.fragment,d),T(y.$$.fragment,d),T(m.$$.fragment,d),T(S.$$.fragment,d),T(j.$$.fragment,d),T(b.$$.fragment,d),T(E.$$.fragment,d),T(D.$$.fragment,d),T(s.$$.fragment,d),T(g.$$.fragment,d),T(se.$$.fragment,d),T(X.$$.fragment,d),T(de.$$.fragment,d),T(J.$$.fragment,d),T(me.$$.fragment,d),le=!1},d(d){d&&(t(c),t(r),t(p),t(A),t(w),t(O),t(N),t(H),t(G),t(Z),t(v),t(V),t(I),t(Q),t(ce),t(ue),t(Y),t(re)),q(n,d),q(o,d),q(h,d),q(l,d),q(R,d),q(y,d),q(m,d),q(S,d),q(j,d),q(b,d),q(E,d),q(D,d),q(s,d),q(g,d),q(se,d),q(X,d),q(de,d),q(J,d),q(me,d)}}}function hn($){let n,c;return n=new pa({props:{queryID:"methods_district_areas",queryResult:$[1]}}),{c(){B(n.$$.fragment)},l(o){P(n.$$.fragment,o)},m(o,r){z(n,o,r),c=!0},p(o,r){const h={};r[0]&2&&(h.queryResult=o[1]),n.$set(h)},i(o){c||(C(n.$$.fragment,o),c=!0)},o(o){T(n.$$.fragment,o),c=!1},d(o){q(n,o)}}}function un($){let n,c;return n=new pa({props:{queryID:"methods_chosen_area",queryResult:$[2]}}),{c(){B(n.$$.fragment)},l(o){P(n.$$.fragment,o)},m(o,r){z(n,o,r),c=!0},p(o,r){const h={};r[0]&4&&(h.queryResult=o[2]),n.$set(h)},i(o){c||(C(n.$$.fragment,o),c=!0)},o(o){T(n.$$.fragment,o),c=!1},d(o){q(n,o)}}}function fn($){let n=$[4],c,o,r=pn($);return{c(){r.c(),c=gt()},l(h){r.l(h),c=gt()},m(h,p){r.m(h,p),a(h,c,p),o=!0},p(h,p){p[0]&16&&yn(n,n=h[4])?(pt(),T(r,1,1,ie),ft(),r=pn(h),r.c(),C(r,1),r.m(c.parentNode,c)):r.p(h,p)},i(h){o||(C(r),o=!0)},o(h){T(r),o=!1},d(h){h&&t(c),r.d(h)}}}function pn($){let n,c;return n=new fa({props:{data:$[1],name:$[4],value:"area_code",label:"area_name",order:"stage_number nulls last, area_name, area_code",defaultValue:$[3],title:"Neighbourhood"}}),{c(){B(n.$$.fragment)},l(o){P(n.$$.fragment,o)},m(o,r){z(n,o,r),c=!0},p(o,r){const h={};r[0]&2&&(h.data=o[1]),r[0]&16&&(h.name=o[4]),r[0]&8&&(h.defaultValue=o[3]),n.$set(h)},i(o){c||(C(n.$$.fragment,o),c=!0)},o(o){T(n.$$.fragment,o),c=!1},d(o){q(n,o)}}}function gn($){let n,c;return n=new pa({props:{queryID:"methods_ratio_family",queryResult:$[5]}}),{c(){B(n.$$.fragment)},l(o){P(n.$$.fragment,o)},m(o,r){z(n,o,r),c=!0},p(o,r){const h={};r[0]&32&&(h.queryResult=o[5]),n.$set(h)},i(o){c||(C(n.$$.fragment,o),c=!0)},o(o){T(n.$$.fragment,o),c=!1},d(o){q(n,o)}}}function wn($){let n,c;return n=new pa({props:{queryID:"methods_all",queryResult:$[6]}}),{c(){B(n.$$.fragment)},l(o){P(n.$$.fragment,o)},m(o,r){z(n,o,r),c=!0},p(o,r){const h={};r[0]&64&&(h.queryResult=o[6]),n.$set(h)},i(o){c||(C(n.$$.fragment,o),c=!0)},o(o){T(n.$$.fragment,o),c=!1},d(o){q(n,o)}}}function Yn($){let n,c,o,r,h,p,l,A,R,w;return n=new bt({props:{id:"method_label",title:"Method"}}),o=new bt({props:{id:"unit",title:"Unit"}}),h=new bt({props:{id:"family",title:"Family (never mix across families on one axis)"}}),l=new bt({props:{id:"oa_value",title:"Value",fmt:"num2"}}),R=new bt({props:{id:"golden_note",title:"Is this the 2018 thesis construct?"}}),{c(){B(n.$$.fragment),c=f(),B(o.$$.fragment),r=f(),B(h.$$.fragment),p=f(),B(l.$$.fragment),A=f(),B(R.$$.fragment)},l(y){P(n.$$.fragment,y),c=u(y),P(o.$$.fragment,y),r=u(y),P(h.$$.fragment,y),p=u(y),P(l.$$.fragment,y),A=u(y),P(R.$$.fragment,y)},m(y,O){z(n,y,O),a(y,c,O),z(o,y,O),a(y,r,O),z(h,y,O),a(y,p,O),z(l,y,O),a(y,A,O),z(R,y,O),w=!0},p:ie,i(y){w||(C(n.$$.fragment,y),C(o.$$.fragment,y),C(h.$$.fragment,y),C(l.$$.fragment,y),C(R.$$.fragment,y),w=!0)},o(y){T(n.$$.fragment,y),T(o.$$.fragment,y),T(h.$$.fragment,y),T(l.$$.fragment,y),T(R.$$.fragment,y),w=!1},d(y){y&&(t(c),t(r),t(p),t(A)),q(n,y),q(o,y),q(h,y),q(l,y),q(R,y)}}}function Xn($){let n,c,o=`Density and per-capita above are
  point-in-time ("stock") values only`,r,h,p="per-cell",l,A,R="This table also does not suppress a thin-data area",w;return{c(){n=K(`This table is deliberately a table, not a chart — a shared bar/line axis across families with
  incompatible units (a ratio, a log-ratio, percentage points, a proportion, a standardized score,
  and two absolute counts) would misrepresent every value's real magnitude relative to the others,
  the exact hazard §2's warning above names. The bar chart further up only ever plots the three
  methods that genuinely share a unit ("ratio, centred on 1"). `),c=k("b"),c.textContent=o,r=K(` — this table does not show a year-over-year change for
  either. OA-D5's study now tests both empirically (§7 below, extended by #285): density passes the
  completeness-contamination gate at the citywide, per-method level; per-capita's result is
  indeterminate (too few years of exact-matched population data to test at all yet). Neither is the
  `),h=k("b"),h.textContent=p,l=K(` completeness-contamination PASS this project's own binding condition (OA-D0 domain
  sign-off Condition C.2) requires before differencing an individual figure — showing an undisclosed
  delta for either would violate the same completeness-contamination discipline this project applies
  everywhere else. `),A=k("b"),A.textContent=R,w=K(` — unlike the PLR
  Offering Advantage map's own domain-grain mart, \`mart_poi_oa_methods\` does not carry a min-base
  flag; read a single PLR's figures cautiously, per §2's data-thinness note above, especially where
  the spotlighted Kiez is itself a small area.`)},l(y){n=F(y,`This table is deliberately a table, not a chart — a shared bar/line axis across families with
  incompatible units (a ratio, a log-ratio, percentage points, a proportion, a standardized score,
  and two absolute counts) would misrepresent every value's real magnitude relative to the others,
  the exact hazard §2's warning above names. The bar chart further up only ever plots the three
  methods that genuinely share a unit ("ratio, centred on 1"). `),c=_(y,"B",{"data-svelte-h":!0}),L(c)!=="svelte-1bte2az"&&(c.textContent=o),r=F(y,` — this table does not show a year-over-year change for
  either. OA-D5's study now tests both empirically (§7 below, extended by #285): density passes the
  completeness-contamination gate at the citywide, per-method level; per-capita's result is
  indeterminate (too few years of exact-matched population data to test at all yet). Neither is the
  `),h=_(y,"B",{"data-svelte-h":!0}),L(h)!=="svelte-1397ki"&&(h.textContent=p),l=F(y,` completeness-contamination PASS this project's own binding condition (OA-D0 domain
  sign-off Condition C.2) requires before differencing an individual figure — showing an undisclosed
  delta for either would violate the same completeness-contamination discipline this project applies
  everywhere else. `),A=_(y,"B",{"data-svelte-h":!0}),L(A)!=="svelte-dvqmf2"&&(A.textContent=R),w=F(y,` — unlike the PLR
  Offering Advantage map's own domain-grain mart, \`mart_poi_oa_methods\` does not carry a min-base
  flag; read a single PLR's figures cautiously, per §2's data-thinness note above, especially where
  the spotlighted Kiez is itself a small area.`)},m(y,O){a(y,n,O),a(y,c,O),a(y,r,O),a(y,h,O),a(y,l,O),a(y,A,O),a(y,w,O)},p:ie,d(y){y&&(t(n),t(c),t(r),t(h),t(l),t(A),t(w))}}}function Jn($){let n,c=`BZR is this project's recommended public headline scale for anything coarser than a single
  neighbourhood`,o,r,h=`PLR remains the Kiez
  succession front`,p,l,A=`but is the most
  data-thin and highest-misuse-risk scale`,R,w,y="Bezirk-level figures are context only, never a Kiez-level claim",O,m,N="methodology §6",S,H,j="OA-D0 domain sign-off, Condition D",G,b,Z="OA-D2 domain sign-off",E;return{c(){n=k("b"),n.textContent=c,o=K(" — stabler than PLR, and less individually identifying. "),r=k("b"),r.textContent=h,p=K(" — the finest, most theoretically meaningful scale — "),l=k("b"),l.textContent=A,R=K(`: read a single PLR's figure cautiously, especially in
  a thinly-mapped area (§6). `),w=k("b"),w.textContent=y,O=K(`
  — a borough pools roughly 30–40 very different neighbourhoods into one number; that a borough
  reads as "up-market" or "under-represented" says nothing about any one Kiez inside it. This is
  the same ecological-fallacy discipline the rest of this site applies to Berlin's official
  Status/Dynamik classes (see `),m=k("a"),m.textContent=N,S=K(`), extended here to Offering
  Advantage
  (`),H=k("a"),H.textContent=j,G=K(`,
  reaffirmed at the roll-up model itself in the
  `),b=k("a"),b.textContent=Z,E=K(")."),this.h()},l(v){n=_(v,"B",{"data-svelte-h":!0}),L(n)!=="svelte-za6yo"&&(n.textContent=c),o=F(v," — stabler than PLR, and less individually identifying. "),r=_(v,"B",{"data-svelte-h":!0}),L(r)!=="svelte-1kynfob"&&(r.textContent=h),p=F(v," — the finest, most theoretically meaningful scale — "),l=_(v,"B",{"data-svelte-h":!0}),L(l)!=="svelte-1566zc7"&&(l.textContent=A),R=F(v,`: read a single PLR's figure cautiously, especially in
  a thinly-mapped area (§6). `),w=_(v,"B",{"data-svelte-h":!0}),L(w)!=="svelte-76liup"&&(w.textContent=y),O=F(v,`
  — a borough pools roughly 30–40 very different neighbourhoods into one number; that a borough
  reads as "up-market" or "under-represented" says nothing about any one Kiez inside it. This is
  the same ecological-fallacy discipline the rest of this site applies to Berlin's official
  Status/Dynamik classes (see `),m=_(v,"A",{href:!0,"data-svelte-h":!0}),L(m)!=="svelte-fe16dh"&&(m.textContent=N),S=F(v,`), extended here to Offering
  Advantage
  (`),H=_(v,"A",{href:!0,"data-svelte-h":!0}),L(H)!=="svelte-1c55cx"&&(H.textContent=j),G=F(v,`,
  reaffirmed at the roll-up model itself in the
  `),b=_(v,"A",{href:!0,"data-svelte-h":!0}),L(b)!=="svelte-wpoq1s"&&(b.textContent=Z),E=F(v,")."),this.h()},h(){x(m,"href","/gentriduck/methodology"),x(H,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md"),x(b,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D2-domain-signoff.md")},m(v,D){a(v,n,D),a(v,o,D),a(v,r,D),a(v,p,D),a(v,l,D),a(v,R,D),a(v,w,D),a(v,O,D),a(v,m,D),a(v,S,D),a(v,H,D),a(v,G,D),a(v,b,D),a(v,E,D)},p:ie,d(v){v&&(t(n),t(o),t(r),t(p),t(l),t(R),t(w),t(O),t(m),t(S),t(H),t(G),t(b),t(E))}}}function eo($){let n,c="Dominance is sign-blind, and that is its central hazard.",o,r,h="identical",p,l,A="OA-D0 domain sign-off, Condition B.2",R,w,y="Tied (no single leading type)",O;return{c(){n=k("b"),n.textContent=c,o=K(` A number describing "this group is
  a monoculture" cannot, by itself, say whether that's an up-market or down-market monoculture.
  Boutique-ification (an up-market shift, Zukin 2009) and disinvestment (a down-market shift toward
  a rent-gap trough, Smith 1979) — or studentification — can produce an `),r=k("b"),r.textContent=h,p=K(` HHI/top-share
  reading. This project therefore never shows a bare dominance figure: every figure is paired with
  the leading type's own name and its tier on the same causal-relevance ladder the Offering
  Advantage curation already uses, and should be read alongside an area's status/dynamism trajectory,
  never in isolation
  (`),l=k("a"),l.textContent=A,R=K(`).
  Where two or more types have exactly the same top share, the area tables show
  `),w=k("b"),w.textContent=y,O=K(" instead of naming one of them."),this.h()},l(m){n=_(m,"B",{"data-svelte-h":!0}),L(n)!=="svelte-1z06qd6"&&(n.textContent=c),o=F(m,` A number describing "this group is
  a monoculture" cannot, by itself, say whether that's an up-market or down-market monoculture.
  Boutique-ification (an up-market shift, Zukin 2009) and disinvestment (a down-market shift toward
  a rent-gap trough, Smith 1979) — or studentification — can produce an `),r=_(m,"B",{"data-svelte-h":!0}),L(r)!=="svelte-15t6os7"&&(r.textContent=h),p=F(m,` HHI/top-share
  reading. This project therefore never shows a bare dominance figure: every figure is paired with
  the leading type's own name and its tier on the same causal-relevance ladder the Offering
  Advantage curation already uses, and should be read alongside an area's status/dynamism trajectory,
  never in isolation
  (`),l=_(m,"A",{href:!0,"data-svelte-h":!0}),L(l)!=="svelte-1u2s7dz"&&(l.textContent=A),R=F(m,`).
  Where two or more types have exactly the same top share, the area tables show
  `),w=_(m,"B",{"data-svelte-h":!0}),L(w)!=="svelte-d1gldy"&&(w.textContent=y),O=F(m," instead of naming one of them."),this.h()},h(){x(l,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md")},m(m,N){a(m,n,N),a(m,o,N),a(m,r,N),a(m,p,N),a(m,l,N),a(m,R,N),a(m,w,N),a(m,O,N)},p:ie,d(m){m&&(t(n),t(o),t(r),t(p),t(l),t(R),t(w),t(O))}}}function to($){let n,c="Not an antitrust or market-health reading.",o,r,h="OA-D0 domain sign-off, Condition B.1",p;return{c(){n=k("b"),n.textContent=c,o=K(` HHI's name comes from competition economics, but
  nothing here says anything about market power, business viability, or economic "health" — these
  are used purely as descriptive diversity indices of what's on offer, borrowed for the math, not
  the usual connotation
  (`),r=k("a"),r.textContent=h,p=K(")."),this.h()},l(l){n=_(l,"B",{"data-svelte-h":!0}),L(n)!=="svelte-2jyui8"&&(n.textContent=c),o=F(l,` HHI's name comes from competition economics, but
  nothing here says anything about market power, business viability, or economic "health" — these
  are used purely as descriptive diversity indices of what's on offer, borrowed for the math, not
  the usual connotation
  (`),r=_(l,"A",{href:!0,"data-svelte-h":!0}),L(r)!=="svelte-1565dz8"&&(r.textContent=h),p=F(l,")."),this.h()},h(){x(r,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md")},m(l,A){a(l,n,A),a(l,o,A),a(l,r,A),a(l,p,A)},p:ie,d(l){l&&(t(n),t(o),t(r),t(p))}}}function ao($){let n,c=`Cuisine-typed dominance is barred from any public, displacement-adjacent surface — including
  this page.`,o,r,h="OA-D0 domain sign-off, Condition B.3",p,l,A="OA-D4 domain sign-off",R,w,y="form composition on a cultural/price ladder",O,m,N="The live table below enforces this the same way",S,H,j="is_public_safe = true",G;return{c(){n=k("b"),n.textContent=c,o=K(` The Restaurant taxonomy is cuisine/nationality-coded (Turkish, Greek, Asian,
  Indian, Italian, and so on). A dominance figure computed at that grain literally measures the
  concentration of a cuisine or national origin, and "monoculture"/"dominance" language attached to
  it is a concrete vector for ethnic stigmatization — for example, a high concentration of a
  particular cuisine being misread as coded disinvestment or an anti-immigrant framing. This
  project computes that figure only for internal methodological study, never for publication;
  the public cut of Gastronomy dominance stops at the category level (Café / Restaurant / Fast
  Food — not nationality-coded)
  (`),r=k("a"),r.textContent=h,p=K(`,
  confirmed technically enforced — not just documented — by the
  `),l=k("a"),l.textContent=A,R=K(`).
  These figures describe `),w=k("b"),w.textContent=y,O=K(` (Imbiss/fast-food →
  sit-down → café/specialty-coffee) — never the cultural or national origin of proprietors,
  cuisine, or clientele. `),m=k("b"),m.textContent=N,S=K(`: its group dropdown
  only ever lists the four public-safe groups (never the cuisine-typed group), and its query filters
  `),H=k("code"),H.textContent=j,G=K(` explicitly, on top of the source-layer filter described in the
  note above the table.`),this.h()},l(b){n=_(b,"B",{"data-svelte-h":!0}),L(n)!=="svelte-ofjrp5"&&(n.textContent=c),o=F(b,` The Restaurant taxonomy is cuisine/nationality-coded (Turkish, Greek, Asian,
  Indian, Italian, and so on). A dominance figure computed at that grain literally measures the
  concentration of a cuisine or national origin, and "monoculture"/"dominance" language attached to
  it is a concrete vector for ethnic stigmatization — for example, a high concentration of a
  particular cuisine being misread as coded disinvestment or an anti-immigrant framing. This
  project computes that figure only for internal methodological study, never for publication;
  the public cut of Gastronomy dominance stops at the category level (Café / Restaurant / Fast
  Food — not nationality-coded)
  (`),r=_(b,"A",{href:!0,"data-svelte-h":!0}),L(r)!=="svelte-y28rmq"&&(r.textContent=h),p=F(b,`,
  confirmed technically enforced — not just documented — by the
  `),l=_(b,"A",{href:!0,"data-svelte-h":!0}),L(l)!=="svelte-1em26z4"&&(l.textContent=A),R=F(b,`).
  These figures describe `),w=_(b,"B",{"data-svelte-h":!0}),L(w)!=="svelte-11upara"&&(w.textContent=y),O=F(b,` (Imbiss/fast-food →
  sit-down → café/specialty-coffee) — never the cultural or national origin of proprietors,
  cuisine, or clientele. `),m=_(b,"B",{"data-svelte-h":!0}),L(m)!=="svelte-1aslvsp"&&(m.textContent=N),S=F(b,`: its group dropdown
  only ever lists the four public-safe groups (never the cuisine-typed group), and its query filters
  `),H=_(b,"CODE",{"data-svelte-h":!0}),L(H)!=="svelte-plasod"&&(H.textContent=j),G=F(b,` explicitly, on top of the source-layer filter described in the
  note above the table.`),this.h()},h(){x(r,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md"),x(l,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D4-domain-signoff.md")},m(b,Z){a(b,n,Z),a(b,o,Z),a(b,r,Z),a(b,p,Z),a(b,l,Z),a(b,R,Z),a(b,w,Z),a(b,O,Z),a(b,m,Z),a(b,S,Z),a(b,H,Z),a(b,G,Z)},p:ie,d(b){b&&(t(n),t(o),t(r),t(p),t(l),t(R),t(w),t(O),t(m),t(S),t(H),t(G))}}}function no($){let n,c="Descriptive, not causal — and never a targeting signal.",o,r,h="OA-D0 domain sign-off, Condition B.4",p;return{c(){n=k("b"),n.textContent=c,o=K(` Dominance tracks composition; it
  does not predict displacement and must never be read as an "up-and-coming Kiez" signal to act on.
  Because a concentration index over very few businesses is noisy (two cafés out of two businesses
  reads as a "monoculture" purely from a tiny sample), a stricter minimum-base threshold than
  Offering Advantage's own applies here, and a thin cell is suppressed the same way a thin OA cell
  is — meaning "too thinly observed to characterize," never "commercially dead"
  (`),r=k("a"),r.textContent=h,p=K(")."),this.h()},l(l){n=_(l,"B",{"data-svelte-h":!0}),L(n)!=="svelte-ytg519"&&(n.textContent=c),o=F(l,` Dominance tracks composition; it
  does not predict displacement and must never be read as an "up-and-coming Kiez" signal to act on.
  Because a concentration index over very few businesses is noisy (two cafés out of two businesses
  reads as a "monoculture" purely from a tiny sample), a stricter minimum-base threshold than
  Offering Advantage's own applies here, and a thin cell is suppressed the same way a thin OA cell
  is — meaning "too thinly observed to characterize," never "commercially dead"
  (`),r=_(l,"A",{href:!0,"data-svelte-h":!0}),L(r)!=="svelte-tov3q5"&&(r.textContent=h),p=F(l,")."),this.h()},h(){x(r,"href","https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md")},m(l,A){a(l,n,A),a(l,o,A),a(l,r,A),a(l,p,A)},p:ie,d(l){l&&(t(n),t(o),t(r),t(p))}}}function oo($){let n,c,o,r,h,p,l,A,R=`This page restates the project&#39;s governed methodology for Offering Advantage&#39;s calculation
methods, area-hierarchy scales, and within-group dominance construct
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0024-oa-calculation-modes-area-hierarchy-dominance.md" rel="nofollow" class="markdown">ADR-0024</a>,
both required sign-offs recorded as <code class="markdown">PASS WITH CONDITIONS</code>:
<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-geo-signoff.md" rel="nofollow" class="markdown">geo-data-scientist</a>,
<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md" rel="nofollow" class="markdown">gentrification-domain-expert</a>).
It introduces no new indicator, weight, or method of its own — if anything here disagrees with a
linked source document, the source document wins. For the base OA construct itself (what a
location quotient is, why it&#39;s the thesis&#39;s chosen predictor), start with the
<a href="/gentriduck/methodology" class="markdown">methodology page</a> and <a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0017-poi-offering-advantage-revival.md" rel="nofollow" class="markdown">ADR-0017</a>;
this page picks up from there.`,w,y,O,m,N='<a href="#1-why-oa-is-a-family-not-a-number">1. Why OA is a family, not a number</a>',S,H,j=`Today&#39;s <a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a> shows exactly one way of computing OA: a
<strong class="markdown">nested location quotient</strong> — how over- or under-represented a POI type is <em class="markdown">within its own parent
category</em>, compared to the citywide average — at Planungsraum (PLR) grain. That is the 2018
thesis&#39;s own construct, and it remains this project&#39;s sole backtested anchor. But it is only one
point in a larger space of possible measurements, and reading one mode as if it were another is a
category error:`,G,b,Z=`<li class="markdown"><strong class="markdown">Which calculation method?</strong> A parent-relative ratio, a raw proportion, and a
small-sample-corrected ratio answer genuinely different questions from the same underlying counts.</li> <li class="markdown"><strong class="markdown">At which spatial scale?</strong> The same commercial mix reads differently at the Kiez (PLR) level than
summed up to a whole borough (Bezirk).</li> <li class="markdown"><strong class="markdown">Representation, or composition?</strong> &quot;Is this type over-represented here?&quot; (Offering Advantage) and
&quot;is this group a monoculture or a mix?&quot; (within-group dominance) are different constructs entirely
— bundling them invites exactly the confusion this page exists to prevent.</li>`,E,v,D=`<strong class="markdown">The firm rule governing every axis below:</strong> these measurements are never blended into one
composite score
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0017-poi-offering-advantage-revival.md" rel="nofollow" class="markdown">ADR-0017 D3</a>;
<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0024-oa-calculation-modes-area-hierarchy-dominance.md" rel="nofollow" class="markdown">ADR-0024 D1/D3</a>).
No &quot;consensus OA&quot; column or value exists anywhere in this pipeline. Every figure, on this page or
any other, is labelled with exactly which method and which scale it is.`,V,s,I='<a href="#2-the-nine-calculation-methods">2. The nine calculation methods</a>',g,Q,se=`All nine methods are different mathematical transforms of the <em class="markdown">same</em> underlying POI counts — a
local count within a parent category, and the same count citywide
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0024-oa-calculation-modes-area-hierarchy-dominance.md" rel="nofollow" class="markdown">ADR-0024 D1</a>).
Only one, the canonical nested location quotient, was validated against the 2018 thesis&#39;s own
golden results; the other eight are <strong class="markdown">new instruments this project adds</strong>, each answering a
genuinely different question, never a redefinition of the thesis construct
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md" rel="nofollow" class="markdown">OA-D0 domain sign-off, Guardrail E</a>).`,ce,X,ue='<thead class="markdown"><tr class="markdown"><th class="markdown">Method</th> <th class="markdown">Plain-language question</th> <th class="markdown">Unit</th> <th class="markdown">Is this &quot;the 2018 result&quot;?</th></tr></thead> <tbody class="markdown"><tr class="markdown"><td class="markdown"><strong class="markdown">Nested LQ</strong> <em class="markdown">(canonical)</em></td> <td class="markdown">Is this type over/under-represented here, relative to its own category, vs. the city?</td> <td class="markdown">ratio centred on 1</td> <td class="markdown"><strong class="markdown">Yes — the sole 2018-golden-anchored method</strong></td></tr> <tr class="markdown"><td class="markdown">Global (city-relative) LQ</td> <td class="markdown">Same question, but measured against the <em class="markdown">whole</em> local commercial mix rather than just its category</td> <td class="markdown">ratio centred on 1</td> <td class="markdown">No — new instrument (ADR-0024)</td></tr> <tr class="markdown"><td class="markdown">Log-LQ</td> <td class="markdown">The nested LQ, on a symmetric log scale (so a doubling and a halving are equal-sized moves)</td> <td class="markdown">log-ratio centred on 0</td> <td class="markdown">No — a rescaling of the nested LQ</td></tr> <tr class="markdown"><td class="markdown">Share-diff (shift-share)</td> <td class="markdown">By how many percentage points does the local mix differ from the city&#39;s? (magnitude, not ratio)</td> <td class="markdown">percentage points</td> <td class="markdown">No — new instrument</td></tr> <tr class="markdown"><td class="markdown">Shrunk-LQ (empirical Bayes)</td> <td class="markdown">The nested LQ, damped toward the city average in thin-data areas</td> <td class="markdown">ratio centred on 1 (shrunk)</td> <td class="markdown">No — a small-sample-corrected variant</td></tr> <tr class="markdown"><td class="markdown">Raw within-group share</td> <td class="markdown">What share of this area&#39;s own category is this type, with no city comparison at all?</td> <td class="markdown">proportion 0–1</td> <td class="markdown">No — pure local composition</td></tr> <tr class="markdown"><td class="markdown">Binomial z-score (SLQ)</td> <td class="markdown">Is this local count far from what pure chance would produce, given the area&#39;s sample size?</td> <td class="markdown">standardized score centred on 0</td> <td class="markdown">No — a significance reading of the same ratio</td></tr> <tr class="markdown"><td class="markdown">POI density</td> <td class="markdown">How many of this type per km²?</td> <td class="markdown">POIs / km²</td> <td class="markdown">No — a <strong class="markdown">different construct</strong> (provision/centrality, not representation)</td></tr> <tr class="markdown"><td class="markdown">POIs per 1,000 residents</td> <td class="markdown">How many of this type per resident?</td> <td class="markdown">POIs / 1,000 residents</td> <td class="markdown">No — a <strong class="markdown">different construct</strong> (provision/exposure, not representation)</td></tr></tbody>',de,Y,J,re,me,le,d='<a href="#live-the-nine-methods-for-one-kiez-at-a-time">Live: the nine methods, for one Kiez at a time</a>',M,he,wt=`Pick a district and a neighbourhood; this reads off a selected area of the district (by default the
first by stage number, then name, as on the <a href="/gentriduck/berlin/area-detail" class="markdown">area detail page</a>) and shows
every one of the nine calculation methods for the domain and year you choose — so you can see, for
one real Kiez, exactly how differently the &quot;same&quot; underlying counts read depending which method you
pick.`,st,fe,_t,Te,kt,Ae,$t,dt,mt,ct,ht,Re,xt,ut,Oe,Ct,qe,Lt,pe,ya='<a href="#3-which-mode-answers-which-question">3. Which mode answers which question</a>',Tt,ze,va=`This table is a navigation aid, not a menu to &quot;pick the best one&quot; — every row describes what a
given mode <em class="markdown">can</em> and <em class="markdown">cannot</em> tell you.`,At,Pe,ba='<thead class="markdown"><tr class="markdown"><th class="markdown">Your question</th> <th class="markdown">Method(s) that answer it</th> <th class="markdown">Method(s) that cannot</th></tr></thead> <tbody class="markdown"><tr class="markdown"><td class="markdown">Is this type over/under-represented here, vs. the city?</td> <td class="markdown">Nested LQ; global LQ</td> <td class="markdown">raw share, dominance, density</td></tr> <tr class="markdown"><td class="markdown">Do the 2018 thesis&#39;s findings still hold?</td> <td class="markdown"><strong class="markdown">Nested LQ only</strong> (the sole golden-anchored construct)</td> <td class="markdown">every other method — new instruments, not the thesis construct</td></tr> <tr class="markdown"><td class="markdown">Are restaurants or fast-food dominating <em class="markdown">within</em> gastronomy?</td> <td class="markdown">Within-group dominance, always read alongside the LQ for direction (§5)</td> <td class="markdown">the LQ family alone — it says <em class="markdown">whether</em> over-represented, not the internal mix</td></tr> <tr class="markdown"><td class="markdown">Did local growth in a type beat the citywide trend? (magnitude-aware, over time)</td> <td class="markdown">Share-diff; log-LQ change</td> <td class="markdown">nested LQ alone (a ratio hides magnitude)</td></tr> <tr class="markdown"><td class="markdown">Is this over-representation real, given a thin data base?</td> <td class="markdown">Shrunk-LQ; binomial z-score, always paired with the LQ</td> <td class="markdown">nested LQ or raw share alone — neither is base-aware</td></tr> <tr class="markdown"><td class="markdown">How many cafés per resident / per km²?</td> <td class="markdown">Density; per-capita</td> <td class="markdown">the LQ family — compositional, not absolute</td></tr> <tr class="markdown"><td class="markdown">Monoculture or a diverse mix, and is that changing?</td> <td class="markdown">Within-group dominance (entropy/evenness)</td> <td class="markdown">the LQ family — representation, not internal concentration</td></tr></tbody>',Rt,ge,_a='<a href="#4-the-area-hierarchy-plr--bzr--pgr--bezirk">4. The area hierarchy: PLR → BZR → PGR → Bezirk</a>',Ot,Be,ka=`Berlin&#39;s official small-area codes (the LOR system) nest by construction: an 8-digit Planungsraum
(PLR) code&#39;s leading digits literally <em class="markdown">are</em> its coarser parents&#39; codes — 6 digits for
Bezirksregion (BZR), 4 for Prognoseraum (PGR), 2 for Bezirk (borough). Because of this, Offering
Advantage at a coarser scale needs no new geometry — the underlying POI counts are summed up the
code prefix, and the ratio is recomputed from the summed totals
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0024-oa-calculation-modes-area-hierarchy-dominance.md" rel="nofollow" class="markdown">ADR-0024 D2</a>).
Two rules make that roll-up correct, not just convenient — see the
<a href="/gentriduck/reference/area-hierarchy" class="markdown">area hierarchy reference page</a> for the worked example and the full
detail (Hamburg&#39;s non-nesting hierarchy included):`,qt,De,$a=`<li class="markdown"><strong class="markdown">Counts are summed first, and the ratio is formed last — never averaged.</strong> A location quotient
is not the average of its sub-areas&#39; own quotients (this is Simpson&#39;s paradox in miniature); the
underlying counts are added up the hierarchy, then divided.</li> <li class="markdown"><strong class="markdown">The citywide comparison point is the same number at every scale.</strong> It is computed once, from
the finest level, and reused — never recomputed by re-summing across the four levels at once
(which would count each business up to four times over).</li>`,zt,He,xa=`<strong class="markdown">Reading scale as a dial, not a ladder of &quot;better.&quot;</strong> Coarser scales trade resolution for
stability — a larger POI base per area makes the figure less sensitive to a single new or closed
business, but also erases exactly the kind of within-borough variation (an actively-changing Kiez
sitting inside an otherwise stable district) that is the actual point of small-area monitoring:`,Pt,Me,Bt,Ie,Ca=`<strong class="markdown">A real, measured limitation, not a hypothetical one.</strong> The OA-D5 comparison study (§7 below)
found that PLR-vs-BZR rankings for the canonical nested LQ correlate only moderately (pooled
Spearman ρ ≈ 0.66, below the project&#39;s own 0.7 stability threshold, in every year 2009–2026) — so
an area&#39;s <em class="markdown">rank</em> can genuinely shift between the Kiez and district scale. That is disclosed here as
a real finding about the spatial grain of gentrification signals, not swept under the rug: see §7.`,Dt,Se,La=`<strong class="markdown">What&#39;s built today:</strong> PLR and BZR are fully queryable (counts, geometry, and choropleth-ready) —
PLR&#39;s canonical nested-LQ figure is live on the <a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a>
today. PGR and Bezirk values roll up correctly from the same summed counts, and Bezirk has a real
dissolved polygon (built by combining its constituent PLR shapes, with no new data source). The
live map directly below is what actually surfaces a PGR/Bezirk (and BZR) Offering Advantage figure
on a public map for the first time — see the
<a href="/gentriduck/berlin/area" class="markdown">district &amp; area profiles</a> pages for the population and typology-stage counts already
live at these coarser scales.`,Ht,we,Ta='<a href="#see-this-on-your-areas-page">See this on your area&#39;s page</a>',Mt,Ne,Aa=`Rather than a second, citywide copy of this figure, <strong class="markdown">each area&#39;s own Offering Advantage roll-up now
lives on that area&#39;s own canonical page</strong> — where it belongs, next to that area&#39;s demographics,
POI mix, and status trajectory. Every page carries the same <code class="markdown">maup_caveat_required</code> disclosure and
headline/context-only framing described above:`,It,Ee,Ra=`<li class="markdown"><a href="/gentriduck/berlin/area/bezirk" class="markdown">District (Bezirk) profiles</a> — context only, never a Kiez-level claim.</li> <li class="markdown"><a href="/gentriduck/berlin/area/bezirk" class="markdown">Bezirksregion (BZR) profiles</a> — this project&#39;s recommended public headline
scale for anything coarser than a single neighbourhood; reachable by drilling into a district page
above, into one of its Prognoseräume, then that Prognoseraum&#39;s own &quot;Bezirksregionen&quot; table
(BZR/PGR have no standalone list page of their own).</li> <li class="markdown"><a href="/gentriduck/berlin/area/bezirk" class="markdown">Prognoseraum (PGR) profiles</a> — context only, never a Kiez-level claim;
reachable the same way, from a district page&#39;s own &quot;Prognoseräume&quot; table.</li> <li class="markdown">The canonical nested-LQ figure at Kiez (PLR) grain is already live on the
<a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a> and on
<a href="/gentriduck/berlin/area" class="markdown">every neighbourhood&#39;s own page</a>.</li>`,St,Qe,Oa=`Pick a district above, then drill down into one of its Bezirksregionen or Prognoseräume, to see its
own "Offering Advantage across the area hierarchy" section — the same figure this page used to show
on a single shared map, now shown one area at a time, in context.`,Nt,ye,qa='<a href="#5-within-group-dominance-monoculture-or-a-mix">5. Within-group dominance: monoculture, or a mix?</a>',Et,je,za=`A separate question from Offering Advantage entirely: <strong class="markdown">within a group of businesses, is one type
dominating, or is the mix diverse?</strong> (&quot;Are fast-food places crowding out sit-down restaurants
within gastronomy?&quot;) This needs its own model, computed only for a curated set of business groups
where a within-group read is theoretically meaningful — never blended into the LQ, and never
summed into one cross-domain score
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0024-oa-calculation-modes-area-hierarchy-dominance.md" rel="nofollow" class="markdown">ADR-0024 D3</a>).`,Qt,Ge,Pa=`Four figures, all standard diversity/concentration indices borrowed from ecology and economics for
their math only, not their usual connotation (see the ethics note below):`,jt,Fe,Ba=`<li class="markdown"><strong class="markdown">HHI</strong> (Herfindahl-Hirschman Index) — the sum of each type&#39;s squared share; higher means more
concentrated in one type.</li> <li class="markdown"><strong class="markdown">Top-share</strong> — the largest single type&#39;s share of the group.</li> <li class="markdown"><strong class="markdown">Entropy</strong> — how unpredictable the mix is (higher = more even).</li> <li class="markdown"><strong class="markdown">Evenness</strong> — entropy normalized for how many types exist in the group, so groups of different
sizes are comparable.</li>`,Gt,Ke,Da='<strong class="markdown">Which business groups this covers, and which it deliberately doesn&#39;t:</strong>',Ft,We,Ha='<thead class="markdown"><tr class="markdown"><th class="markdown">Group</th> <th class="markdown">In / Out</th> <th class="markdown">Why</th></tr></thead> <tbody class="markdown"><tr class="markdown"><td class="markdown">Gastronomy (Café / Restaurant / Fast Food)</td> <td class="markdown"><strong class="markdown">In</strong>, category grain</td> <td class="markdown">The canonical artisanal / &quot;third-wave&quot; consumption signal (Zukin 2009)</td></tr> <tr class="markdown"><td class="markdown">Retail (12 categories)</td> <td class="markdown"><strong class="markdown">In</strong>, category grain only</td> <td class="markdown">A headline retail-succession indicator (Lees, Slater &amp; Wyly 2008); type grain would fragment too finely to read as a stable mix</td></tr> <tr class="markdown"><td class="markdown">Entertainment (Bar / Nightlife / Culture / Leisure)</td> <td class="markdown"><strong class="markdown">In</strong>, category grain</td> <td class="markdown">Cultural-consumption nightlife economy (Ley 1996)</td></tr> <tr class="markdown"><td class="markdown">Wellness / fitness (curated cross-domain group: Beauty, Massage, Fitness Center, Martial Arts, Sauna)</td> <td class="markdown"><strong class="markdown">In</strong>, a specifically curated subset</td> <td class="markdown">The canonical Lees/Slater/Wyly (2008) wellness signal spans two of this project&#39;s domains (Services and Sports and Recreation) — this group pools exactly that subset so the signal isn&#39;t half-measured</td></tr> <tr class="markdown"><td class="markdown">Cuisine-typed Restaurant dominance (Asian, German, Greek, Indian, Italian, Turkish, etc.)</td> <td class="markdown"><strong class="markdown">Computed, internal study only — never shown on this page or any public surface</strong></td> <td class="markdown">See the anti-stigma note below</td></tr> <tr class="markdown"><td class="markdown">Coworking / &quot;Hipster&quot; spaces</td> <td class="markdown"><strong class="markdown">Out of dominance</strong>, deliberately</td> <td class="markdown">A single-type category — a within-group mix measure is mathematically degenerate with only one member; this signal is still tracked, just via its own Offering Advantage figure, not dominance</td></tr> <tr class="markdown"><td class="markdown">Vacancy / Leerstand</td> <td class="markdown"><strong class="markdown">Out</strong></td> <td class="markdown">Also a single category — its signal is the domain-level Offering Advantage and its change over time, already covered elsewhere on this site</td></tr> <tr class="markdown"><td class="markdown">Mobility, Public Service, Religion, Office, Public Space</td> <td class="markdown"><strong class="markdown">Out</strong></td> <td class="markdown">Incumbent-serving infrastructure with no succession signal — a concentration of bus stops or churches says nothing about gentrification</td></tr> <tr class="markdown"><td class="markdown">Tourism</td> <td class="markdown"><strong class="markdown">Out of the gentrification-dominance model</strong></td> <td class="markdown">Concentration here measures <em class="markdown">touristification</em>, a related but analytically distinct process from classic invasion-succession gentrification</td></tr></tbody>',Kt,Ze,Wt,Ue,Zt,Ve,Ut,Ye,Vt,ve,Ma='<a href="#see-this-on-your-areas-page-1">See this on your area&#39;s page</a>',Yt,Xe,Ia=`Rather than a second, citywide copy of this ranking, <strong class="markdown">within-group dominance now lives on each
area&#39;s own canonical page</strong> — where it can be read alongside that area&#39;s own status/dynamism
trajectory, per the sign-blindness warning above. Every relocated table keeps the same binding
conditions: public-safe groups only (the cuisine-typed group is barred from every public page, this
one included), sign-blind co-presentation of the leading type, and suppressed-but-disclosed thin
cells:`,Xt,Je,Sa=`<li class="markdown"><a href="/gentriduck/berlin/area" class="markdown">Neighbourhood (PLR) profiles</a> — this area&#39;s own dominance figures, across all four
public-safe groups.</li> <li class="markdown"><a href="/gentriduck/berlin/area/bezirk" class="markdown">District (Bezirk)</a>, <a href="/gentriduck/berlin/area/bezirk" class="markdown">Bezirksregion (BZR)</a>, and
<a href="/gentriduck/berlin/area/bezirk" class="markdown">Prognoseraum (PGR)</a> profiles — a ranked table of this area&#39;s own constituent
neighbourhoods (no district/BZR/PGR-level dominance figure exists to show instead — see the note
above). BZR/PGR pages have no standalone list page of their own; reach them by drilling into a
district page above, into one of its Prognoseräume, then that Prognoseraum&#39;s own &quot;Bezirksregionen&quot;
table.</li> <li class="markdown"><a href="/gentriduck/berlin/area/ortsteil" class="markdown">Ortsteil profiles</a> — the same ranked table, joined through the
dominant-overlap crosswalk (see the <a href="/gentriduck/reference/area-hierarchy" class="markdown">area-hierarchy reference</a>).</li>`,Jt,et,Na='Pick any area above to see its own "Within-group dominance" section.',ea,be,Ea='<a href="#6-what-this-does-not-do">6. What this does NOT do</a>',ta,tt,Qa=`<li class="markdown"><strong class="markdown">It does not add a new predictor to the governed index.</strong> Every method, scale, and dominance
figure on this page is a <em class="markdown">disclosure/study layer</em> — the <a href="/gentriduck/methodology" class="markdown">governed index</a> still uses
exactly the same faithful nested-LQ Offering Advantage input it always has (§2/§3 of that page);
nothing here changes an index weight, a normalization, or an indicator definition.</li> <li class="markdown"><strong class="markdown">It does not predict which neighbourhood will gentrify next.</strong> Every figure here is descriptive
of the current or historical commercial mix — none of it is validated as, or intended to be used
as, a forward-looking targeting tool.</li> <li class="markdown"><strong class="markdown">It does not say anything about any individual business, household, or building.</strong> Every number
is a small-area aggregate, same ecological-fallacy discipline as the rest of this site
(see <a href="/gentriduck/methodology" class="markdown">methodology §6</a>).</li> <li class="markdown"><strong class="markdown">It does not treat &quot;more methods&quot; as &quot;more proof.&quot;</strong> Only the canonical nested LQ is validated
against the 2018 thesis&#39;s own golden results. The other eight methods are new instruments,
validated by internal consistency and robustness checks (§7), never by agreement with 2018 —
implementing nine methods is not the same claim as nine methods confirming the thesis
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-geo-signoff.md" rel="nofollow" class="markdown">OA-D0 geo sign-off</a>, call-out 3).</li> <li class="markdown"><strong class="markdown">It does not re-score the governed index at PGR/Bezirk grain, even though a live figure now
exists at those scales (on each area&#39;s own page, §4 above).</strong> That figure surfaces the same
already-signed-off nested-LQ Offering Advantage figure, summed up the LOR code prefix — not a
re-derived or re-weighted statistic. See <a href="/gentriduck/methodology" class="markdown">methodology §6</a> for why the governed index
itself is never recomputed at any coarser-than-PLR grain.</li> <li class="markdown"><strong class="markdown">It does not show a live temporal (year-over-year) view of density or per-capita.</strong> Neither
method has a per-cell completeness-contamination safety check built yet (§2&#39;s &quot;Live&quot; note above)
— showing a delta without one would risk reading an OSM-coverage-growth artefact as a real change.
#285 extended OA-D5&#39;s gate to test both methods at the citywide, per-method level (§7): density
passes it, per-capita&#39;s result is indeterminate for now (a data-coverage gap, not a failure) — a
supportive signal for a future per-cell-badged view, not a substitute for one.</li>`,aa,_e,ja='<a href="#7-what-the-comparison-study-found-oa-d5-extended-by-285">7. What the comparison study found (OA-D5, extended by #285)</a>',na,at,Ga=`A dedicated comparison study
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D5-mode-comparison-findings.md" rel="nofollow" class="markdown">full findings</a>)
originally ran the seven relative-family calculation methods against each other and against known
robustness checks; a 2026-07 extension (#285) added <code class="markdown">density</code> and <code class="markdown">per-capita</code> to the cross-mode
correlation and completeness-contamination deliverables — the two remaining methods added to the
mart after the original study ran. The headline results, restated here as static findings, not a
live query:`,oa,nt,Fa=`<li class="markdown"><strong class="markdown">The seven relative-family methods genuinely diverge, and that divergence is informative, not
noise.</strong> At the category level, nested LQ and raw within-group share correlate at only ρ ≈ 0.35
(Spearman) — they really do answer different questions about the same underlying data, exactly as
intended.</li> <li class="markdown"><strong class="markdown">Log-LQ is a perfect rank-preserving rescaling of nested LQ</strong> (ρ = 1.000 at every taxonomy
level, as expected of a monotonic transform) — a check on the arithmetic, not a separate finding.</li> <li class="markdown"><strong class="markdown">Density and per-capita correlate weakly-to-moderately with the relative-LQ family — for
information only, never as a shared-scale claim.</strong> Pooled Spearman rho between density/per-capita
and the seven relative methods ranges from near-zero to ≈0.3 depending on taxonomy level, and
density and per-capita correlate with <em class="markdown">each other</em> at ρ ≈ 0.7–0.8 (unsurprising — both are driven
by the same local POI count numerator). None of this is a validation of one construct against the
other: a dense, populous area can simply happen to also have a typical location quotient, a
coincidence of geography, not agreement between &quot;how over-represented&quot; and &quot;how much commerce.&quot;
This is exactly why §2&#39;s warning above bars ever plotting them on a shared axis or colour scale —
a weak correlation here would otherwise tempt a reader to assume the two questions overlap more
than they do.</li> <li class="markdown"><strong class="markdown">The completeness-contamination gate mostly passed, including — surprisingly — density.</strong> Six of
the seven relative-family methods (including the canonical nested LQ) plus density showed no
meaningful correlation between their year-over-year change and citywide OSM coverage growth (|ρ|
stayed well under the 0.3 gate threshold in every tested case) — meaning a change in these figures
over time is unlikely to just be &quot;OpenStreetMap got more complete.&quot; Density&#39;s pass <strong class="markdown">contradicts</strong>
its own pre-registered &quot;expected to fail&quot; prediction, the same class of surprise raw share and
the binomial z-score already produced in the original run — disclosed here as a genuine result the
data did not confirm, not smoothed over. <strong class="markdown">This citywide pass does not, by itself, authorize a live
year-over-year density figure on this page</strong>: OA-D0 domain sign-off Condition C.2 requires the gate
to PASS <em class="markdown">for that cell</em> (per-area, per-year), a stricter bar than the citywide aggregate #285 tested
— see §6&#39;s &quot;does not&quot; list above.</li> <li class="markdown"><strong class="markdown">Per-capita&#39;s gate result is indeterminate, not failing — too little data to test yet, not a
finding either way.</strong> Berlin&#39;s exact-year population join currently has only one usable
year-over-year transition (2024→2025), so the correlation this test needs is mathematically
undefined, not merely untested. A future EWR ingestion covering the 2021–2023 reference-year gap
would let this run properly. <strong class="markdown">This data-coverage gap is a separate barrier from, and does not
resolve, the denominator-endogeneity caveat in §2 above</strong> — even with more years of data, a
per-capita change over time would still conflate &quot;commerce changed&quot; with &quot;who lives here changed,&quot;
which is why per-capita would need both an eventual gate PASS <em class="markdown">and</em> that caveat addressed before
any live delta view.</li> <li class="markdown"><strong class="markdown">The area-hierarchy roll-up is only proven for the canonical nested LQ so far.</strong> The other eight
methods — including density/per-capita — have never been rolled up through the PLR→BZR→PGR→Bezirk
hierarchy — extending that roll-up to every method is explicitly out of this study&#39;s scope, not a
silent gap. (The live figure now on each Bezirk/BZR/PGR page, §4 above, surfaces exactly the one
method this roll-up IS proven for — nested LQ — never any of the other eight at coarse grain.)</li> <li class="markdown"><strong class="markdown">Only nested LQ is validated against the 2018 thesis&#39;s own computation:</strong> recomputed from open
data, it agrees with the thesis&#39;s own Offering-Advantage values at ρ = 0.84 by domain (0.78 by
category, 0.54 by business type; 2016 snapshot). That is a check that the <em class="markdown">construct</em> is rebuilt
faithfully — not that the thesis&#39;s hypotheses hold: used as a single-number proxy for H1 (social
status is related to the local mix of businesses), a four-domain basket of the same quotient is
significant in the <em class="markdown">opposite</em> direction (see the
<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/epic-e/E1-regression-findings.md" rel="nofollow" class="markdown">E1 regression findings</a>).
The thesis&#39;s own multi-feature test, re-run in the November 2026 re-test, does hold in both
periods (see the <a href="/gentriduck/thesis-recheck" class="markdown">thesis re-check page</a>). The other eight methods, including density/per-capita,
have no 2018 precedent to validate against by design — see §2 above.</li> <li class="markdown"><strong class="markdown">Getis-Ord Gi* remains unavailable, verified directly against the seed registry.</strong> <code class="markdown">seed_oa_calculation_methods.csv</code> has no <code class="markdown">getis_ord</code> row yet — #285 checked this directly rather
than assuming it, per the maintainer&#39;s own &quot;gated on that slice existing&quot; framing. Its ADR
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0025-getis-ord-gistar-esda-mart-handoff.md" rel="nofollow" class="markdown">ADR-0025</a>)
remains status Proposed; adding a Getis-Ord comparison here is left to a future
method-registration ticket once that ADR is accepted and the underlying mart exists.</li>`,ia,ke,Ka='<a href="#8-honest-caveats">8. Honest caveats</a>',ra,ot,Wa=`<li class="markdown"><strong class="markdown">This page is a decoder, not a new finding.</strong> Every methodology claim above restates an
already-signed-off document (linked inline); nothing here is a new statistical result — including
the live nine-methods table, which surfaces already-governed values, not new computations, and the
OA-across-scales/within-group-dominance figures now relocated onto each area&#39;s own page (#298,
I21-d), which are the same relocation, not a new computation either.</li> <li class="markdown"><strong class="markdown">The live/relocated sections have their own, narrower scope than the full nine-method/four-scale/
five-group space this page describes.</strong> Concretely: the §2 methods table (still live on this page)
is domain-grain only (no category/type drill-down); the OA-across-scales figure (now on each
Bezirk/BZR/PGR page) covers only the canonical nested LQ (not the other eight methods) — PLR&#39;s own
figure is already live on <a href="/gentriduck/berlin/poi-map" class="markdown">the POI map</a> and on
<a href="/gentriduck/berlin/area" class="markdown">every neighbourhood&#39;s own page</a>; the dominance tables (now on each area&#39;s own page)
cover only the four public-safe groups, never the cuisine-typed group; and density/per-capita are
shown as point-in-time values only, never a year-over-year delta. Each narrowing is explained at
the point it applies, above.</li> <li class="markdown"><strong class="markdown">Nine methods does not mean nine confirmations.</strong> Only the canonical nested location quotient is
backtested against the 2018 thesis; treat every other method as a new, unvalidated-against-2018
instrument (§2, §7).</li> <li class="markdown"><strong class="markdown">Getis-Ord hotspot clustering is not part of this page.</strong> The maintainer&#39;s confirmed scope for
this cluster included a spatial hotspot method (Getis-Ord Gi*), but it needs a new statistical
tooling adoption this project hasn&#39;t yet accepted
(<a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0025-getis-ord-gistar-esda-mart-handoff.md" rel="nofollow" class="markdown">ADR-0025</a>,
status: proposed) — it is held out of the build, and therefore out of this page, until that ADR is
accepted and its own methodology re-clears the R-C1 gate. #285 re-verified this directly against
<code class="markdown">seed_oa_calculation_methods.csv</code> (no <code class="markdown">getis_ord</code> row exists) rather than assuming the gap.</li> <li class="markdown"><strong class="markdown">Density and per-capita are the highest-risk figures on this page</strong>, precisely because they
look the most like ordinary statistics to a lay reader while answering a different question than
Offering Advantage (§2). Read their caveats above before drawing any conclusion from either. #285
rank-correlated both against the relative-LQ family for information (§7) — that correlation is
never a licence to plot them on the same axis or colour scale (§2&#39;s warning), and a passing
completeness-contamination result for density (§7) is a citywide signal, not a per-cell PASS —
it does not, on its own, authorize a live delta view.</li> <li class="markdown"><strong class="markdown">PLR-scale figures remain this project&#39;s most misuse-prone display</strong>, for the same small-sample
reason the base index already flags (see <a href="/gentriduck/methodology" class="markdown">methodology §6</a>) — a single new or closed
business can swing a PLR&#39;s ratio disproportionately. The live nine-methods table above does not
suppress a thin PLR (§2&#39;s own note) — read it alongside this caveat.</li>`,sa,$e,Za='<a href="#9-further-reading">9. Further reading</a>',la,it,Ua=`<li class="markdown"><a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0024-oa-calculation-modes-area-hierarchy-dominance.md" rel="nofollow" class="markdown">ADR-0024</a> — the governing decision record for every method, scale, and the dominance model on this page.</li> <li class="markdown"><a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-geo-signoff.md" rel="nofollow" class="markdown">OA-D0 geo-data-scientist sign-off</a> and <a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D0-domain-signoff.md" rel="nofollow" class="markdown">OA-D0 domain-expert sign-off</a> — the full R-C1 gate this page&#39;s claims are grounded in.</li> <li class="markdown"><a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D3b-zscore-domain-signoff.md" rel="nofollow" class="markdown">OA-D3b z-score domain sign-off</a> and <a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D4-domain-signoff.md" rel="nofollow" class="markdown">OA-D4 dominance domain sign-off</a> — the specific binding conditions this page discharges.</li> <li class="markdown"><a href="https://github.com/dhelweg/gentriduck/blob/main/docs/methodology/OA-D5-mode-comparison-findings.md" rel="nofollow" class="markdown">OA-D5 comparison-study findings</a> — the full cross-mode statistics summarized in §7.</li> <li class="markdown"><a href="https://github.com/dhelweg/gentriduck/blob/main/docs/planning/oa-modes-hierarchy-dominance.md" rel="nofollow" class="markdown">docs/planning/oa-modes-hierarchy-dominance.md</a> — the scoping doc this whole cluster discharges, including the original method survey and pros/cons table.</li> <li class="markdown"><a href="/gentriduck/reference/area-hierarchy" class="markdown">The area-hierarchy reference</a> and <a href="/gentriduck/reference/poi-taxonomy" class="markdown">the POI-taxonomy reference</a> — full drill-downs on the two hierarchies this page&#39;s §4/§5 summarize.</li> <li class="markdown"><a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0017-poi-offering-advantage-revival.md" rel="nofollow" class="markdown">ADR-0017</a> and <a href="https://github.com/dhelweg/gentriduck/blob/main/docs/adr/0018-causal-tiered-poi-selection.md" rel="nofollow" class="markdown">ADR-0018</a> — the base Offering Advantage construct and its curated/faithful split, which this page extends rather than replaces.</li> <li class="markdown"><a href="/gentriduck/methodology" class="markdown">Methodology &amp; data sources</a> — the governed index this page&#39;s methods feed into (unchanged by anything here) and its own honest limitations.</li> <li class="markdown"><a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a> — the canonical nested-LQ method at PLR grain, live since before this page existed.</li> <li class="markdown"><a href="/gentriduck/berlin/area/bezirk" class="markdown">District (Bezirk)</a>, <a href="/gentriduck/berlin/area/bezirk" class="markdown">Bezirksregion (BZR)</a>, and
<a href="/gentriduck/berlin/area/bezirk" class="markdown">Prognoseraum (PGR)</a> profiles (both reachable by drilling into a district page
above, into one of its Prognoseräume, then that Prognoseraum&#39;s own &quot;Bezirksregionen&quot; table),
<a href="/gentriduck/berlin/area/ortsteil" class="markdown">Ortsteil</a>, and <a href="/gentriduck/berlin/area" class="markdown">neighbourhood (PLR)</a> profiles — where the
§4/§5 &quot;see this on your area&#39;s page&quot; links above lead (#298, I21-d).</li>`,da,yt,ma,lt,ca,xe=typeof U<"u"&&U.title&&U.hide_title!==!0&&Sn();function vn(e,i){return typeof U<"u"&&U.title?En:Nn}let vt=vn()($),Ce=typeof U=="object"&&Qn();p=new Rn({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence · reference / rulebook",title:"Offering Advantage — modes, scales & dominance",lede:"Offering Advantage (OA) is not one number. It is a family of measurements along independent axes — which method, at which spatial scale — and the choice of axis changes what a figure means more than any parameter does. This page is the decoder for all of it."}}),y=new Le({props:{status:"info",$$slots:{default:[Fn]},$$scope:{ctx:$}}}),Y=new Le({props:{status:"warning",$$slots:{default:[Kn]},$$scope:{ctx:$}}}),re=new Le({props:{status:"warning",$$slots:{default:[Wn]},$$scope:{ctx:$}}}),fe=new fa({props:{name:"methods_bezirk",title:"District (Bezirk)",defaultValue:"02",$$slots:{default:[Zn]},$$scope:{ctx:$}}}),Te=new fa({props:{name:"methods_domain",title:"POI domain",defaultValue:"Gastronomy",$$slots:{default:[Un]},$$scope:{ctx:$}}}),Ae=new fa({props:{name:"methods_year",title:"Year",defaultValue:"2025",$$slots:{default:[Vn]},$$scope:{ctx:$}}});let ee=$[1]&&hn($),te=$[2]&&un($),ae=$[7]&&fn($),ne=$[5]&&gn($);Re=new Mn({props:{data:$[5],x:"oa_method",y:"oa_value",title:$[2][0].area_name+" — ratio-centred methods, "+$[0].methods_domain.value+", "+$[0].methods_year.value+" (1.0 = citywide average)",yAxisTitle:"Ratio (1.0 = citywide average)",emptySet:"warn",emptyMessage:"No data for this district/domain/year combination."}});let oe=$[6]&&wn($);return Oe=new On({props:{data:$[6],rows:"9",emptySet:"warn",emptyMessage:"No data for this district/domain/year combination.",$$slots:{default:[Yn]},$$scope:{ctx:$}}}),qe=new Le({props:{status:"warning",$$slots:{default:[Xn]},$$scope:{ctx:$}}}),Me=new Le({props:{status:"warning",$$slots:{default:[Jn]},$$scope:{ctx:$}}}),Ze=new Le({props:{status:"warning",$$slots:{default:[eo]},$$scope:{ctx:$}}}),Ue=new Le({props:{status:"warning",$$slots:{default:[to]},$$scope:{ctx:$}}}),Ve=new Le({props:{status:"warning",$$slots:{default:[ao]},$$scope:{ctx:$}}}),Ye=new Le({props:{status:"info",$$slots:{default:[no]},$$scope:{ctx:$}}}),lt=new An({}),{c(){xe&&xe.c(),n=f(),vt.c(),c=k("meta"),o=k("meta"),Ce&&Ce.c(),r=gt(),h=f(),B(p.$$.fragment),l=f(),A=k("p"),A.innerHTML=R,w=f(),B(y.$$.fragment),O=f(),m=k("h2"),m.innerHTML=N,S=f(),H=k("p"),H.innerHTML=j,G=f(),b=k("ul"),b.innerHTML=Z,E=f(),v=k("p"),v.innerHTML=D,V=f(),s=k("h2"),s.innerHTML=I,g=f(),Q=k("p"),Q.innerHTML=se,ce=f(),X=k("table"),X.innerHTML=ue,de=f(),B(Y.$$.fragment),J=f(),B(re.$$.fragment),me=f(),le=k("h3"),le.innerHTML=d,M=f(),he=k("p"),he.innerHTML=wt,st=f(),B(fe.$$.fragment),_t=f(),B(Te.$$.fragment),kt=f(),B(Ae.$$.fragment),$t=f(),ee&&ee.c(),dt=f(),te&&te.c(),mt=f(),ae&&ae.c(),ct=f(),ne&&ne.c(),ht=f(),B(Re.$$.fragment),xt=f(),oe&&oe.c(),ut=f(),B(Oe.$$.fragment),Ct=f(),B(qe.$$.fragment),Lt=f(),pe=k("h2"),pe.innerHTML=ya,Tt=f(),ze=k("p"),ze.innerHTML=va,At=f(),Pe=k("table"),Pe.innerHTML=ba,Rt=f(),ge=k("h2"),ge.innerHTML=_a,Ot=f(),Be=k("p"),Be.innerHTML=ka,qt=f(),De=k("ol"),De.innerHTML=$a,zt=f(),He=k("p"),He.innerHTML=xa,Pt=f(),B(Me.$$.fragment),Bt=f(),Ie=k("p"),Ie.innerHTML=Ca,Dt=f(),Se=k("p"),Se.innerHTML=La,Ht=f(),we=k("h3"),we.innerHTML=Ta,Mt=f(),Ne=k("p"),Ne.innerHTML=Aa,It=f(),Ee=k("ul"),Ee.innerHTML=Ra,St=f(),Qe=k("p"),Qe.textContent=Oa,Nt=f(),ye=k("h2"),ye.innerHTML=qa,Et=f(),je=k("p"),je.innerHTML=za,Qt=f(),Ge=k("p"),Ge.textContent=Pa,jt=f(),Fe=k("ul"),Fe.innerHTML=Ba,Gt=f(),Ke=k("p"),Ke.innerHTML=Da,Ft=f(),We=k("table"),We.innerHTML=Ha,Kt=f(),B(Ze.$$.fragment),Wt=f(),B(Ue.$$.fragment),Zt=f(),B(Ve.$$.fragment),Ut=f(),B(Ye.$$.fragment),Vt=f(),ve=k("h3"),ve.innerHTML=Ma,Yt=f(),Xe=k("p"),Xe.innerHTML=Ia,Xt=f(),Je=k("ul"),Je.innerHTML=Sa,Jt=f(),et=k("p"),et.textContent=Na,ea=f(),be=k("h2"),be.innerHTML=Ea,ta=f(),tt=k("ul"),tt.innerHTML=Qa,aa=f(),_e=k("h2"),_e.innerHTML=ja,na=f(),at=k("p"),at.innerHTML=Ga,oa=f(),nt=k("ul"),nt.innerHTML=Fa,ia=f(),ke=k("h2"),ke.innerHTML=Ka,ra=f(),ot=k("ul"),ot.innerHTML=Wa,sa=f(),$e=k("h2"),$e.innerHTML=Za,la=f(),it=k("ul"),it.innerHTML=Ua,da=f(),yt=k("hr"),ma=f(),B(lt.$$.fragment),this.h()},l(e){xe&&xe.l(e),n=u(e);const i=bn("svelte-2igo1p",document.head);vt.l(i),c=_(i,"META",{name:!0,content:!0}),o=_(i,"META",{name:!0,content:!0}),Ce&&Ce.l(i),r=gt(),i.forEach(t),h=u(e),P(p.$$.fragment,e),l=u(e),A=_(e,"P",{class:!0,"data-svelte-h":!0}),L(A)!=="svelte-43d449"&&(A.innerHTML=R),w=u(e),P(y.$$.fragment,e),O=u(e),m=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(m)!=="svelte-1i1ahmj"&&(m.innerHTML=N),S=u(e),H=_(e,"P",{class:!0,"data-svelte-h":!0}),L(H)!=="svelte-1tmw5fi"&&(H.innerHTML=j),G=u(e),b=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(b)!=="svelte-9p5bcw"&&(b.innerHTML=Z),E=u(e),v=_(e,"P",{class:!0,"data-svelte-h":!0}),L(v)!=="svelte-8k0ehi"&&(v.innerHTML=D),V=u(e),s=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(s)!=="svelte-t6cgg6"&&(s.innerHTML=I),g=u(e),Q=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Q)!=="svelte-132g43n"&&(Q.innerHTML=se),ce=u(e),X=_(e,"TABLE",{class:!0,"data-svelte-h":!0}),L(X)!=="svelte-7eb5dv"&&(X.innerHTML=ue),de=u(e),P(Y.$$.fragment,e),J=u(e),P(re.$$.fragment,e),me=u(e),le=_(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),L(le)!=="svelte-yk6b0s"&&(le.innerHTML=d),M=u(e),he=_(e,"P",{class:!0,"data-svelte-h":!0}),L(he)!=="svelte-1hjlcmg"&&(he.innerHTML=wt),st=u(e),P(fe.$$.fragment,e),_t=u(e),P(Te.$$.fragment,e),kt=u(e),P(Ae.$$.fragment,e),$t=u(e),ee&&ee.l(e),dt=u(e),te&&te.l(e),mt=u(e),ae&&ae.l(e),ct=u(e),ne&&ne.l(e),ht=u(e),P(Re.$$.fragment,e),xt=u(e),oe&&oe.l(e),ut=u(e),P(Oe.$$.fragment,e),Ct=u(e),P(qe.$$.fragment,e),Lt=u(e),pe=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(pe)!=="svelte-3v5y5r"&&(pe.innerHTML=ya),Tt=u(e),ze=_(e,"P",{class:!0,"data-svelte-h":!0}),L(ze)!=="svelte-10m1jap"&&(ze.innerHTML=va),At=u(e),Pe=_(e,"TABLE",{class:!0,"data-svelte-h":!0}),L(Pe)!=="svelte-91ugl3"&&(Pe.innerHTML=ba),Rt=u(e),ge=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(ge)!=="svelte-xk5htz"&&(ge.innerHTML=_a),Ot=u(e),Be=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Be)!=="svelte-yb9tvu"&&(Be.innerHTML=ka),qt=u(e),De=_(e,"OL",{class:!0,"data-svelte-h":!0}),L(De)!=="svelte-12w2dtu"&&(De.innerHTML=$a),zt=u(e),He=_(e,"P",{class:!0,"data-svelte-h":!0}),L(He)!=="svelte-5vgod6"&&(He.innerHTML=xa),Pt=u(e),P(Me.$$.fragment,e),Bt=u(e),Ie=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Ie)!=="svelte-1acv0mo"&&(Ie.innerHTML=Ca),Dt=u(e),Se=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Se)!=="svelte-1ff2iy5"&&(Se.innerHTML=La),Ht=u(e),we=_(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),L(we)!=="svelte-ii3vbz"&&(we.innerHTML=Ta),Mt=u(e),Ne=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Ne)!=="svelte-lv7mx2"&&(Ne.innerHTML=Aa),It=u(e),Ee=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(Ee)!=="svelte-1w7h0qi"&&(Ee.innerHTML=Ra),St=u(e),Qe=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Qe)!=="svelte-1drx90v"&&(Qe.textContent=Oa),Nt=u(e),ye=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(ye)!=="svelte-42ie3g"&&(ye.innerHTML=qa),Et=u(e),je=_(e,"P",{class:!0,"data-svelte-h":!0}),L(je)!=="svelte-18mnwm6"&&(je.innerHTML=za),Qt=u(e),Ge=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Ge)!=="svelte-1c78tz6"&&(Ge.textContent=Pa),jt=u(e),Fe=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(Fe)!=="svelte-vjjehx"&&(Fe.innerHTML=Ba),Gt=u(e),Ke=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Ke)!=="svelte-1wuukbl"&&(Ke.innerHTML=Da),Ft=u(e),We=_(e,"TABLE",{class:!0,"data-svelte-h":!0}),L(We)!=="svelte-1fkcctj"&&(We.innerHTML=Ha),Kt=u(e),P(Ze.$$.fragment,e),Wt=u(e),P(Ue.$$.fragment,e),Zt=u(e),P(Ve.$$.fragment,e),Ut=u(e),P(Ye.$$.fragment,e),Vt=u(e),ve=_(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),L(ve)!=="svelte-nhs56v"&&(ve.innerHTML=Ma),Yt=u(e),Xe=_(e,"P",{class:!0,"data-svelte-h":!0}),L(Xe)!=="svelte-cm65i3"&&(Xe.innerHTML=Ia),Xt=u(e),Je=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(Je)!=="svelte-1fgrhor"&&(Je.innerHTML=Sa),Jt=u(e),et=_(e,"P",{class:!0,"data-svelte-h":!0}),L(et)!=="svelte-iaz5cn"&&(et.textContent=Na),ea=u(e),be=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(be)!=="svelte-1u0irdl"&&(be.innerHTML=Ea),ta=u(e),tt=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(tt)!=="svelte-aj13d0"&&(tt.innerHTML=Qa),aa=u(e),_e=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(_e)!=="svelte-12az62x"&&(_e.innerHTML=ja),na=u(e),at=_(e,"P",{class:!0,"data-svelte-h":!0}),L(at)!=="svelte-sps8bl"&&(at.innerHTML=Ga),oa=u(e),nt=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(nt)!=="svelte-1duroll"&&(nt.innerHTML=Fa),ia=u(e),ke=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L(ke)!=="svelte-rti6gg"&&(ke.innerHTML=Ka),ra=u(e),ot=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(ot)!=="svelte-1irk067"&&(ot.innerHTML=Wa),sa=u(e),$e=_(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),L($e)!=="svelte-eat9dd"&&($e.innerHTML=Za),la=u(e),it=_(e,"UL",{class:!0,"data-svelte-h":!0}),L(it)!=="svelte-173bfh0"&&(it.innerHTML=Ua),da=u(e),yt=_(e,"HR",{class:!0}),ma=u(e),P(lt.$$.fragment,e),this.h()},h(){x(c,"name","twitter:card"),x(c,"content","summary_large_image"),x(o,"name","twitter:site"),x(o,"content","@evidence_dev"),x(A,"class","markdown"),x(m,"class","markdown"),x(m,"id","1-why-oa-is-a-family-not-a-number"),x(H,"class","markdown"),x(b,"class","markdown"),x(v,"class","markdown"),x(s,"class","markdown"),x(s,"id","2-the-nine-calculation-methods"),x(Q,"class","markdown"),x(X,"class","markdown"),x(le,"class","markdown"),x(le,"id","live-the-nine-methods-for-one-kiez-at-a-time"),x(he,"class","markdown"),x(pe,"class","markdown"),x(pe,"id","3-which-mode-answers-which-question"),x(ze,"class","markdown"),x(Pe,"class","markdown"),x(ge,"class","markdown"),x(ge,"id","4-the-area-hierarchy-plr--bzr--pgr--bezirk"),x(Be,"class","markdown"),x(De,"class","markdown"),x(He,"class","markdown"),x(Ie,"class","markdown"),x(Se,"class","markdown"),x(we,"class","markdown"),x(we,"id","see-this-on-your-areas-page"),x(Ne,"class","markdown"),x(Ee,"class","markdown"),x(Qe,"class","markdown"),x(ye,"class","markdown"),x(ye,"id","5-within-group-dominance-monoculture-or-a-mix"),x(je,"class","markdown"),x(Ge,"class","markdown"),x(Fe,"class","markdown"),x(Ke,"class","markdown"),x(We,"class","markdown"),x(ve,"class","markdown"),x(ve,"id","see-this-on-your-areas-page-1"),x(Xe,"class","markdown"),x(Je,"class","markdown"),x(et,"class","markdown"),x(be,"class","markdown"),x(be,"id","6-what-this-does-not-do"),x(tt,"class","markdown"),x(_e,"class","markdown"),x(_e,"id","7-what-the-comparison-study-found-oa-d5-extended-by-285"),x(at,"class","markdown"),x(nt,"class","markdown"),x(ke,"class","markdown"),x(ke,"id","8-honest-caveats"),x(ot,"class","markdown"),x($e,"class","markdown"),x($e,"id","9-further-reading"),x(it,"class","markdown"),x(yt,"class","markdown")},m(e,i){xe&&xe.m(e,i),a(e,n,i),vt.m(document.head,null),ua(document.head,c),ua(document.head,o),Ce&&Ce.m(document.head,null),ua(document.head,r),a(e,h,i),z(p,e,i),a(e,l,i),a(e,A,i),a(e,w,i),z(y,e,i),a(e,O,i),a(e,m,i),a(e,S,i),a(e,H,i),a(e,G,i),a(e,b,i),a(e,E,i),a(e,v,i),a(e,V,i),a(e,s,i),a(e,g,i),a(e,Q,i),a(e,ce,i),a(e,X,i),a(e,de,i),z(Y,e,i),a(e,J,i),z(re,e,i),a(e,me,i),a(e,le,i),a(e,M,i),a(e,he,i),a(e,st,i),z(fe,e,i),a(e,_t,i),z(Te,e,i),a(e,kt,i),z(Ae,e,i),a(e,$t,i),ee&&ee.m(e,i),a(e,dt,i),te&&te.m(e,i),a(e,mt,i),ae&&ae.m(e,i),a(e,ct,i),ne&&ne.m(e,i),a(e,ht,i),z(Re,e,i),a(e,xt,i),oe&&oe.m(e,i),a(e,ut,i),z(Oe,e,i),a(e,Ct,i),z(qe,e,i),a(e,Lt,i),a(e,pe,i),a(e,Tt,i),a(e,ze,i),a(e,At,i),a(e,Pe,i),a(e,Rt,i),a(e,ge,i),a(e,Ot,i),a(e,Be,i),a(e,qt,i),a(e,De,i),a(e,zt,i),a(e,He,i),a(e,Pt,i),z(Me,e,i),a(e,Bt,i),a(e,Ie,i),a(e,Dt,i),a(e,Se,i),a(e,Ht,i),a(e,we,i),a(e,Mt,i),a(e,Ne,i),a(e,It,i),a(e,Ee,i),a(e,St,i),a(e,Qe,i),a(e,Nt,i),a(e,ye,i),a(e,Et,i),a(e,je,i),a(e,Qt,i),a(e,Ge,i),a(e,jt,i),a(e,Fe,i),a(e,Gt,i),a(e,Ke,i),a(e,Ft,i),a(e,We,i),a(e,Kt,i),z(Ze,e,i),a(e,Wt,i),z(Ue,e,i),a(e,Zt,i),z(Ve,e,i),a(e,Ut,i),z(Ye,e,i),a(e,Vt,i),a(e,ve,i),a(e,Yt,i),a(e,Xe,i),a(e,Xt,i),a(e,Je,i),a(e,Jt,i),a(e,et,i),a(e,ea,i),a(e,be,i),a(e,ta,i),a(e,tt,i),a(e,aa,i),a(e,_e,i),a(e,na,i),a(e,at,i),a(e,oa,i),a(e,nt,i),a(e,ia,i),a(e,ke,i),a(e,ra,i),a(e,ot,i),a(e,sa,i),a(e,$e,i),a(e,la,i),a(e,it,i),a(e,da,i),a(e,yt,i),a(e,ma,i),z(lt,e,i),ca=!0},p(e,i){typeof U<"u"&&U.title&&U.hide_title!==!0&&xe.p(e,i),vt.p(e,i),typeof U=="object"&&Ce.p(e,i);const Va={};i[1]&512&&(Va.$$scope={dirty:i,ctx:e}),y.$set(Va);const Ya={};i[1]&512&&(Ya.$$scope={dirty:i,ctx:e}),Y.$set(Ya);const Xa={};i[1]&512&&(Xa.$$scope={dirty:i,ctx:e}),re.$set(Xa);const Ja={};i[1]&512&&(Ja.$$scope={dirty:i,ctx:e}),fe.$set(Ja);const en={};i[1]&512&&(en.$$scope={dirty:i,ctx:e}),Te.$set(en);const tn={};i[1]&512&&(tn.$$scope={dirty:i,ctx:e}),Ae.$set(tn),e[1]?ee?(ee.p(e,i),i[0]&2&&C(ee,1)):(ee=hn(e),ee.c(),C(ee,1),ee.m(dt.parentNode,dt)):ee&&(pt(),T(ee,1,1,()=>{ee=null}),ft()),e[2]?te?(te.p(e,i),i[0]&4&&C(te,1)):(te=un(e),te.c(),C(te,1),te.m(mt.parentNode,mt)):te&&(pt(),T(te,1,1,()=>{te=null}),ft()),e[7]?ae?(ae.p(e,i),i[0]&128&&C(ae,1)):(ae=fn(e),ae.c(),C(ae,1),ae.m(ct.parentNode,ct)):ae&&(pt(),T(ae,1,1,()=>{ae=null}),ft()),e[5]?ne?(ne.p(e,i),i[0]&32&&C(ne,1)):(ne=gn(e),ne.c(),C(ne,1),ne.m(ht.parentNode,ht)):ne&&(pt(),T(ne,1,1,()=>{ne=null}),ft());const ga={};i[0]&32&&(ga.data=e[5]),i[0]&5&&(ga.title=e[2][0].area_name+" — ratio-centred methods, "+e[0].methods_domain.value+", "+e[0].methods_year.value+" (1.0 = citywide average)"),Re.$set(ga),e[6]?oe?(oe.p(e,i),i[0]&64&&C(oe,1)):(oe=wn(e),oe.c(),C(oe,1),oe.m(ut.parentNode,ut)):oe&&(pt(),T(oe,1,1,()=>{oe=null}),ft());const wa={};i[0]&64&&(wa.data=e[6]),i[1]&512&&(wa.$$scope={dirty:i,ctx:e}),Oe.$set(wa);const an={};i[1]&512&&(an.$$scope={dirty:i,ctx:e}),qe.$set(an);const nn={};i[1]&512&&(nn.$$scope={dirty:i,ctx:e}),Me.$set(nn);const on={};i[1]&512&&(on.$$scope={dirty:i,ctx:e}),Ze.$set(on);const rn={};i[1]&512&&(rn.$$scope={dirty:i,ctx:e}),Ue.$set(rn);const sn={};i[1]&512&&(sn.$$scope={dirty:i,ctx:e}),Ve.$set(sn);const ln={};i[1]&512&&(ln.$$scope={dirty:i,ctx:e}),Ye.$set(ln)},i(e){ca||(C(p.$$.fragment,e),C(y.$$.fragment,e),C(Y.$$.fragment,e),C(re.$$.fragment,e),C(fe.$$.fragment,e),C(Te.$$.fragment,e),C(Ae.$$.fragment,e),C(ee),C(te),C(ae),C(ne),C(Re.$$.fragment,e),C(oe),C(Oe.$$.fragment,e),C(qe.$$.fragment,e),C(Me.$$.fragment,e),C(Ze.$$.fragment,e),C(Ue.$$.fragment,e),C(Ve.$$.fragment,e),C(Ye.$$.fragment,e),C(lt.$$.fragment,e),ca=!0)},o(e){T(p.$$.fragment,e),T(y.$$.fragment,e),T(Y.$$.fragment,e),T(re.$$.fragment,e),T(fe.$$.fragment,e),T(Te.$$.fragment,e),T(Ae.$$.fragment,e),T(ee),T(te),T(ae),T(ne),T(Re.$$.fragment,e),T(oe),T(Oe.$$.fragment,e),T(qe.$$.fragment,e),T(Me.$$.fragment,e),T(Ze.$$.fragment,e),T(Ue.$$.fragment,e),T(Ve.$$.fragment,e),T(Ye.$$.fragment,e),T(lt.$$.fragment,e),ca=!1},d(e){e&&(t(n),t(h),t(l),t(A),t(w),t(O),t(m),t(S),t(H),t(G),t(b),t(E),t(v),t(V),t(s),t(g),t(Q),t(ce),t(X),t(de),t(J),t(me),t(le),t(M),t(he),t(st),t(_t),t(kt),t($t),t(dt),t(mt),t(ct),t(ht),t(xt),t(ut),t(Ct),t(Lt),t(pe),t(Tt),t(ze),t(At),t(Pe),t(Rt),t(ge),t(Ot),t(Be),t(qt),t(De),t(zt),t(He),t(Pt),t(Bt),t(Ie),t(Dt),t(Se),t(Ht),t(we),t(Mt),t(Ne),t(It),t(Ee),t(St),t(Qe),t(Nt),t(ye),t(Et),t(je),t(Qt),t(Ge),t(jt),t(Fe),t(Gt),t(Ke),t(Ft),t(We),t(Kt),t(Wt),t(Zt),t(Ut),t(Vt),t(ve),t(Yt),t(Xe),t(Xt),t(Je),t(Jt),t(et),t(ea),t(be),t(ta),t(tt),t(aa),t(_e),t(na),t(at),t(oa),t(nt),t(ia),t(ke),t(ra),t(ot),t(sa),t($e),t(la),t(it),t(da),t(yt),t(ma)),xe&&xe.d(e),vt.d(e),t(c),t(o),Ce&&Ce.d(e),t(r),q(p,e),q(y,e),q(Y,e),q(re,e),q(fe,e),q(Te,e),q(Ae,e),ee&&ee.d(e),te&&te.d(e),ae&&ae.d(e),ne&&ne.d(e),q(Re,e),oe&&oe.d(e),q(Oe,e),q(qe,e),q(Me,e),q(Ze,e),q(Ue,e),q(Ve,e),q(Ye,e),q(lt,e)}}}const U={title:"Offering Advantage — modes, scales & dominance"};function io($,n,c){let o,r,h,p,l,A;dn($,Hn,M=>c(27,l=M)),dn($,cn,M=>c(32,A=M));let{data:R}=n,{data:w={},customFormattingSettings:y,__db:O,inputs:m}=R;_n(cn,A="49044816a66b34884de382b2d587046f",A);let N=zn(qn(m));kn(N.subscribe(M=>c(0,m=M))),$n(Dn,{getCustomFormats:()=>y.customFormats||[]});const S=(M,he)=>In(O.query,M,{query_name:he});Pn(S),l.params,xn(()=>!0);let H={initialData:void 0,initialError:void 0},j=rt`-- #358 (spec §5): the district's neighbourhoods with a current stage, in the same default order
-- as /berlin/area-detail's browse table (stage_number, then name, then code). Feeds the
-- neighbourhood Dropdown below; the former "negative dynamism first" order is removed.
select area_code, area_name, stage_number, '${m.methods_bezirk.value}' as district_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`,G=`-- #358 (spec §5): the district's neighbourhoods with a current stage, in the same default order
-- as /berlin/area-detail's browse table (stage_number, then name, then code). Feeds the
-- neighbourhood Dropdown below; the former "negative dynamism first" order is removed.
select area_code, area_name, stage_number, '${m.methods_bezirk.value}' as district_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`;w.methods_district_areas_data&&(w.methods_district_areas_data instanceof Error?H.initialError=w.methods_district_areas_data:H.initialData=w.methods_district_areas_data,w.methods_district_areas_columns&&(H.knownColumns=w.methods_district_areas_columns));let b,Z=!1;const E=ha.createReactive({callback:M=>{c(1,b=M)},execFn:S},{id:"methods_district_areas",...H});E(G,{noResolve:j,...H}),globalThis[Symbol.for("methods_district_areas")]={get value(){return b}};let v={initialData:void 0,initialError:void 0},D=rt`-- #358: the reader's pick if it is in this district, otherwise the first area in the default
-- order above -- not a methods-mart concept of its own.
select area_code, area_name
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by (area_code = '${r}') desc, stage_number nulls last, area_name, area_code
limit 1`,V=`-- #358: the reader's pick if it is in this district, otherwise the first area in the default
-- order above -- not a methods-mart concept of its own.
select area_code, area_name
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by (area_code = '${r}') desc, stage_number nulls last, area_name, area_code
limit 1`;w.methods_chosen_area_data&&(w.methods_chosen_area_data instanceof Error?v.initialError=w.methods_chosen_area_data:v.initialData=w.methods_chosen_area_data,w.methods_chosen_area_columns&&(v.knownColumns=w.methods_chosen_area_columns));let s,I=!1;const g=ha.createReactive({callback:M=>{c(2,s=M)},execFn:S},{id:"methods_chosen_area",...v});g(V,{noResolve:D,...v}),globalThis[Symbol.for("methods_chosen_area")]={get value(){return s}};let Q={initialData:void 0,initialError:void 0},se=rt`-- Only the three methods genuinely sharing a unit ("ratio, centred on 1" per the §2 table above)
-- share this chart's axis -- log_lq (log-ratio, centred on 0), share_diff (percentage points),
-- raw_share (proportion), zscore_slq (standardized score), density and percapita (absolute,
-- provision-not-representation) are deliberately excluded here (OA-D0 domain sign-off Condition C /
-- OA-D0 geo sign-off C7 never-blend) -- they appear, correctly unit-labelled, in the table below
-- instead, which is not a chart and therefore has no shared-axis risk.
select oa_method, oa_value
from gentriduck_marts.mart_poi_oa_methods
where city_code = 'BER'
  and area_code = '${s[0].area_code}'
  and poi_domain_h = '${m.methods_domain.value}'
  and snapshot_year = ${m.methods_year.value}
  and oa_method in ('nested_lq', 'global_lq', 'shrunk_lq')
order by oa_method`,ce=`-- Only the three methods genuinely sharing a unit ("ratio, centred on 1" per the §2 table above)
-- share this chart's axis -- log_lq (log-ratio, centred on 0), share_diff (percentage points),
-- raw_share (proportion), zscore_slq (standardized score), density and percapita (absolute,
-- provision-not-representation) are deliberately excluded here (OA-D0 domain sign-off Condition C /
-- OA-D0 geo sign-off C7 never-blend) -- they appear, correctly unit-labelled, in the table below
-- instead, which is not a chart and therefore has no shared-axis risk.
select oa_method, oa_value
from gentriduck_marts.mart_poi_oa_methods
where city_code = 'BER'
  and area_code = '${s[0].area_code}'
  and poi_domain_h = '${m.methods_domain.value}'
  and snapshot_year = ${m.methods_year.value}
  and oa_method in ('nested_lq', 'global_lq', 'shrunk_lq')
order by oa_method`;w.methods_ratio_family_data&&(w.methods_ratio_family_data instanceof Error?Q.initialError=w.methods_ratio_family_data:Q.initialData=w.methods_ratio_family_data,w.methods_ratio_family_columns&&(Q.knownColumns=w.methods_ratio_family_columns));let X,ue=!1;const de=ha.createReactive({callback:M=>{c(5,X=M)},execFn:S},{id:"methods_ratio_family",...Q});de(ce,{noResolve:se,...Q}),globalThis[Symbol.for("methods_ratio_family")]={get value(){return X}};let Y={initialData:void 0,initialError:void 0},J=rt`-- Method label/unit/family below are copied VERBATIM from this page's own §2 table -- no new
-- label, unit, or interpretive claim is introduced here (R-C2: this table restates, it does not
-- decide). sort_order matches §2's own row order.
select
    meta.method_label,
    meta.unit,
    meta.family,
    m.oa_value,
    meta.golden_note
from gentriduck_marts.mart_poi_oa_methods as m
join (
    values
        ('nested_lq', 'Nested LQ (canonical)', 'ratio, centred on 1', 'Ratio family', 'Yes — the sole 2018-golden-anchored method', 1),
        ('global_lq', 'Global (city-relative) LQ', 'ratio, centred on 1', 'Ratio family', 'No — new instrument', 2),
        ('log_lq', 'Log-LQ', 'log-ratio, centred on 0', 'Ratio family (rescaled)', 'No — a rescaling of the nested LQ', 3),
        ('shrunk_lq', 'Shrunk-LQ (empirical Bayes)', 'ratio, centred on 1 (shrunk)', 'Ratio family', 'No — a small-sample-corrected variant', 4),
        ('share_diff', 'Share-diff (shift-share)', 'percentage points', 'Magnitude family', 'No — new instrument', 5),
        ('raw_share', 'Raw within-group share', 'proportion 0–1', 'Composition family', 'No — pure local composition', 6),
        ('zscore_slq', 'Binomial z-score (SLQ)', 'standardized score, centred on 0', 'Significance family', 'No — a significance reading of the same ratio', 7),
        ('density', 'POI density', 'POIs per km²', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/centrality)', 8),
        ('percapita', 'POIs per 1,000 residents', 'POIs per 1,000 residents', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/exposure)', 9)
) as meta(oa_method, method_label, unit, family, golden_note, sort_order)
    on meta.oa_method = m.oa_method
where m.city_code = 'BER'
  and m.area_code = '${s[0].area_code}'
  and m.poi_domain_h = '${m.methods_domain.value}'
  and m.snapshot_year = ${m.methods_year.value}
order by meta.sort_order`,re=`-- Method label/unit/family below are copied VERBATIM from this page's own §2 table -- no new
-- label, unit, or interpretive claim is introduced here (R-C2: this table restates, it does not
-- decide). sort_order matches §2's own row order.
select
    meta.method_label,
    meta.unit,
    meta.family,
    m.oa_value,
    meta.golden_note
from gentriduck_marts.mart_poi_oa_methods as m
join (
    values
        ('nested_lq', 'Nested LQ (canonical)', 'ratio, centred on 1', 'Ratio family', 'Yes — the sole 2018-golden-anchored method', 1),
        ('global_lq', 'Global (city-relative) LQ', 'ratio, centred on 1', 'Ratio family', 'No — new instrument', 2),
        ('log_lq', 'Log-LQ', 'log-ratio, centred on 0', 'Ratio family (rescaled)', 'No — a rescaling of the nested LQ', 3),
        ('shrunk_lq', 'Shrunk-LQ (empirical Bayes)', 'ratio, centred on 1 (shrunk)', 'Ratio family', 'No — a small-sample-corrected variant', 4),
        ('share_diff', 'Share-diff (shift-share)', 'percentage points', 'Magnitude family', 'No — new instrument', 5),
        ('raw_share', 'Raw within-group share', 'proportion 0–1', 'Composition family', 'No — pure local composition', 6),
        ('zscore_slq', 'Binomial z-score (SLQ)', 'standardized score, centred on 0', 'Significance family', 'No — a significance reading of the same ratio', 7),
        ('density', 'POI density', 'POIs per km²', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/centrality)', 8),
        ('percapita', 'POIs per 1,000 residents', 'POIs per 1,000 residents', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/exposure)', 9)
) as meta(oa_method, method_label, unit, family, golden_note, sort_order)
    on meta.oa_method = m.oa_method
where m.city_code = 'BER'
  and m.area_code = '${s[0].area_code}'
  and m.poi_domain_h = '${m.methods_domain.value}'
  and m.snapshot_year = ${m.methods_year.value}
order by meta.sort_order`;w.methods_all_data&&(w.methods_all_data instanceof Error?Y.initialError=w.methods_all_data:Y.initialData=w.methods_all_data,w.methods_all_columns&&(Y.knownColumns=w.methods_all_columns));let me,le=!1;const d=ha.createReactive({callback:M=>{c(6,me=M)},execFn:S},{id:"methods_all",...Y});return d(re,{noResolve:J,...Y}),globalThis[Symbol.for("methods_all")]={get value(){return me}},$.$$set=M=>{"data"in M&&c(8,R=M.data)},$.$$.update=()=>{var M,he,wt,st,fe;$.$$.dirty[0]&256&&c(9,{data:w={},customFormattingSettings:y,__db:O}=R,w),$.$$.dirty[0]&512&&Bn.set(Object.keys(w).length>0),$.$$.dirty[0]&134217728&&l.params,$.$$.dirty[0]&1&&c(11,j=rt`-- #358 (spec §5): the district's neighbourhoods with a current stage, in the same default order
-- as /berlin/area-detail's browse table (stage_number, then name, then code). Feeds the
-- neighbourhood Dropdown below; the former "negative dynamism first" order is removed.
select area_code, area_name, stage_number, '${m.methods_bezirk.value}' as district_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`),$.$$.dirty[0]&1&&c(12,G=`-- #358 (spec §5): the district's neighbourhoods with a current stage, in the same default order
-- as /berlin/area-detail's browse table (stage_number, then name, then code). Feeds the
-- neighbourhood Dropdown below; the former "negative dynamism first" order is removed.
select area_code, area_name, stage_number, '${m.methods_bezirk.value}' as district_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`),$.$$.dirty[0]&15360&&(j||!Z?j||(E(G,{noResolve:j,...H}),c(13,Z=!0)):E(G,{noResolve:j})),$.$$.dirty[0]&1&&c(4,o="methods_area_"+(((M=m.methods_bezirk)==null?void 0:M.value)??"")),$.$$.dirty[0]&17&&c(26,r=String(((he=m[o])==null?void 0:he.value)??"").replaceAll("'","")),$.$$.dirty[0]&67108865&&c(15,D=rt`-- #358: the reader's pick if it is in this district, otherwise the first area in the default
-- order above -- not a methods-mart concept of its own.
select area_code, area_name
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by (area_code = '${r}') desc, stage_number nulls last, area_name, area_code
limit 1`),$.$$.dirty[0]&67108865&&c(16,V=`-- #358: the reader's pick if it is in this district, otherwise the first area in the default
-- order above -- not a methods-mart concept of its own.
select area_code, area_name
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${m.methods_bezirk.value}'
  and stage_number is not null
order by (area_code = '${r}') desc, stage_number nulls last, area_name, area_code
limit 1`),$.$$.dirty[0]&245760&&(D||!I?D||(g(V,{noResolve:D,...v}),c(17,I=!0)):g(V,{noResolve:D})),$.$$.dirty[0]&5&&c(19,se=rt`-- Only the three methods genuinely sharing a unit ("ratio, centred on 1" per the §2 table above)
-- share this chart's axis -- log_lq (log-ratio, centred on 0), share_diff (percentage points),
-- raw_share (proportion), zscore_slq (standardized score), density and percapita (absolute,
-- provision-not-representation) are deliberately excluded here (OA-D0 domain sign-off Condition C /
-- OA-D0 geo sign-off C7 never-blend) -- they appear, correctly unit-labelled, in the table below
-- instead, which is not a chart and therefore has no shared-axis risk.
select oa_method, oa_value
from gentriduck_marts.mart_poi_oa_methods
where city_code = 'BER'
  and area_code = '${s[0].area_code}'
  and poi_domain_h = '${m.methods_domain.value}'
  and snapshot_year = ${m.methods_year.value}
  and oa_method in ('nested_lq', 'global_lq', 'shrunk_lq')
order by oa_method`),$.$$.dirty[0]&5&&c(20,ce=`-- Only the three methods genuinely sharing a unit ("ratio, centred on 1" per the §2 table above)
-- share this chart's axis -- log_lq (log-ratio, centred on 0), share_diff (percentage points),
-- raw_share (proportion), zscore_slq (standardized score), density and percapita (absolute,
-- provision-not-representation) are deliberately excluded here (OA-D0 domain sign-off Condition C /
-- OA-D0 geo sign-off C7 never-blend) -- they appear, correctly unit-labelled, in the table below
-- instead, which is not a chart and therefore has no shared-axis risk.
select oa_method, oa_value
from gentriduck_marts.mart_poi_oa_methods
where city_code = 'BER'
  and area_code = '${s[0].area_code}'
  and poi_domain_h = '${m.methods_domain.value}'
  and snapshot_year = ${m.methods_year.value}
  and oa_method in ('nested_lq', 'global_lq', 'shrunk_lq')
order by oa_method`),$.$$.dirty[0]&3932160&&(se||!ue?se||(de(ce,{noResolve:se,...Q}),c(21,ue=!0)):de(ce,{noResolve:se})),$.$$.dirty[0]&5&&c(23,J=rt`-- Method label/unit/family below are copied VERBATIM from this page's own §2 table -- no new
-- label, unit, or interpretive claim is introduced here (R-C2: this table restates, it does not
-- decide). sort_order matches §2's own row order.
select
    meta.method_label,
    meta.unit,
    meta.family,
    m.oa_value,
    meta.golden_note
from gentriduck_marts.mart_poi_oa_methods as m
join (
    values
        ('nested_lq', 'Nested LQ (canonical)', 'ratio, centred on 1', 'Ratio family', 'Yes — the sole 2018-golden-anchored method', 1),
        ('global_lq', 'Global (city-relative) LQ', 'ratio, centred on 1', 'Ratio family', 'No — new instrument', 2),
        ('log_lq', 'Log-LQ', 'log-ratio, centred on 0', 'Ratio family (rescaled)', 'No — a rescaling of the nested LQ', 3),
        ('shrunk_lq', 'Shrunk-LQ (empirical Bayes)', 'ratio, centred on 1 (shrunk)', 'Ratio family', 'No — a small-sample-corrected variant', 4),
        ('share_diff', 'Share-diff (shift-share)', 'percentage points', 'Magnitude family', 'No — new instrument', 5),
        ('raw_share', 'Raw within-group share', 'proportion 0–1', 'Composition family', 'No — pure local composition', 6),
        ('zscore_slq', 'Binomial z-score (SLQ)', 'standardized score, centred on 0', 'Significance family', 'No — a significance reading of the same ratio', 7),
        ('density', 'POI density', 'POIs per km²', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/centrality)', 8),
        ('percapita', 'POIs per 1,000 residents', 'POIs per 1,000 residents', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/exposure)', 9)
) as meta(oa_method, method_label, unit, family, golden_note, sort_order)
    on meta.oa_method = m.oa_method
where m.city_code = 'BER'
  and m.area_code = '${s[0].area_code}'
  and m.poi_domain_h = '${m.methods_domain.value}'
  and m.snapshot_year = ${m.methods_year.value}
order by meta.sort_order`),$.$$.dirty[0]&5&&c(24,re=`-- Method label/unit/family below are copied VERBATIM from this page's own §2 table -- no new
-- label, unit, or interpretive claim is introduced here (R-C2: this table restates, it does not
-- decide). sort_order matches §2's own row order.
select
    meta.method_label,
    meta.unit,
    meta.family,
    m.oa_value,
    meta.golden_note
from gentriduck_marts.mart_poi_oa_methods as m
join (
    values
        ('nested_lq', 'Nested LQ (canonical)', 'ratio, centred on 1', 'Ratio family', 'Yes — the sole 2018-golden-anchored method', 1),
        ('global_lq', 'Global (city-relative) LQ', 'ratio, centred on 1', 'Ratio family', 'No — new instrument', 2),
        ('log_lq', 'Log-LQ', 'log-ratio, centred on 0', 'Ratio family (rescaled)', 'No — a rescaling of the nested LQ', 3),
        ('shrunk_lq', 'Shrunk-LQ (empirical Bayes)', 'ratio, centred on 1 (shrunk)', 'Ratio family', 'No — a small-sample-corrected variant', 4),
        ('share_diff', 'Share-diff (shift-share)', 'percentage points', 'Magnitude family', 'No — new instrument', 5),
        ('raw_share', 'Raw within-group share', 'proportion 0–1', 'Composition family', 'No — pure local composition', 6),
        ('zscore_slq', 'Binomial z-score (SLQ)', 'standardized score, centred on 0', 'Significance family', 'No — a significance reading of the same ratio', 7),
        ('density', 'POI density', 'POIs per km²', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/centrality)', 8),
        ('percapita', 'POIs per 1,000 residents', 'POIs per 1,000 residents', 'Absolute family — NOT a location quotient', 'No — a different construct (provision/exposure)', 9)
) as meta(oa_method, method_label, unit, family, golden_note, sort_order)
    on meta.oa_method = m.oa_method
where m.city_code = 'BER'
  and m.area_code = '${s[0].area_code}'
  and m.poi_domain_h = '${m.methods_domain.value}'
  and m.snapshot_year = ${m.methods_year.value}
order by meta.sort_order`),$.$$.dirty[0]&62914560&&(J||!le?J||(d(re,{noResolve:J,...Y}),c(25,le=!0)):d(re,{noResolve:J})),$.$$.dirty[0]&2&&c(3,h=(wt=b==null?void 0:b[0])==null?void 0:wt.area_code),$.$$.dirty[0]&11&&c(7,p=!!h&&((st=b==null?void 0:b[0])==null?void 0:st.district_code)===((fe=m.methods_bezirk)==null?void 0:fe.value))},[m,b,s,h,o,X,me,p,R,w,H,j,G,Z,v,D,V,I,Q,se,ce,ue,Y,J,re,le,r,l]}class ko extends Ln{constructor(n){super(),Tn(this,n,io,oo,yn,{data:8},null,[-1,-1])}}export{ko as component};
