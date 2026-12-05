import{s as Br,d as _,i as d,a as pe,b as z,c as y,h as Pr,e as E,f as Rt,g as Za,j as C,k as P,l as v,m as q,t as L,n as _r,o as Cr,p as Lr,q as jr,r as Hr,u as V,v as Mr,H as Dr,w as zt}from"../chunks/scheduler.wXRIqz25.js";import{S as Ar,i as Fr,d as $,t as p,a as m,c as re,m as w,b as k,e as R,g as ne}from"../chunks/index.uz5rP6Z2.js";import{A as Nr,P as Ir}from"../chunks/PageTitle.B5TEl8EZ.js";import{A as Or}from"../chunks/AreaDrilldownMap.lxMJWjpo.js";import{F as Ur}from"../chunks/FooterNav.REYSnvqk.js";import{H as Kr}from"../chunks/Hero.C0o6T8tj.js";import{S as Qr}from"../chunks/StageNumberLegend.DOZy85Oa.js";import{D as Pt,C as ia}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{b as _t,w as Wr}from"../chunks/entry.D70xqLjQ.js";import{A as fa}from"../chunks/Alert.B8qUuXfp.js";import{e as Gr,s as Zr,Q as Pe,p as Vr,a as dr,r as cr,C as Jr}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as j}from"../chunks/setTrackProxy.Cyfckp0w.js";import{D as mr,a as ua}from"../chunks/Dropdown.Cne6NDcT.js";import{p as Yr}from"../chunks/stores.B9edxtqY.js";import{Q as Ce}from"../chunks/QueryViewer.JI7xtbep.js";import{B as Lt}from"../chunks/BarChart.m9qzGDhR.js";import{B as Ct}from"../chunks/BigValue.l9yri5qh.js";import{p as Xr}from"../chunks/profile.BW8tN6E9.js";function en(s){var i;let t,r=(B.title??((i=B.og)==null?void 0:i.title))+"",a;return{c(){t=q("h1"),a=L(r),this.h()},l(o){t=E(o,"H1",{class:!0});var c=Za(t);a=C(c,r),c.forEach(_),this.h()},h(){z(t,"class","title")},m(o,c){d(o,t,c),pe(t,a)},p:V,d(o){o&&_(t)}}}function an(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:V,p:V,d:V}}function tn(s){var c;let t,r,a,i,o;return document.title=t=B.title??((c=B.og)==null?void 0:c.title),{c(){r=v(),a=q("meta"),i=v(),o=q("meta"),this.h()},l(l){r=y(l),a=E(l,"META",{property:!0,content:!0}),i=y(l),o=E(l,"META",{name:!0,content:!0}),this.h()},h(){var l,u;z(a,"property","og:title"),z(a,"content",((l=B.og)==null?void 0:l.title)??B.title),z(o,"name","twitter:title"),z(o,"content",((u=B.og)==null?void 0:u.title)??B.title)},m(l,u){d(l,r,u),d(l,a,u),d(l,i,u),d(l,o,u)},p(l,u){var h;u&0&&t!==(t=B.title??((h=B.og)==null?void 0:h.title))&&(document.title=t)},d(l){l&&(_(r),_(a),_(i),_(o))}}}function rn(s){var o,c;let t,r,a=(B.description||((o=B.og)==null?void 0:o.description))&&nn(),i=((c=B.og)==null?void 0:c.image)&&sn();return{c(){a&&a.c(),t=v(),i&&i.c(),r=Rt()},l(l){a&&a.l(l),t=y(l),i&&i.l(l),r=Rt()},m(l,u){a&&a.m(l,u),d(l,t,u),i&&i.m(l,u),d(l,r,u)},p(l,u){var h,T;(B.description||(h=B.og)!=null&&h.description)&&a.p(l,u),(T=B.og)!=null&&T.image&&i.p(l,u)},d(l){l&&(_(t),_(r)),a&&a.d(l),i&&i.d(l)}}}function nn(s){let t,r,a,i,o;return{c(){t=q("meta"),r=v(),a=q("meta"),i=v(),o=q("meta"),this.h()},l(c){t=E(c,"META",{name:!0,content:!0}),r=y(c),a=E(c,"META",{property:!0,content:!0}),i=y(c),o=E(c,"META",{name:!0,content:!0}),this.h()},h(){var c,l,u;z(t,"name","description"),z(t,"content",B.description??((c=B.og)==null?void 0:c.description)),z(a,"property","og:description"),z(a,"content",((l=B.og)==null?void 0:l.description)??B.description),z(o,"name","twitter:description"),z(o,"content",((u=B.og)==null?void 0:u.description)??B.description)},m(c,l){d(c,t,l),d(c,r,l),d(c,a,l),d(c,i,l),d(c,o,l)},p:V,d(c){c&&(_(t),_(r),_(a),_(i),_(o))}}}function sn(s){let t,r,a;return{c(){t=q("meta"),r=v(),a=q("meta"),this.h()},l(i){t=E(i,"META",{property:!0,content:!0}),r=y(i),a=E(i,"META",{name:!0,content:!0}),this.h()},h(){var i,o;z(t,"property","og:image"),z(t,"content",dr((i=B.og)==null?void 0:i.image)),z(a,"name","twitter:image"),z(a,"content",dr((o=B.og)==null?void 0:o.image))},m(i,o){d(i,t,o),d(i,r,o),d(i,a,o)},p:V,d(i){i&&(_(t),_(r),_(a))}}}function ur(s){let t,r;return t=new Ce({props:{queryID:"pgr_name",queryResult:s[0]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&1&&(o.queryResult=a[0]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function fr(s){let t,r;return t=new Ce({props:{queryID:"bezirk_name",queryResult:s[1]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&2&&(o.queryResult=a[1]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function on(s){let t,r="District profile";return{c(){t=q("a"),t.textContent=r,this.h()},l(a){t=E(a,"A",{href:!0,"data-svelte-h":!0}),P(t)!=="svelte-1trtuzf"&&(t.textContent=r),this.h()},h(){z(t,"href","/gentriduck/berlin/area/bezirk")},m(a,i){d(a,t,i)},p:V,d(a){a&&_(t)}}}function ln(s){let t,r=s[1][0].bezirk_name+"",a,i;return{c(){t=q("a"),a=L(r),this.h()},l(o){t=E(o,"A",{href:!0});var c=Za(t);a=C(c,r),c.forEach(_),this.h()},h(){z(t,"href",i="/gentriduck/berlin/area/bezirk/"+s[1][0].bezirk_code)},m(o,c){d(o,t,c),pe(t,a)},p(o,c){c[0]&2&&r!==(r=o[1][0].bezirk_name+"")&&zt(a,r),c[0]&2&&i!==(i="/gentriduck/berlin/area/bezirk/"+o[1][0].bezirk_code)&&z(t,"href",i)},d(o){o&&_(t)}}}function _n(s){let t,r,a="sums and population-weighted averages",i,o,c="methodology page",l;return{c(){t=L("Figures on this page are "),r=q("b"),r.textContent=a,i=L(` of this Prognoseraum's
  neighbourhoods — never a separately re-scored index. See the
  `),o=q("a"),o.textContent=c,l=L(" for why coarse-grain areas are not re-scored."),this.h()},l(u){t=C(u,"Figures on this page are "),r=E(u,"B",{"data-svelte-h":!0}),P(r)!=="svelte-rhlwxq"&&(r.textContent=a),i=C(u,` of this Prognoseraum's
  neighbourhoods — never a separately re-scored index. See the
  `),o=E(u,"A",{href:!0,"data-svelte-h":!0}),P(o)!=="svelte-1l2pw3"&&(o.textContent=c),l=C(u," for why coarse-grain areas are not re-scored."),this.h()},h(){z(o,"href","/gentriduck/methodology")},m(u,h){d(u,t,h),d(u,r,h),d(u,i,h),d(u,o,h),d(u,l,h)},p:V,d(u){u&&(_(t),_(r),_(i),_(o),_(l))}}}function gr(s){let t,r;return t=new Ce({props:{queryID:"stage_mix",queryResult:s[3]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&8&&(o.queryResult=a[3]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function pr(s){let t,r;return t=new Ce({props:{queryID:"stage_mix_summary",queryResult:s[2]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&4&&(o.queryResult=a[2]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function dn(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[mn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[3]&4&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function cn(s){let t,r;return{c(){t=q("p"),r=new Dr(!1),this.h()},l(a){t=E(a,"P",{});var i=Za(t);r=Mr(i,!1),i.forEach(_),this.h()},h(){r.a=null},m(a,i){d(a,t,i),r.m(s[13],t)},p(a,i){i[0]&8192&&r.p(a[13])},i:V,o:V,d(a){a&&_(t)}}}function mn(s){let t;return{c(){t=L("No neighbourhood-stage data available for this area.")},l(r){t=C(r,"No neighbourhood-stage data available for this area.")},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function hr(s){let t,r;return t=new Ce({props:{queryID:"poi_mix",queryResult:s[4]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&16&&(o.queryResult=a[4]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function un(s){let t,r="Context only — never a Kiez-level claim.",a,i,o="Offering Advantage decoder",c;return{c(){t=q("b"),t.textContent=r,a=L(` A Prognoseraum pools several very different
  neighbourhoods into one number; that this area reads as "up-market" or "under-represented" in a
  domain says nothing about any one Kiez inside it. The Bezirksregionen listed further down this
  page sit closer to the neighbourhood grain — the
  `),i=q("a"),i.textContent=o,c=L(` recommends Bezirksregion (BZR) as
  this project's public headline scale for anything coarser than a single neighbourhood.`),this.h()},l(l){t=E(l,"B",{"data-svelte-h":!0}),P(t)!=="svelte-a7l1s8"&&(t.textContent=r),a=C(l,` A Prognoseraum pools several very different
  neighbourhoods into one number; that this area reads as "up-market" or "under-represented" in a
  domain says nothing about any one Kiez inside it. The Bezirksregionen listed further down this
  page sit closer to the neighbourhood grain — the
  `),i=E(l,"A",{href:!0,"data-svelte-h":!0}),P(i)!=="svelte-168mye8"&&(i.textContent=o),c=C(l,` recommends Bezirksregion (BZR) as
  this project's public headline scale for anything coarser than a single neighbourhood.`),this.h()},h(){z(i,"href","/gentriduck/methodology-oa-modes")},m(l,u){d(l,t,u),d(l,a,u),d(l,i,u),d(l,c,u)},p:V,d(l){l&&(_(t),_(a),_(i),_(c))}}}function br(s){let t,r;return t=new Ce({props:{queryID:"oa_arealevel",queryResult:s[5]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&32&&(o.queryResult=a[5]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function yr(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[fn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function fn(s){let t,r="MAUP fragility disclosure (always shown at this grain).",a,i,o="Offering Advantage decoder",c;return{c(){t=q("b"),t.textContent=r,a=L(` PLR-vs-BZR rankings for the
  canonical nested location quotient correlate only moderately (pooled Spearman ρ ≈ 0.66, below this
  project's own 0.7 stability threshold) — this Prognoseraum's apparent rank in a domain can
  genuinely shift depending on the spatial scale read. See the
  `),i=q("a"),i.textContent=o,c=L(" §4/§7 for the full finding."),this.h()},l(l){t=E(l,"B",{"data-svelte-h":!0}),P(t)!=="svelte-1impqbu"&&(t.textContent=r),a=C(l,` PLR-vs-BZR rankings for the
  canonical nested location quotient correlate only moderately (pooled Spearman ρ ≈ 0.66, below this
  project's own 0.7 stability threshold) — this Prognoseraum's apparent rank in a domain can
  genuinely shift depending on the spatial scale read. See the
  `),i=E(l,"A",{href:!0,"data-svelte-h":!0}),P(i)!=="svelte-168mye8"&&(i.textContent=o),c=C(l," §4/§7 for the full finding."),this.h()},h(){z(i,"href","/gentriduck/methodology-oa-modes")},m(l,u){d(l,t,u),d(l,a,u),d(l,i,u),d(l,c,u)},p:V,d(l){l&&(_(t),_(a),_(i),_(c))}}}function gn(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[hn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[3]&4&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function pn(s){let t,r;return t=new Lt({props:{data:s[5],x:"poi_domain_h",y:"pct_vs_baseline",title:"Offering Advantage vs. Berlin average, by domain",yAxisTitle:"% vs. citywide average",swapXY:"true",emptySet:"warn",emptyMessage:"No Offering Advantage data for this Prognoseraum."}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&32&&(o.data=a[5]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function hn(s){let t;return{c(){t=L("No Offering Advantage data for this Prognoseraum.")},l(r){t=C(r,"No Offering Advantage data for this Prognoseraum.")},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function vr(s){let t,r;return t=new fa({props:{status:"info",$$slots:{default:[bn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function bn(s){let t;return{c(){t=L(`Domain(s) with too few mapped places to compute a stable ratio at this grain are omitted from the
  chart above ("too thinly observed to characterize", never "commercially dead") — this rarely
  triggers at PGR grain, since coarser levels pool far more POIs per area than a single
  neighbourhood.`)},l(r){t=C(r,`Domain(s) with too few mapped places to compute a stable ratio at this grain are omitted from the
  chart above ("too thinly observed to characterize", never "commercially dead") — this rarely
  triggers at PGR grain, since coarser levels pool far more POIs per area than a single
  neighbourhood.`)},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function yn(s){let t,r="Dominance is sign-blind",a,i,o="Offering Advantage decoder",c;return{c(){t=q("b"),t.textContent=r,a=L(` — a high concentration figure says only that a group's mix is
  concentrated in the named leading type, never whether that is an up-market or down-market shift.
  Read it alongside each neighbourhood's own status/dynamism trajectory. Cuisine-typed dominance is
  barred from this table (public-safe groups only); see the
  `),i=q("a"),i.textContent=o,c=L(" §5 for the full ethics note."),this.h()},l(l){t=E(l,"B",{"data-svelte-h":!0}),P(t)!=="svelte-1m1shgn"&&(t.textContent=r),a=C(l,` — a high concentration figure says only that a group's mix is
  concentrated in the named leading type, never whether that is an up-market or down-market shift.
  Read it alongside each neighbourhood's own status/dynamism trajectory. Cuisine-typed dominance is
  barred from this table (public-safe groups only); see the
  `),i=E(l,"A",{href:!0,"data-svelte-h":!0}),P(i)!=="svelte-168mye8"&&(i.textContent=o),c=C(l," §5 for the full ethics note."),this.h()},h(){z(i,"href","/gentriduck/methodology-oa-modes")},m(l,u){d(l,t,u),d(l,a,u),d(l,i,u),d(l,c,u)},p:V,d(l){l&&(_(t),_(a),_(i),_(c))}}}function vn(s){let t,r,a,i,o,c,l,u;return t=new ua({props:{value:"gastronomy_category",valueLabel:"Gastronomy (Café / Restaurant / Fast Food)"}}),a=new ua({props:{value:"retail_category",valueLabel:"Retail (12 categories)"}}),o=new ua({props:{value:"entertainment_category",valueLabel:"Entertainment (Bar / Nightlife / Culture / Leisure)"}}),l=new ua({props:{value:"wellness_curated",valueLabel:"Wellness / fitness (curated cross-domain group)"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(o.$$.fragment),c=v(),R(l.$$.fragment)},l(h){k(t.$$.fragment,h),r=y(h),k(a.$$.fragment,h),i=y(h),k(o.$$.fragment,h),c=y(h),k(l.$$.fragment,h)},m(h,T){w(t,h,T),d(h,r,T),w(a,h,T),d(h,i,T),w(o,h,T),d(h,c,T),w(l,h,T),u=!0},p:V,i(h){u||(m(t.$$.fragment,h),m(a.$$.fragment,h),m(o.$$.fragment,h),m(l.$$.fragment,h),u=!0)},o(h){p(t.$$.fragment,h),p(a.$$.fragment,h),p(o.$$.fragment,h),p(l.$$.fragment,h),u=!1},d(h){h&&(_(r),_(i),_(c)),$(t,h),$(a,h),$(o,h),$(l,h)}}}function $n(s){let t,r,a,i,o,c,l,u,h,T,f,H;return t=new ua({props:{value:"2025",valueLabel:"2025"}}),a=new ua({props:{value:"2024",valueLabel:"2024"}}),o=new ua({props:{value:"2023",valueLabel:"2023"}}),l=new ua({props:{value:"2022",valueLabel:"2022"}}),h=new ua({props:{value:"2021",valueLabel:"2021"}}),f=new ua({props:{value:"2020",valueLabel:"2020"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(o.$$.fragment),c=v(),R(l.$$.fragment),u=v(),R(h.$$.fragment),T=v(),R(f.$$.fragment)},l(g){k(t.$$.fragment,g),r=y(g),k(a.$$.fragment,g),i=y(g),k(o.$$.fragment,g),c=y(g),k(l.$$.fragment,g),u=y(g),k(h.$$.fragment,g),T=y(g),k(f.$$.fragment,g)},m(g,x){w(t,g,x),d(g,r,x),w(a,g,x),d(g,i,x),w(o,g,x),d(g,c,x),w(l,g,x),d(g,u,x),w(h,g,x),d(g,T,x),w(f,g,x),H=!0},p:V,i(g){H||(m(t.$$.fragment,g),m(a.$$.fragment,g),m(o.$$.fragment,g),m(l.$$.fragment,g),m(h.$$.fragment,g),m(f.$$.fragment,g),H=!0)},o(g){p(t.$$.fragment,g),p(a.$$.fragment,g),p(o.$$.fragment,g),p(l.$$.fragment,g),p(h.$$.fragment,g),p(f.$$.fragment,g),H=!1},d(g){g&&(_(r),_(i),_(c),_(u),_(T)),$(t,g),$(a,g),$(o,g),$(l,g),$(h,g),$(f,g)}}}function $r(s){let t,r;return t=new Ce({props:{queryID:"dom_suppressed_count",queryResult:s[6]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&64&&(o.queryResult=a[6]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function wn(s){let t,r=(s[6][0]?s[6][0].n_suppressed:0)+"",a,i,o=(s[6][0]?s[6][0].n_suppressed+s[6][0].n_shown:0)+"",c,l,u;return{c(){t=q("b"),a=L(r),i=L(" of "),c=L(o),l=L(" neighbourhoods here are suppressed below as too thinly observed to characterize"),u=L(' — never read that as "commercially dead," only as "too few businesses in this group here to say anything about the mix."')},l(h){t=E(h,"B",{});var T=Za(t);a=C(T,r),i=C(T," of "),c=C(T,o),l=C(T," neighbourhoods here are suppressed below as too thinly observed to characterize"),T.forEach(_),u=C(h,' — never read that as "commercially dead," only as "too few businesses in this group here to say anything about the mix."')},m(h,T){d(h,t,T),pe(t,a),pe(t,i),pe(t,c),pe(t,l),d(h,u,T)},p(h,T){T[0]&64&&r!==(r=(h[6][0]?h[6][0].n_suppressed:0)+"")&&zt(a,r),T[0]&64&&o!==(o=(h[6][0]?h[6][0].n_suppressed+h[6][0].n_shown:0)+"")&&zt(c,o)},d(h){h&&(_(t),_(u))}}}function wr(s){let t,r;return t=new Ce({props:{queryID:"dominance_children",queryResult:s[7]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&128&&(o.queryResult=a[7]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function kn(s){let t,r,a,i,o,c,l,u,h,T,f,H;return t=new ia({props:{id:"area_name",title:"Neighbourhood (PLR)"}}),a=new ia({props:{id:"hhi",title:"HHI (higher = more concentrated)",fmt:"num2"}}),o=new ia({props:{id:"top_share",title:"Top-share",fmt:"pct1"}}),l=new ia({props:{id:"top_child_label",title:"Leading type"}}),h=new ia({props:{id:"n_children",title:"Types in this group here"}}),f=new ia({props:{id:"group_stock_local",title:"Group's total POI count here",fmt:"num0"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(o.$$.fragment),c=v(),R(l.$$.fragment),u=v(),R(h.$$.fragment),T=v(),R(f.$$.fragment)},l(g){k(t.$$.fragment,g),r=y(g),k(a.$$.fragment,g),i=y(g),k(o.$$.fragment,g),c=y(g),k(l.$$.fragment,g),u=y(g),k(h.$$.fragment,g),T=y(g),k(f.$$.fragment,g)},m(g,x){w(t,g,x),d(g,r,x),w(a,g,x),d(g,i,x),w(o,g,x),d(g,c,x),w(l,g,x),d(g,u,x),w(h,g,x),d(g,T,x),w(f,g,x),H=!0},p:V,i(g){H||(m(t.$$.fragment,g),m(a.$$.fragment,g),m(o.$$.fragment,g),m(l.$$.fragment,g),m(h.$$.fragment,g),m(f.$$.fragment,g),H=!0)},o(g){p(t.$$.fragment,g),p(a.$$.fragment,g),p(o.$$.fragment,g),p(l.$$.fragment,g),p(h.$$.fragment,g),p(f.$$.fragment,g),H=!1},d(g){g&&(_(r),_(i),_(c),_(u),_(T)),$(t,g),$(a,g),$(o,g),$(l,g),$(h,g),$(f,g)}}}function kr(s){let t,r;return t=new Ce({props:{queryID:"demographics",queryResult:s[8]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&256&&(o.queryResult=a[8]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Rr(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[Rn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Rn(s){let t;return{c(){t=L(`At least one constituent neighbourhood had a suppressed EWR cell (small-count privacy rule) —
  this area's figures may understate the true total.`)},l(r){t=C(r,`At least one constituent neighbourhood had a suppressed EWR cell (small-count privacy rule) —
  this area's figures may understate the true total.`)},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function zr(s){let t,r;return t=new Ce({props:{queryID:"amenities_current",queryResult:s[9]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&512&&(o.queryResult=a[9]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function xr(s){let t,r;return t=new Ce({props:{queryID:"amenities_table",queryResult:s[10]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&1024&&(o.queryResult=a[10]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function zn(s){let t;return{c(){t=L("No amenity data is available for this area yet.")},l(r){t=C(r,"No amenity data is available for this area yet.")},m(r,a){d(r,t,a)},p:V,d(r){r&&_(t)}}}function xn(s){let t,r,a=s[9][0].snapshot_year+"",i,o;return{c(){t=L("Based on OpenStreetMap tagging as of "),r=q("b"),i=L(a),o=L(`, this Prognoseraum
has the everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},l(c){t=C(c,"Based on OpenStreetMap tagging as of "),r=E(c,"B",{});var l=Za(r);i=C(l,a),l.forEach(_),o=C(c,`, this Prognoseraum
has the everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},m(c,l){d(c,t,l),d(c,r,l),pe(r,i),d(c,o,l)},p(c,l){l[0]&512&&a!==(a=c[9][0].snapshot_year+"")&&zt(i,a)},d(c){c&&(_(t),_(r),_(o))}}}function En(s){let t,r,a,i,o,c;return t=new ia({props:{id:"indicator",title:"Infrastructure"}}),a=new ia({props:{id:"area_value",title:"This Prognoseraum"}}),o=new ia({props:{id:"district_value",title:"District total"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(o.$$.fragment)},l(l){k(t.$$.fragment,l),r=y(l),k(a.$$.fragment,l),i=y(l),k(o.$$.fragment,l)},m(l,u){w(t,l,u),d(l,r,u),w(a,l,u),d(l,i,u),w(o,l,u),c=!0},p:V,i(l){c||(m(t.$$.fragment,l),m(a.$$.fragment,l),m(o.$$.fragment,l),c=!0)},o(l){p(t.$$.fragment,l),p(a.$$.fragment,l),p(o.$$.fragment,l),c=!1},d(l){l&&(_(r),_(i)),$(t,l),$(a,l),$(o,l)}}}function qn(s){let t,r,a="0",i,o,c="open-data",l;return{c(){t=L("These figures come from OpenStreetMap tagging, not an official registry. A "),r=q("b"),r.textContent=a,i=L(` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),o=q("a"),o.textContent=c,l=L(` page for
  more on this project's data-completeness caveats generally.`),this.h()},l(u){t=C(u,"These figures come from OpenStreetMap tagging, not an official registry. A "),r=E(u,"B",{"data-svelte-h":!0}),P(r)!=="svelte-12bhsds"&&(r.textContent=a),i=C(u,` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),o=E(u,"A",{href:!0,"data-svelte-h":!0}),P(o)!=="svelte-1jijq3i"&&(o.textContent=c),l=C(u,` page for
  more on this project's data-completeness caveats generally.`),this.h()},h(){z(o,"href","/gentriduck/open-data")},m(u,h){d(u,t,h),d(u,r,h),d(u,i,h),d(u,o,h),d(u,l,h)},p:V,d(u){u&&(_(t),_(r),_(i),_(o),_(l))}}}function Er(s){let t,r;return t=new Ce({props:{queryID:"minimap_areas",queryResult:s[11]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&2048&&(o.queryResult=a[11]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function qr(s){let t,r;return t=new Ce({props:{queryID:"children",queryResult:s[12]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const o={};i[0]&4096&&(o.queryResult=a[12]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Tn(s){let t,r,a,i;return t=new ia({props:{id:"area_name",title:"Bezirksregion"}}),a=new ia({props:{id:"residents_total",title:"Residents",fmt:"num0"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment)},l(o){k(t.$$.fragment,o),r=y(o),k(a.$$.fragment,o)},m(o,c){w(t,o,c),d(o,r,c),w(a,o,c),i=!0},p:V,i(o){i||(m(t.$$.fragment,o),m(a.$$.fragment,o),i=!0)},o(o){p(t.$$.fragment,o),p(a.$$.fragment,o),i=!1},d(o){o&&_(r),$(t,o),$(a,o)}}}function Sn(s){var Gt;let t,r,a,i,o,c,l,u,h,T,f,H,g,x,st,J,b,oa="all districts",aa,ze,ga="full neighbourhood list",ka,Le,je,se,Ra='<a href="#social-status--trajectory">Social status &amp; trajectory</a>',xe,He,Va=`Every neighbourhood (Planungsraum) in this Prognoseraum is individually classified into one of six
gentrification stages (see <a href="/gentriduck/methodology" class="markdown">methodology</a>). This page reports the <strong class="markdown">distribution</strong> of
those neighbourhood-level stages — never a single re-scored index value for the Prognoseraum itself,
since averaging ordinal stage codes across such different neighbourhoods would mask exactly the
neighbourhood-to-neighbourhood heterogeneity gentrification tracking depends on (see &quot;Honest
caveats&quot; below).`,Me,he,De,le,_e,la,de,Ae,Ee,ta,qe,Ja='<a href="#commercial-mix--offering-advantage">Commercial mix &amp; Offering Advantage</a>',Fe,ie,za='<a href="#mapped-places">Mapped places</a>',xa,_a,Ne,Ie,oe,Ea='<a href="#offering-advantage-across-the-area-hierarchy">Offering Advantage across the area hierarchy</a>',qa,Oe,Ta,be,ye,te,ce,da,Qa=s[5].some(Tr),ve,me,Sa=`Values shown are the canonical nested location quotient, summed up from constituent
neighbourhoods&#39; counts and re-computed at this grain (never averaged — ADR-0024 D2) — the same
already-published figure this project publishes, not a new statistic. See the
<a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> for the other eight calculation methods and the
full roll-up rule.`,Ba,Te,Ya='<a href="#within-group-dominance">Within-group dominance</a>',Ue,ue,ca,Ke,Pa,Qe,We,$e,we,Ca,ma,Ge,Ze,fe,La=`A high HHI/top-share here says only that a neighbourhood&#39;s mix is concentrated in the named leading
type — never, by itself, whether that concentration is an up-market or down-market signal. Compare
against each neighbourhood&#39;s own status/dynamism trajectory before drawing any conclusion. See the
<a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> for the full dominance methodology.`,ja,Se,Xa='<a href="#people--structure">People &amp; structure</a>',Ve,ke,Re,Ha,Je,Ma,ge,Ye,Xe,Be,et='<a href="#amenities--everyday-infrastructure">Amenities &amp; everyday infrastructure</a>',Da,S,ra,pa,at,ea,tt,Aa,dt,Wa,jt=`This block is a plain inventory, not a recommendation — it never ranks or scores this area against
others, and makes no claim about whether it is a good or bad place to live.`,ct,ha,Ht='<a href="#where-this-area-sits">Where this area sits</a>',mt,rt,Fa,ut,ba,Mt='<a href="#bezirksregionen-in-this-prognoseraum">Bezirksregionen in this Prognoseraum</a>',ft,nt,Na,gt,ya,Dt='<a href="#honest-caveats">Honest caveats</a>',pt,Ia,At=`<li class="markdown"><strong class="markdown">This page never shows a single re-scored gentrification-index value for this Prognoseraum</strong> —
only the distribution of its constituent neighbourhoods&#39; (Planungsräume) own stages. A population-
weighted average of ordinal stage/Dynamik classes would violate this project&#39;s own &quot;never average
ordinal class codes&quot; rule and would describe no actual neighbourhood while masking exactly the
frontier heterogeneity gentrification tracking depends on (see
<code class="markdown">docs/epic-i/I-coarse-index-geo-decision.md</code> / <code class="markdown">docs/epic-i/I-coarse-index-domain-decision.md</code>,
both <strong class="markdown">decline</strong> the coarse-grain point value).</li> <li class="markdown"><strong class="markdown">Offering Advantage and within-group dominance figures on this page describe the whole pooled
Prognoseraum — a district pools several very different neighbourhoods into one number.</strong> See the
<a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> before comparing areas.</li> <li class="markdown">Figures on this page are <strong class="markdown">sums and population-weighted averages</strong> of this Prognoseraum&#39;s
neighbourhoods, never observed at the Prognoseraum level itself. Land value and estimated rent
are only published at the individual-neighbourhood grain — see any neighbourhood&#39;s own page
(linked above) for those figures.</li> <li class="markdown">See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources §6</a> for the full list of project-wide limitations
(ecological fallacy, no displacement measurement, OSM completeness bias, and more).</li>`,ht,va,Ft='<a href="#further-reading">Further reading</a>',bt,Oa,Nt=`See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources</a> for what the index means and why coarser grains are
reported as distributions rather than a re-scored value, <a href="/gentriduck/berlin/area-detail" class="markdown">browse by district</a>
for other areas, or drill into any of this Prognoseraum&#39;s own neighbourhoods above for the full
profile, index, and trajectory.`,yt,it,vt,Ga,$t,$a=typeof B<"u"&&(B.title||((Gt=B.og)==null?void 0:Gt.title))&&B.hide_title!==!0&&en();function Sr(e,n){var ae;return typeof B<"u"&&(B.title||(ae=B.og)!=null&&ae.title)?tn:an}let ot=Sr()(s),wa=typeof B=="object"&&rn(),M=s[0]&&ur(s),D=s[1]&&fr(s);u=new Nr({props:{crumbs:s[15]}}),T=new Ir({props:{title:s[14]}}),H=new Kr({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence",title:(s[0][0]&&s[0][0].area_name)+" — Prognoseraum profile",lede:"Population, composition, and neighbourhood-stage mix for this Prognoseraum, summed and recomputed from its constituent Bezirksregionen — never a re-scored index at this grain."}});function It(e,n){var ae;return(ae=e[1][0])!=null&&ae.bezirk_code?ln:on}let wt=It(s),na=wt(s);Le=new fa({props:{status:"info",$$slots:{default:[_n]},$$scope:{ctx:s}}});let A=s[3]&&gr(s),F=s[2]&&pr(s);const Ot=[cn,dn],Ua=[];function Ut(e,n){return e[13]?0:1}le=Ut(s),_e=Ua[le]=Ot[le](s),de=new Lt({props:{data:s[3],x:"stage",y:"n_areas",title:"Neighbourhoods by stage",swapXY:"true",sort:"false",chartAreaHeight:"300",echartsOptions:{yAxis:{axisLabel:{width:130,overflow:"break",interval:0,hideOverlap:!1}},grid:{left:16,containLabel:!0}}}}),Ee=new Qr({});let N=s[4]&&hr(s);Ne=new Lt({props:{data:s[4],x:"poi_category_h",y:"poi_count",title:"Mapped places by category (latest snapshot)",swapXY:"true"}}),Oe=new fa({props:{status:"warning",$$slots:{default:[un]},$$scope:{ctx:s}}});let I=s[5]&&br(s),Y=s[5][0]&&s[5][0].maup_caveat_required&&yr(s);const Kt=[pn,gn],Ka=[];function Qt(e,n){return e[5].length>0?0:1}te=Qt(s),ce=Ka[te]=Kt[te](s);let X=Qa&&vr(s);ue=new fa({props:{status:"info",$$slots:{default:[yn]},$$scope:{ctx:s}}}),Ke=new mr({props:{name:"dom_group",title:"Business group",defaultValue:"gastronomy_category",$$slots:{default:[vn]},$$scope:{ctx:s}}}),Qe=new mr({props:{name:"dom_year",title:"Year",defaultValue:"2025",$$slots:{default:[$n]},$$scope:{ctx:s}}});let O=s[6]&&$r(s);we=new fa({props:{status:"info",$$slots:{default:[wn]},$$scope:{ctx:s}}});let U=s[7]&&wr(s);Ge=new Pt({props:{data:s[7],rows:"15",link:"area_link",emptySet:"warn",emptyMessage:"No non-suppressed neighbourhoods for this group/year in this Prognoseraum.",$$slots:{default:[kn]},$$scope:{ctx:s}}});let K=s[8]&&kr(s);Re=new Ct({props:{data:s[8],value:"residents_total",title:"Residents (latest EWR year)",fmt:"num0",emptySet:"warn"}}),Je=new Ct({props:{data:s[8],value:"n_plr",title:"Constituent neighbourhoods (Planungsräume)",emptySet:"warn"}}),ge=new Ct({props:{data:s[8],value:"mean_age_years",title:"Mean age (years)",fmt:"num1",emptySet:"warn"}});let ee=s[8]&&s[8][0]&&s[8][0].any_indicator_suppressed&&Rr(s),Q=s[9]&&zr(s),W=s[10]&&xr(s);function Wt(e,n){var ae;return(ae=e[9][0])!=null&&ae.snapshot_year?xn:zn}let kt=Wt(s),sa=kt(s);ea=new Pt({props:{data:s[10],rows:"8",emptySet:"warn",emptyMessage:"No amenity data for this area.",$$slots:{default:[En]},$$scope:{ctx:s}}}),Aa=new fa({props:{status:"info",$$slots:{default:[qn]},$$scope:{ctx:s}}});let G=s[11]&&Er(s);Fa=new Or({props:{data:s[11],geoJsonUrl:`${_t}/geo/pgr_bzr_drilldown.geojson`,title:(s[0][0]?s[0][0].area_name:"This Prognoseraum")+" and its Bezirksregionen"}});let Z=s[12]&&qr(s);return Na=new Pt({props:{data:s[12],rows:"20",link:"bzr_link",$$slots:{default:[Tn]},$$scope:{ctx:s}}}),Ga=new Ur({}),{c(){$a&&$a.c(),t=v(),ot.c(),r=q("meta"),a=q("meta"),wa&&wa.c(),i=Rt(),o=v(),M&&M.c(),c=v(),D&&D.c(),l=v(),R(u.$$.fragment),h=v(),R(T.$$.fragment),f=v(),R(H.$$.fragment),g=v(),x=q("p"),st=L("Up: "),na.c(),J=L(" · "),b=q("a"),b.textContent=oa,aa=L(" · "),ze=q("a"),ze.textContent=ga,ka=v(),R(Le.$$.fragment),je=v(),se=q("h2"),se.innerHTML=Ra,xe=v(),He=q("p"),He.innerHTML=Va,Me=v(),A&&A.c(),he=v(),F&&F.c(),De=v(),_e.c(),la=v(),R(de.$$.fragment),Ae=v(),R(Ee.$$.fragment),ta=v(),qe=q("h2"),qe.innerHTML=Ja,Fe=v(),ie=q("h3"),ie.innerHTML=za,xa=v(),N&&N.c(),_a=v(),R(Ne.$$.fragment),Ie=v(),oe=q("h3"),oe.innerHTML=Ea,qa=v(),R(Oe.$$.fragment),Ta=v(),I&&I.c(),be=v(),Y&&Y.c(),ye=v(),ce.c(),da=v(),X&&X.c(),ve=v(),me=q("p"),me.innerHTML=Sa,Ba=v(),Te=q("h2"),Te.innerHTML=Ya,Ue=v(),R(ue.$$.fragment),ca=v(),R(Ke.$$.fragment),Pa=v(),R(Qe.$$.fragment),We=v(),O&&O.c(),$e=v(),R(we.$$.fragment),Ca=v(),U&&U.c(),ma=v(),R(Ge.$$.fragment),Ze=v(),fe=q("p"),fe.innerHTML=La,ja=v(),Se=q("h2"),Se.innerHTML=Xa,Ve=v(),K&&K.c(),ke=v(),R(Re.$$.fragment),Ha=v(),R(Je.$$.fragment),Ma=v(),R(ge.$$.fragment),Ye=v(),ee&&ee.c(),Xe=v(),Be=q("h2"),Be.innerHTML=et,Da=v(),Q&&Q.c(),S=v(),W&&W.c(),ra=v(),pa=q("p"),sa.c(),at=v(),R(ea.$$.fragment),tt=v(),R(Aa.$$.fragment),dt=v(),Wa=q("p"),Wa.textContent=jt,ct=v(),ha=q("h2"),ha.innerHTML=Ht,mt=v(),G&&G.c(),rt=v(),R(Fa.$$.fragment),ut=v(),ba=q("h3"),ba.innerHTML=Mt,ft=v(),Z&&Z.c(),nt=v(),R(Na.$$.fragment),gt=v(),ya=q("h2"),ya.innerHTML=Dt,pt=v(),Ia=q("ul"),Ia.innerHTML=At,ht=v(),va=q("h2"),va.innerHTML=Ft,bt=v(),Oa=q("p"),Oa.innerHTML=Nt,yt=v(),it=q("hr"),vt=v(),R(Ga.$$.fragment),this.h()},l(e){$a&&$a.l(e),t=y(e);const n=Pr("svelte-2igo1p",document.head);ot.l(n),r=E(n,"META",{name:!0,content:!0}),a=E(n,"META",{name:!0,content:!0}),wa&&wa.l(n),i=Rt(),n.forEach(_),o=y(e),M&&M.l(e),c=y(e),D&&D.l(e),l=y(e),k(u.$$.fragment,e),h=y(e),k(T.$$.fragment,e),f=y(e),k(H.$$.fragment,e),g=y(e),x=E(e,"P",{});var ae=Za(x);st=C(ae,"Up: "),na.l(ae),J=C(ae," · "),b=E(ae,"A",{href:!0,"data-svelte-h":!0}),P(b)!=="svelte-6j2qr0"&&(b.textContent=oa),aa=C(ae," · "),ze=E(ae,"A",{href:!0,"data-svelte-h":!0}),P(ze)!=="svelte-z78e0k"&&(ze.textContent=ga),ae.forEach(_),ka=y(e),k(Le.$$.fragment,e),je=y(e),se=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(se)!=="svelte-14f17uo"&&(se.innerHTML=Ra),xe=y(e),He=E(e,"P",{class:!0,"data-svelte-h":!0}),P(He)!=="svelte-qdtmcq"&&(He.innerHTML=Va),Me=y(e),A&&A.l(e),he=y(e),F&&F.l(e),De=y(e),_e.l(e),la=y(e),k(de.$$.fragment,e),Ae=y(e),k(Ee.$$.fragment,e),ta=y(e),qe=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(qe)!=="svelte-1i9w9pn"&&(qe.innerHTML=Ja),Fe=y(e),ie=E(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),P(ie)!=="svelte-3hvew3"&&(ie.innerHTML=za),xa=y(e),N&&N.l(e),_a=y(e),k(Ne.$$.fragment,e),Ie=y(e),oe=E(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),P(oe)!=="svelte-5mc7pd"&&(oe.innerHTML=Ea),qa=y(e),k(Oe.$$.fragment,e),Ta=y(e),I&&I.l(e),be=y(e),Y&&Y.l(e),ye=y(e),ce.l(e),da=y(e),X&&X.l(e),ve=y(e),me=E(e,"P",{class:!0,"data-svelte-h":!0}),P(me)!=="svelte-1q1lnxb"&&(me.innerHTML=Sa),Ba=y(e),Te=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(Te)!=="svelte-4kb45v"&&(Te.innerHTML=Ya),Ue=y(e),k(ue.$$.fragment,e),ca=y(e),k(Ke.$$.fragment,e),Pa=y(e),k(Qe.$$.fragment,e),We=y(e),O&&O.l(e),$e=y(e),k(we.$$.fragment,e),Ca=y(e),U&&U.l(e),ma=y(e),k(Ge.$$.fragment,e),Ze=y(e),fe=E(e,"P",{class:!0,"data-svelte-h":!0}),P(fe)!=="svelte-1xa7bh7"&&(fe.innerHTML=La),ja=y(e),Se=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(Se)!=="svelte-1mdzqzc"&&(Se.innerHTML=Xa),Ve=y(e),K&&K.l(e),ke=y(e),k(Re.$$.fragment,e),Ha=y(e),k(Je.$$.fragment,e),Ma=y(e),k(ge.$$.fragment,e),Ye=y(e),ee&&ee.l(e),Xe=y(e),Be=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(Be)!=="svelte-12k6lqd"&&(Be.innerHTML=et),Da=y(e),Q&&Q.l(e),S=y(e),W&&W.l(e),ra=y(e),pa=E(e,"P",{});var lt=Za(pa);sa.l(lt),lt.forEach(_),at=y(e),k(ea.$$.fragment,e),tt=y(e),k(Aa.$$.fragment,e),dt=y(e),Wa=E(e,"P",{"data-svelte-h":!0}),P(Wa)!=="svelte-ja6pm6"&&(Wa.textContent=jt),ct=y(e),ha=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(ha)!=="svelte-60cjj9"&&(ha.innerHTML=Ht),mt=y(e),G&&G.l(e),rt=y(e),k(Fa.$$.fragment,e),ut=y(e),ba=E(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),P(ba)!=="svelte-efyvo4"&&(ba.innerHTML=Mt),ft=y(e),Z&&Z.l(e),nt=y(e),k(Na.$$.fragment,e),gt=y(e),ya=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(ya)!=="svelte-ad0syq"&&(ya.innerHTML=Dt),pt=y(e),Ia=E(e,"UL",{class:!0,"data-svelte-h":!0}),P(Ia)!=="svelte-1vxfhvh"&&(Ia.innerHTML=At),ht=y(e),va=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),P(va)!=="svelte-oimjns"&&(va.innerHTML=Ft),bt=y(e),Oa=E(e,"P",{class:!0,"data-svelte-h":!0}),P(Oa)!=="svelte-1iuzmnk"&&(Oa.innerHTML=Nt),yt=y(e),it=E(e,"HR",{class:!0}),vt=y(e),k(Ga.$$.fragment,e),this.h()},h(){z(r,"name","twitter:card"),z(r,"content","summary_large_image"),z(a,"name","twitter:site"),z(a,"content","@evidence_dev"),z(b,"href","/gentriduck/berlin/area/bezirk"),z(ze,"href","/gentriduck/berlin/area"),z(se,"class","markdown"),z(se,"id","social-status--trajectory"),z(He,"class","markdown"),z(qe,"class","markdown"),z(qe,"id","commercial-mix--offering-advantage"),z(ie,"class","markdown"),z(ie,"id","mapped-places"),z(oe,"class","markdown"),z(oe,"id","offering-advantage-across-the-area-hierarchy"),z(me,"class","markdown"),z(Te,"class","markdown"),z(Te,"id","within-group-dominance"),z(fe,"class","markdown"),z(Se,"class","markdown"),z(Se,"id","people--structure"),z(Be,"class","markdown"),z(Be,"id","amenities--everyday-infrastructure"),z(ha,"class","markdown"),z(ha,"id","where-this-area-sits"),z(ba,"class","markdown"),z(ba,"id","bezirksregionen-in-this-prognoseraum"),z(ya,"class","markdown"),z(ya,"id","honest-caveats"),z(Ia,"class","markdown"),z(va,"class","markdown"),z(va,"id","further-reading"),z(Oa,"class","markdown"),z(it,"class","markdown")},m(e,n){$a&&$a.m(e,n),d(e,t,n),ot.m(document.head,null),pe(document.head,r),pe(document.head,a),wa&&wa.m(document.head,null),pe(document.head,i),d(e,o,n),M&&M.m(e,n),d(e,c,n),D&&D.m(e,n),d(e,l,n),w(u,e,n),d(e,h,n),w(T,e,n),d(e,f,n),w(H,e,n),d(e,g,n),d(e,x,n),pe(x,st),na.m(x,null),pe(x,J),pe(x,b),pe(x,aa),pe(x,ze),d(e,ka,n),w(Le,e,n),d(e,je,n),d(e,se,n),d(e,xe,n),d(e,He,n),d(e,Me,n),A&&A.m(e,n),d(e,he,n),F&&F.m(e,n),d(e,De,n),Ua[le].m(e,n),d(e,la,n),w(de,e,n),d(e,Ae,n),w(Ee,e,n),d(e,ta,n),d(e,qe,n),d(e,Fe,n),d(e,ie,n),d(e,xa,n),N&&N.m(e,n),d(e,_a,n),w(Ne,e,n),d(e,Ie,n),d(e,oe,n),d(e,qa,n),w(Oe,e,n),d(e,Ta,n),I&&I.m(e,n),d(e,be,n),Y&&Y.m(e,n),d(e,ye,n),Ka[te].m(e,n),d(e,da,n),X&&X.m(e,n),d(e,ve,n),d(e,me,n),d(e,Ba,n),d(e,Te,n),d(e,Ue,n),w(ue,e,n),d(e,ca,n),w(Ke,e,n),d(e,Pa,n),w(Qe,e,n),d(e,We,n),O&&O.m(e,n),d(e,$e,n),w(we,e,n),d(e,Ca,n),U&&U.m(e,n),d(e,ma,n),w(Ge,e,n),d(e,Ze,n),d(e,fe,n),d(e,ja,n),d(e,Se,n),d(e,Ve,n),K&&K.m(e,n),d(e,ke,n),w(Re,e,n),d(e,Ha,n),w(Je,e,n),d(e,Ma,n),w(ge,e,n),d(e,Ye,n),ee&&ee.m(e,n),d(e,Xe,n),d(e,Be,n),d(e,Da,n),Q&&Q.m(e,n),d(e,S,n),W&&W.m(e,n),d(e,ra,n),d(e,pa,n),sa.m(pa,null),d(e,at,n),w(ea,e,n),d(e,tt,n),w(Aa,e,n),d(e,dt,n),d(e,Wa,n),d(e,ct,n),d(e,ha,n),d(e,mt,n),G&&G.m(e,n),d(e,rt,n),w(Fa,e,n),d(e,ut,n),d(e,ba,n),d(e,ft,n),Z&&Z.m(e,n),d(e,nt,n),w(Na,e,n),d(e,gt,n),d(e,ya,n),d(e,pt,n),d(e,Ia,n),d(e,ht,n),d(e,va,n),d(e,bt,n),d(e,Oa,n),d(e,yt,n),d(e,it,n),d(e,vt,n),w(Ga,e,n),$t=!0},p(e,n){var lr;typeof B<"u"&&(B.title||(lr=B.og)!=null&&lr.title)&&B.hide_title!==!0&&$a.p(e,n),ot.p(e,n),typeof B=="object"&&wa.p(e,n),e[0]?M?(M.p(e,n),n[0]&1&&m(M,1)):(M=ur(e),M.c(),m(M,1),M.m(c.parentNode,c)):M&&(ne(),p(M,1,1,()=>{M=null}),re()),e[1]?D?(D.p(e,n),n[0]&2&&m(D,1)):(D=fr(e),D.c(),m(D,1),D.m(l.parentNode,l)):D&&(ne(),p(D,1,1,()=>{D=null}),re());const ae={};n[0]&32768&&(ae.crumbs=e[15]),u.$set(ae);const lt={};n[0]&16384&&(lt.title=e[14]),T.$set(lt);const Zt={};n[0]&1&&(Zt.title=(e[0][0]&&e[0][0].area_name)+" — Prognoseraum profile"),H.$set(Zt),wt===(wt=It(e))&&na?na.p(e,n):(na.d(1),na=wt(e),na&&(na.c(),na.m(x,J)));const Vt={};n[3]&4&&(Vt.$$scope={dirty:n,ctx:e}),Le.$set(Vt),e[3]?A?(A.p(e,n),n[0]&8&&m(A,1)):(A=gr(e),A.c(),m(A,1),A.m(he.parentNode,he)):A&&(ne(),p(A,1,1,()=>{A=null}),re()),e[2]?F?(F.p(e,n),n[0]&4&&m(F,1)):(F=pr(e),F.c(),m(F,1),F.m(De.parentNode,De)):F&&(ne(),p(F,1,1,()=>{F=null}),re());let xt=le;le=Ut(e),le===xt?Ua[le].p(e,n):(ne(),p(Ua[xt],1,1,()=>{Ua[xt]=null}),re(),_e=Ua[le],_e?_e.p(e,n):(_e=Ua[le]=Ot[le](e),_e.c()),m(_e,1),_e.m(la.parentNode,la));const Jt={};n[0]&8&&(Jt.data=e[3]),de.$set(Jt),e[4]?N?(N.p(e,n),n[0]&16&&m(N,1)):(N=hr(e),N.c(),m(N,1),N.m(_a.parentNode,_a)):N&&(ne(),p(N,1,1,()=>{N=null}),re());const Yt={};n[0]&16&&(Yt.data=e[4]),Ne.$set(Yt);const Xt={};n[3]&4&&(Xt.$$scope={dirty:n,ctx:e}),Oe.$set(Xt),e[5]?I?(I.p(e,n),n[0]&32&&m(I,1)):(I=br(e),I.c(),m(I,1),I.m(be.parentNode,be)):I&&(ne(),p(I,1,1,()=>{I=null}),re()),e[5][0]&&e[5][0].maup_caveat_required?Y?n[0]&32&&m(Y,1):(Y=yr(e),Y.c(),m(Y,1),Y.m(ye.parentNode,ye)):Y&&(ne(),p(Y,1,1,()=>{Y=null}),re());let Et=te;te=Qt(e),te===Et?Ka[te].p(e,n):(ne(),p(Ka[Et],1,1,()=>{Ka[Et]=null}),re(),ce=Ka[te],ce?ce.p(e,n):(ce=Ka[te]=Kt[te](e),ce.c()),m(ce,1),ce.m(da.parentNode,da)),n[0]&32&&(Qa=e[5].some(Tr)),Qa?X?n[0]&32&&m(X,1):(X=vr(e),X.c(),m(X,1),X.m(ve.parentNode,ve)):X&&(ne(),p(X,1,1,()=>{X=null}),re());const er={};n[3]&4&&(er.$$scope={dirty:n,ctx:e}),ue.$set(er);const ar={};n[3]&4&&(ar.$$scope={dirty:n,ctx:e}),Ke.$set(ar);const tr={};n[3]&4&&(tr.$$scope={dirty:n,ctx:e}),Qe.$set(tr),e[6]?O?(O.p(e,n),n[0]&64&&m(O,1)):(O=$r(e),O.c(),m(O,1),O.m($e.parentNode,$e)):O&&(ne(),p(O,1,1,()=>{O=null}),re());const rr={};n[0]&64|n[3]&4&&(rr.$$scope={dirty:n,ctx:e}),we.$set(rr),e[7]?U?(U.p(e,n),n[0]&128&&m(U,1)):(U=wr(e),U.c(),m(U,1),U.m(ma.parentNode,ma)):U&&(ne(),p(U,1,1,()=>{U=null}),re());const qt={};n[0]&128&&(qt.data=e[7]),n[3]&4&&(qt.$$scope={dirty:n,ctx:e}),Ge.$set(qt),e[8]?K?(K.p(e,n),n[0]&256&&m(K,1)):(K=kr(e),K.c(),m(K,1),K.m(ke.parentNode,ke)):K&&(ne(),p(K,1,1,()=>{K=null}),re());const nr={};n[0]&256&&(nr.data=e[8]),Re.$set(nr);const sr={};n[0]&256&&(sr.data=e[8]),Je.$set(sr);const ir={};n[0]&256&&(ir.data=e[8]),ge.$set(ir),e[8]&&e[8][0]&&e[8][0].any_indicator_suppressed?ee?n[0]&256&&m(ee,1):(ee=Rr(e),ee.c(),m(ee,1),ee.m(Xe.parentNode,Xe)):ee&&(ne(),p(ee,1,1,()=>{ee=null}),re()),e[9]?Q?(Q.p(e,n),n[0]&512&&m(Q,1)):(Q=zr(e),Q.c(),m(Q,1),Q.m(S.parentNode,S)):Q&&(ne(),p(Q,1,1,()=>{Q=null}),re()),e[10]?W?(W.p(e,n),n[0]&1024&&m(W,1)):(W=xr(e),W.c(),m(W,1),W.m(ra.parentNode,ra)):W&&(ne(),p(W,1,1,()=>{W=null}),re()),kt===(kt=Wt(e))&&sa?sa.p(e,n):(sa.d(1),sa=kt(e),sa&&(sa.c(),sa.m(pa,null)));const Tt={};n[0]&1024&&(Tt.data=e[10]),n[3]&4&&(Tt.$$scope={dirty:n,ctx:e}),ea.$set(Tt);const or={};n[3]&4&&(or.$$scope={dirty:n,ctx:e}),Aa.$set(or),e[11]?G?(G.p(e,n),n[0]&2048&&m(G,1)):(G=Er(e),G.c(),m(G,1),G.m(rt.parentNode,rt)):G&&(ne(),p(G,1,1,()=>{G=null}),re());const St={};n[0]&2048&&(St.data=e[11]),n[0]&1&&(St.title=(e[0][0]?e[0][0].area_name:"This Prognoseraum")+" and its Bezirksregionen"),Fa.$set(St),e[12]?Z?(Z.p(e,n),n[0]&4096&&m(Z,1)):(Z=qr(e),Z.c(),m(Z,1),Z.m(nt.parentNode,nt)):Z&&(ne(),p(Z,1,1,()=>{Z=null}),re());const Bt={};n[0]&4096&&(Bt.data=e[12]),n[3]&4&&(Bt.$$scope={dirty:n,ctx:e}),Na.$set(Bt)},i(e){$t||(m(M),m(D),m(u.$$.fragment,e),m(T.$$.fragment,e),m(H.$$.fragment,e),m(Le.$$.fragment,e),m(A),m(F),m(_e),m(de.$$.fragment,e),m(Ee.$$.fragment,e),m(N),m(Ne.$$.fragment,e),m(Oe.$$.fragment,e),m(I),m(Y),m(ce),m(X),m(ue.$$.fragment,e),m(Ke.$$.fragment,e),m(Qe.$$.fragment,e),m(O),m(we.$$.fragment,e),m(U),m(Ge.$$.fragment,e),m(K),m(Re.$$.fragment,e),m(Je.$$.fragment,e),m(ge.$$.fragment,e),m(ee),m(Q),m(W),m(ea.$$.fragment,e),m(Aa.$$.fragment,e),m(G),m(Fa.$$.fragment,e),m(Z),m(Na.$$.fragment,e),m(Ga.$$.fragment,e),$t=!0)},o(e){p(M),p(D),p(u.$$.fragment,e),p(T.$$.fragment,e),p(H.$$.fragment,e),p(Le.$$.fragment,e),p(A),p(F),p(_e),p(de.$$.fragment,e),p(Ee.$$.fragment,e),p(N),p(Ne.$$.fragment,e),p(Oe.$$.fragment,e),p(I),p(Y),p(ce),p(X),p(ue.$$.fragment,e),p(Ke.$$.fragment,e),p(Qe.$$.fragment,e),p(O),p(we.$$.fragment,e),p(U),p(Ge.$$.fragment,e),p(K),p(Re.$$.fragment,e),p(Je.$$.fragment,e),p(ge.$$.fragment,e),p(ee),p(Q),p(W),p(ea.$$.fragment,e),p(Aa.$$.fragment,e),p(G),p(Fa.$$.fragment,e),p(Z),p(Na.$$.fragment,e),p(Ga.$$.fragment,e),$t=!1},d(e){e&&(_(t),_(o),_(c),_(l),_(h),_(f),_(g),_(x),_(ka),_(je),_(se),_(xe),_(He),_(Me),_(he),_(De),_(la),_(Ae),_(ta),_(qe),_(Fe),_(ie),_(xa),_(_a),_(Ie),_(oe),_(qa),_(Ta),_(be),_(ye),_(da),_(ve),_(me),_(Ba),_(Te),_(Ue),_(ca),_(Pa),_(We),_($e),_(Ca),_(ma),_(Ze),_(fe),_(ja),_(Se),_(Ve),_(ke),_(Ha),_(Ma),_(Ye),_(Xe),_(Be),_(Da),_(S),_(ra),_(pa),_(at),_(tt),_(dt),_(Wa),_(ct),_(ha),_(mt),_(rt),_(ut),_(ba),_(ft),_(nt),_(gt),_(ya),_(pt),_(Ia),_(ht),_(va),_(bt),_(Oa),_(yt),_(it),_(vt)),$a&&$a.d(e),ot.d(e),_(r),_(a),wa&&wa.d(e),_(i),M&&M.d(e),D&&D.d(e),$(u,e),$(T,e),$(H,e),na.d(),$(Le,e),A&&A.d(e),F&&F.d(e),Ua[le].d(e),$(de,e),$(Ee,e),N&&N.d(e),$(Ne,e),$(Oe,e),I&&I.d(e),Y&&Y.d(e),Ka[te].d(e),X&&X.d(e),$(ue,e),$(Ke,e),$(Qe,e),O&&O.d(e),$(we,e),U&&U.d(e),$(Ge,e),K&&K.d(e),$(Re,e),$(Je,e),$(ge,e),ee&&ee.d(e),Q&&Q.d(e),W&&W.d(e),sa.d(),$(ea,e),$(Aa,e),G&&G.d(e),$(Fa,e),Z&&Z.d(e),$(Na,e),$(Ga,e)}}}const B={},Tr=s=>s.oa_domain_min_base_flag;function Bn(s,t,r){let a,i,o,c,l,u,h;_r(s,Yr,S=>r(74,u=S)),_r(s,cr,S=>r(78,h=S));let{data:T}=t,{data:f={},customFormattingSettings:H,__db:g,inputs:x}=T;Cr(cr,h="f470234fb75d0fe1491483e9932ff021",h);let st=Gr(Wr(x));Lr(st.subscribe(S=>r(18,x=S))),jr(Jr,{getCustomFormats:()=>H.customFormats||[]});const J=(S,ra)=>Xr(g.query,S,{query_name:ra});Zr(J);let b=u.params;Hr(()=>!0);let oa={initialData:void 0,initialError:void 0},aa=j`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
limit 1`,ze=`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
limit 1`;f.pgr_name_data&&(f.pgr_name_data instanceof Error?oa.initialError=f.pgr_name_data:oa.initialData=f.pgr_name_data,f.pgr_name_columns&&(oa.knownColumns=f.pgr_name_columns));let ga,ka=!1;const Le=Pe.createReactive({callback:S=>{r(0,ga=S)},execFn:J},{id:"pgr_name",...oa});Le(ze,{noResolve:aa,...oa}),globalThis[Symbol.for("pgr_name")]={get value(){return ga}};let je={initialData:void 0,initialError:void 0},se=j`select bezirk_code, bezirk_name, '/berlin/area/bezirk/' || bezirk_code as bezirk_link
from (
    select '01' as bezirk_code, 'Mitte' as bezirk_name
    union all select '02', 'Friedrichshain-Kreuzberg'
    union all select '03', 'Pankow'
    union all select '04', 'Charlottenburg-Wilmersdorf'
    union all select '05', 'Spandau'
    union all select '06', 'Steglitz-Zehlendorf'
    union all select '07', 'Tempelhof-Schöneberg'
    union all select '08', 'Neukölln'
    union all select '09', 'Treptow-Köpenick'
    union all select '10', 'Marzahn-Hellersdorf'
    union all select '11', 'Lichtenberg'
    union all select '12', 'Reinickendorf'
) t
where bezirk_code = substr('${b.code}', 1, 2)`,Ra=`select bezirk_code, bezirk_name, '/berlin/area/bezirk/' || bezirk_code as bezirk_link
from (
    select '01' as bezirk_code, 'Mitte' as bezirk_name
    union all select '02', 'Friedrichshain-Kreuzberg'
    union all select '03', 'Pankow'
    union all select '04', 'Charlottenburg-Wilmersdorf'
    union all select '05', 'Spandau'
    union all select '06', 'Steglitz-Zehlendorf'
    union all select '07', 'Tempelhof-Schöneberg'
    union all select '08', 'Neukölln'
    union all select '09', 'Treptow-Köpenick'
    union all select '10', 'Marzahn-Hellersdorf'
    union all select '11', 'Lichtenberg'
    union all select '12', 'Reinickendorf'
) t
where bezirk_code = substr('${b.code}', 1, 2)`;f.bezirk_name_data&&(f.bezirk_name_data instanceof Error?je.initialError=f.bezirk_name_data:je.initialData=f.bezirk_name_data,f.bezirk_name_columns&&(je.knownColumns=f.bezirk_name_columns));let xe,He=!1;const Va=Pe.createReactive({callback:S=>{r(1,xe=S)},execFn:J},{id:"bezirk_name",...je});Va(Ra,{noResolve:se,...je}),globalThis[Symbol.for("bezirk_name")]={get value(){return xe}};let Me={initialData:void 0,initialError:void 0},he=j`-- #358: stage_label/stage_number are the dbt display columns (spec §1); no raw key, NULL
-- and the old 'uninhabited / no data' bucket read "No stage on record".
select
    stage_label as stage,
    stage_number,
    count(*) as n_areas
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and substr(area_code, 1, 4) = '${b.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`,De=`-- #358: stage_label/stage_number are the dbt display columns (spec §1); no raw key, NULL
-- and the old 'uninhabited / no data' bucket read "No stage on record".
select
    stage_label as stage,
    stage_number,
    count(*) as n_areas
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and substr(area_code, 1, 4) = '${b.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`;f.stage_mix_data&&(f.stage_mix_data instanceof Error?Me.initialError=f.stage_mix_data:Me.initialData=f.stage_mix_data,f.stage_mix_columns&&(Me.knownColumns=f.stage_mix_columns));let le,_e=!1;const la=Pe.createReactive({callback:S=>{r(3,le=S)},execFn:J},{id:"stage_mix",...Me});la(De,{noResolve:he,...Me}),globalThis[Symbol.for("stage_mix")]={get value(){return le}};let de={initialData:void 0,initialError:void 0},Ae=j`-- Modal stage + heterogeneity flag, computed from the SAME stage_mix rows above (no new query
-- logic) -- see pages/berlin/area/bezirk/[code].md's matching query for the full rationale.
with
    mix as (
        select
            stage_label as stage,
            stage_number,
            count(*) as n_areas
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
          and substr(area_code, 1, 4) = '${b.code}'
          and period_yyyymm = (
              select max(period_yyyymm) from gentriduck_marts.gentrification_index
              where variant = 'live_data' and area_level = 'plr'
          )
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select stage, n_areas from mix order by n_areas desc limit 1),
    advanced as (
        select coalesce(sum(n_areas), 0) as n_advanced
        from mix
        where stage_number in (3, 4) -- 3 · Pioneer signal, 4 · Active gentrification
    )
select
    t.n_total,
    top.stage as top_stage,
    top.n_areas as top_stage_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_stage_share,
    a.n_advanced,
    (a.n_advanced::double / nullif(t.n_total, 0)) as advanced_share
from totals as t cross join top cross join advanced as a`,Ee=`-- Modal stage + heterogeneity flag, computed from the SAME stage_mix rows above (no new query
-- logic) -- see pages/berlin/area/bezirk/[code].md's matching query for the full rationale.
with
    mix as (
        select
            stage_label as stage,
            stage_number,
            count(*) as n_areas
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
          and substr(area_code, 1, 4) = '${b.code}'
          and period_yyyymm = (
              select max(period_yyyymm) from gentriduck_marts.gentrification_index
              where variant = 'live_data' and area_level = 'plr'
          )
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select stage, n_areas from mix order by n_areas desc limit 1),
    advanced as (
        select coalesce(sum(n_areas), 0) as n_advanced
        from mix
        where stage_number in (3, 4) -- 3 · Pioneer signal, 4 · Active gentrification
    )
select
    t.n_total,
    top.stage as top_stage,
    top.n_areas as top_stage_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_stage_share,
    a.n_advanced,
    (a.n_advanced::double / nullif(t.n_total, 0)) as advanced_share
from totals as t cross join top cross join advanced as a`;f.stage_mix_summary_data&&(f.stage_mix_summary_data instanceof Error?de.initialError=f.stage_mix_summary_data:de.initialData=f.stage_mix_summary_data,f.stage_mix_summary_columns&&(de.knownColumns=f.stage_mix_summary_columns));let ta,qe=!1;const Ja=Pe.createReactive({callback:S=>{r(2,ta=S)},execFn:J},{id:"stage_mix_summary",...de});Ja(Ee,{noResolve:Ae,...de}),globalThis[Symbol.for("stage_mix_summary")]={get value(){return ta}};let Fe={initialData:void 0,initialError:void 0},ie=j`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 4) = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`,za=`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 4) = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`;f.poi_mix_data&&(f.poi_mix_data instanceof Error?Fe.initialError=f.poi_mix_data:Fe.initialData=f.poi_mix_data,f.poi_mix_columns&&(Fe.knownColumns=f.poi_mix_columns));let xa,_a=!1;const Ne=Pe.createReactive({callback:S=>{r(4,xa=S)},execFn:J},{id:"poi_mix",...Fe});Ne(za,{noResolve:ie,...Fe}),globalThis[Symbol.for("poi_mix")]={get value(){return xa}};let Ie={initialData:void 0,initialError:void 0},oe=j`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'pgr' and area_code = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'pgr' and area_code = '${b.code}'
  )
order by oa_domain desc`,Ea=`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'pgr' and area_code = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'pgr' and area_code = '${b.code}'
  )
order by oa_domain desc`;f.oa_arealevel_data&&(f.oa_arealevel_data instanceof Error?Ie.initialError=f.oa_arealevel_data:Ie.initialData=f.oa_arealevel_data,f.oa_arealevel_columns&&(Ie.knownColumns=f.oa_arealevel_columns));let qa,Oe=!1;const Ta=Pe.createReactive({callback:S=>{r(5,qa=S)},execFn:J},{id:"oa_arealevel",...Ie});Ta(Ea,{noResolve:oe,...Ie}),globalThis[Symbol.for("oa_arealevel")]={get value(){return qa}};let be={initialData:void 0,initialError:void 0},ye=j`select
    count(*) filter (where is_thin_base) as n_suppressed,
    count(*) filter (where not is_thin_base) as n_shown
from gentriduck_marts.mart_poi_dominance
where city_code = 'BER'
  and is_public_safe = true
  -- area_vintage/weight_variant pinned to avoid double-counting the same PLR across boundary
  -- vintages and weighting schemes -- see pages/berlin/area/bezirk/[code].md's header comment
  -- (#298 finding).
  and area_vintage = 'lor_2021'
  and weight_variant = 'standard'
  and dominance_group = '${x.dom_group.value}'
  and snapshot_year = ${x.dom_year.value}
  and substr(area_code, 1, 4) = '${b.code}'`,te=`select
    count(*) filter (where is_thin_base) as n_suppressed,
    count(*) filter (where not is_thin_base) as n_shown
from gentriduck_marts.mart_poi_dominance
where city_code = 'BER'
  and is_public_safe = true
  -- area_vintage/weight_variant pinned to avoid double-counting the same PLR across boundary
  -- vintages and weighting schemes -- see pages/berlin/area/bezirk/[code].md's header comment
  -- (#298 finding).
  and area_vintage = 'lor_2021'
  and weight_variant = 'standard'
  and dominance_group = '${x.dom_group.value}'
  and snapshot_year = ${x.dom_year.value}
  and substr(area_code, 1, 4) = '${b.code}'`;f.dom_suppressed_count_data&&(f.dom_suppressed_count_data instanceof Error?be.initialError=f.dom_suppressed_count_data:be.initialData=f.dom_suppressed_count_data,f.dom_suppressed_count_columns&&(be.knownColumns=f.dom_suppressed_count_columns));let ce,da=!1;const Qa=Pe.createReactive({callback:S=>{r(6,ce=S)},execFn:J},{id:"dom_suppressed_count",...be});Qa(te,{noResolve:ye,...be}),globalThis[Symbol.for("dom_suppressed_count")]={get value(){return ce}};let ve={initialData:void 0,initialError:void 0},me=j`-- This Prognoseraum's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no PGR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,4) prefix filter this page's own stage_mix/poi_mix queries
-- already use -- a filter, not a new aggregation.
select
    d.area_code,
    coalesce(gi.area_name, d.area_code) as area_name,
    d.hhi,
    d.top_share,
    case when d.is_top_tied then 'Tied (no single leading type)' else d.top_child end as top_child_label,
    d.top_child_offering_tier,
    d.n_children,
    d.group_stock_local,
    '/berlin/area/' || d.area_code as area_link
from gentriduck_marts.mart_poi_dominance as d
left join gentriduck_marts.gentrification_index as gi
  on
    gi.area_code = d.area_code and gi.variant = 'live_data' and gi.area_level = 'plr'
    and gi.city_code = 'BER'
    and gi.period_yyyymm = (
        select max(period_yyyymm) from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    )
where
    d.city_code = 'BER'
    and d.is_public_safe = true
    -- area_vintage/weight_variant pinned (#298 finding, see pages/berlin/area/bezirk/[code].md's
    -- header comment) -- without this, the same PLR resurfaces once per boundary vintage x
    -- weighting scheme.
    and d.area_vintage = 'lor_2021'
    and d.weight_variant = 'standard'
    and d.dominance_group = '${x.dom_group.value}'
    and d.snapshot_year = ${x.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 4) = '${b.code}'
order by d.hhi desc
limit 15`,Sa=`-- This Prognoseraum's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no PGR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,4) prefix filter this page's own stage_mix/poi_mix queries
-- already use -- a filter, not a new aggregation.
select
    d.area_code,
    coalesce(gi.area_name, d.area_code) as area_name,
    d.hhi,
    d.top_share,
    case when d.is_top_tied then 'Tied (no single leading type)' else d.top_child end as top_child_label,
    d.top_child_offering_tier,
    d.n_children,
    d.group_stock_local,
    '/berlin/area/' || d.area_code as area_link
from gentriduck_marts.mart_poi_dominance as d
left join gentriduck_marts.gentrification_index as gi
  on
    gi.area_code = d.area_code and gi.variant = 'live_data' and gi.area_level = 'plr'
    and gi.city_code = 'BER'
    and gi.period_yyyymm = (
        select max(period_yyyymm) from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    )
where
    d.city_code = 'BER'
    and d.is_public_safe = true
    -- area_vintage/weight_variant pinned (#298 finding, see pages/berlin/area/bezirk/[code].md's
    -- header comment) -- without this, the same PLR resurfaces once per boundary vintage x
    -- weighting scheme.
    and d.area_vintage = 'lor_2021'
    and d.weight_variant = 'standard'
    and d.dominance_group = '${x.dom_group.value}'
    and d.snapshot_year = ${x.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 4) = '${b.code}'
order by d.hhi desc
limit 15`;f.dominance_children_data&&(f.dominance_children_data instanceof Error?ve.initialError=f.dominance_children_data:ve.initialData=f.dominance_children_data,f.dominance_children_columns&&(ve.knownColumns=f.dominance_children_columns));let Ba,Te=!1;const Ya=Pe.createReactive({callback:S=>{r(7,Ba=S)},execFn:J},{id:"dominance_children",...ve});Ya(Sa,{noResolve:me,...ve}),globalThis[Symbol.for("dominance_children")]={get value(){return Ba}};let Ue={initialData:void 0,initialError:void 0},ue=j`select
    reference_year,
    residents_total,
    age_under18_share,
    age_18_27_share,
    age_27_45_share,
    age_45_65_share,
    age_65plus_share,
    mean_age_years,
    any_indicator_suppressed,
    n_plr
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by reference_year desc
limit 1`,ca=`select
    reference_year,
    residents_total,
    age_under18_share,
    age_18_27_share,
    age_27_45_share,
    age_45_65_share,
    age_65plus_share,
    mean_age_years,
    any_indicator_suppressed,
    n_plr
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by reference_year desc
limit 1`;f.demographics_data&&(f.demographics_data instanceof Error?Ue.initialError=f.demographics_data:Ue.initialData=f.demographics_data,f.demographics_columns&&(Ue.knownColumns=f.demographics_columns));let Ke,Pa=!1;const Qe=Pe.createReactive({callback:S=>{r(8,Ke=S)},execFn:J},{id:"demographics",...Ue});Qe(ca,{noResolve:ue,...Ue}),globalThis[Symbol.for("demographics")]={get value(){return Ke}};let We={initialData:void 0,initialError:void 0},$e=j`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by snapshot_year desc
limit 1`,we=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by snapshot_year desc
limit 1`;f.amenities_current_data&&(f.amenities_current_data instanceof Error?We.initialError=f.amenities_current_data:We.initialData=f.amenities_current_data,f.amenities_current_columns&&(We.knownColumns=f.amenities_current_columns));let Ca,ma=!1;const Ge=Pe.createReactive({callback:S=>{r(9,Ca=S)},execFn:J},{id:"amenities_current",...We});Ge(we,{noResolve:$e,...We}),globalThis[Symbol.for("amenities_current")]={get value(){return Ca}};let Ze={initialData:void 0,initialError:void 0},fe=j`-- One row per infrastructure fact: this Prognoseraum vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${b.code}', 1, 2)
            and snapshot_year = (select snapshot_year from latest)
    )
select 1 as sort_order, 'Schools' as indicator, cast(cast(a.n_schools as bigint) as varchar) as area_value, cast(cast(d.n_schools as bigint) as varchar) as district_value
from area_row as a cross join district_row as d
union all
select 2, 'Kindergartens', cast(cast(a.n_kindergartens as bigint) as varchar), cast(cast(d.n_kindergartens as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 3, 'Doctors', cast(cast(a.n_doctors as bigint) as varchar), cast(cast(d.n_doctors as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 4, 'Dentists', cast(cast(a.n_dentists as bigint) as varchar), cast(cast(d.n_dentists as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 5, 'Pharmacies', cast(cast(a.n_pharmacies as bigint) as varchar), cast(cast(d.n_pharmacies as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 6, 'Supermarkets', cast(cast(a.n_supermarkets as bigint) as varchar), cast(cast(d.n_supermarkets as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 7, 'Playgrounds', cast(cast(a.n_playgrounds as bigint) as varchar), cast(cast(d.n_playgrounds as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 8, 'Transit stops', cast(cast(a.n_transit_stops as bigint) as varchar), cast(cast(d.n_transit_stops as bigint) as varchar)
from area_row as a cross join district_row as d
order by sort_order`,La=`-- One row per infrastructure fact: this Prognoseraum vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${b.code}', 1, 2)
            and snapshot_year = (select snapshot_year from latest)
    )
select 1 as sort_order, 'Schools' as indicator, cast(cast(a.n_schools as bigint) as varchar) as area_value, cast(cast(d.n_schools as bigint) as varchar) as district_value
from area_row as a cross join district_row as d
union all
select 2, 'Kindergartens', cast(cast(a.n_kindergartens as bigint) as varchar), cast(cast(d.n_kindergartens as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 3, 'Doctors', cast(cast(a.n_doctors as bigint) as varchar), cast(cast(d.n_doctors as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 4, 'Dentists', cast(cast(a.n_dentists as bigint) as varchar), cast(cast(d.n_dentists as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 5, 'Pharmacies', cast(cast(a.n_pharmacies as bigint) as varchar), cast(cast(d.n_pharmacies as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 6, 'Supermarkets', cast(cast(a.n_supermarkets as bigint) as varchar), cast(cast(d.n_supermarkets as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 7, 'Playgrounds', cast(cast(a.n_playgrounds as bigint) as varchar), cast(cast(d.n_playgrounds as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 8, 'Transit stops', cast(cast(a.n_transit_stops as bigint) as varchar), cast(cast(d.n_transit_stops as bigint) as varchar)
from area_row as a cross join district_row as d
order by sort_order`;f.amenities_table_data&&(f.amenities_table_data instanceof Error?Ze.initialError=f.amenities_table_data:Ze.initialData=f.amenities_table_data,f.amenities_table_columns&&(Ze.knownColumns=f.amenities_table_columns));let ja,Se=!1;const Xa=Pe.createReactive({callback:S=>{r(10,ja=S)},execFn:J},{id:"amenities_table",...Ze});Xa(La,{noResolve:fe,...Ze}),globalThis[Symbol.for("amenities_table")]={get value(){return ja}};let Ve={initialData:void 0,initialError:void 0},ke=j`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'pgr:' || '${b.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${b.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_vintage = 'lor_2021'
  and area_code = '${b.code}'
union all
select
    'bzr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${_t}/berlin/area/bzr/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 4) = '${b.code}'
order by sort_order, area_name`,Re=`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'pgr:' || '${b.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${b.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_vintage = 'lor_2021'
  and area_code = '${b.code}'
union all
select
    'bzr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${_t}/berlin/area/bzr/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 4) = '${b.code}'
order by sort_order, area_name`;f.minimap_areas_data&&(f.minimap_areas_data instanceof Error?Ve.initialError=f.minimap_areas_data:Ve.initialData=f.minimap_areas_data,f.minimap_areas_columns&&(Ve.knownColumns=f.minimap_areas_columns));let Ha,Je=!1;const Ma=Pe.createReactive({callback:S=>{r(11,Ha=S)},execFn:J},{id:"minimap_areas",...Ve});Ma(Re,{noResolve:ke,...Ve}),globalThis[Symbol.for("minimap_areas")]={get value(){return Ha}};let ge={initialData:void 0,initialError:void 0},Ye=j`select
    d.area_code,
    coalesce(g.area_name, d.area_code) as area_name,
    d.residents_total,
    '/berlin/area/bzr/' || d.area_code as bzr_link
from gentriduck_marts.mart_area_demographics as d
left join gentriduck_marts.dim_area_geometry as g
  on g.city_code = 'BER' and g.area_level = 'bzr' and g.area_code = d.area_code
where d.city_code = 'BER' and d.area_level = 'bzr'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and d.area_code is not null and trim(d.area_code) <> ''
  and substr(d.area_code, 1, 4) = '${b.code}'
  and d.reference_year = (
      select max(reference_year) from gentriduck_marts.mart_area_demographics
      where city_code = 'BER' and area_level = 'bzr'
  )
order by d.residents_total desc nulls last`,Xe=`select
    d.area_code,
    coalesce(g.area_name, d.area_code) as area_name,
    d.residents_total,
    '/berlin/area/bzr/' || d.area_code as bzr_link
from gentriduck_marts.mart_area_demographics as d
left join gentriduck_marts.dim_area_geometry as g
  on g.city_code = 'BER' and g.area_level = 'bzr' and g.area_code = d.area_code
where d.city_code = 'BER' and d.area_level = 'bzr'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and d.area_code is not null and trim(d.area_code) <> ''
  and substr(d.area_code, 1, 4) = '${b.code}'
  and d.reference_year = (
      select max(reference_year) from gentriduck_marts.mart_area_demographics
      where city_code = 'BER' and area_level = 'bzr'
  )
order by d.residents_total desc nulls last`;f.children_data&&(f.children_data instanceof Error?ge.initialError=f.children_data:ge.initialData=f.children_data,f.children_columns&&(ge.knownColumns=f.children_columns));let Be,et=!1;const Da=Pe.createReactive({callback:S=>{r(12,Be=S)},execFn:J},{id:"children",...ge});return Da(Xe,{noResolve:Ye,...ge}),globalThis[Symbol.for("children")]={get value(){return Be}},s.$$set=S=>{"data"in S&&r(16,T=S.data)},s.$$.update=()=>{var S,ra;s.$$.dirty[0]&65536&&r(17,{data:f={},customFormattingSettings:H,__db:g}=T,f),s.$$.dirty[0]&131072&&Vr.set(Object.keys(f).length>0),s.$$.dirty[2]&4096&&r(19,b=u.params),s.$$.dirty[0]&524288&&r(21,aa=j`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
limit 1`),s.$$.dirty[0]&524288&&r(22,ze=`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
limit 1`),s.$$.dirty[0]&15728640&&(aa||!ka?aa||(Le(ze,{noResolve:aa,...oa}),r(23,ka=!0)):Le(ze,{noResolve:aa})),s.$$.dirty[0]&524288&&r(25,se=j`select bezirk_code, bezirk_name, '/berlin/area/bezirk/' || bezirk_code as bezirk_link
from (
    select '01' as bezirk_code, 'Mitte' as bezirk_name
    union all select '02', 'Friedrichshain-Kreuzberg'
    union all select '03', 'Pankow'
    union all select '04', 'Charlottenburg-Wilmersdorf'
    union all select '05', 'Spandau'
    union all select '06', 'Steglitz-Zehlendorf'
    union all select '07', 'Tempelhof-Schöneberg'
    union all select '08', 'Neukölln'
    union all select '09', 'Treptow-Köpenick'
    union all select '10', 'Marzahn-Hellersdorf'
    union all select '11', 'Lichtenberg'
    union all select '12', 'Reinickendorf'
) t
where bezirk_code = substr('${b.code}', 1, 2)`),s.$$.dirty[0]&524288&&r(26,Ra=`select bezirk_code, bezirk_name, '/berlin/area/bezirk/' || bezirk_code as bezirk_link
from (
    select '01' as bezirk_code, 'Mitte' as bezirk_name
    union all select '02', 'Friedrichshain-Kreuzberg'
    union all select '03', 'Pankow'
    union all select '04', 'Charlottenburg-Wilmersdorf'
    union all select '05', 'Spandau'
    union all select '06', 'Steglitz-Zehlendorf'
    union all select '07', 'Tempelhof-Schöneberg'
    union all select '08', 'Neukölln'
    union all select '09', 'Treptow-Köpenick'
    union all select '10', 'Marzahn-Hellersdorf'
    union all select '11', 'Lichtenberg'
    union all select '12', 'Reinickendorf'
) t
where bezirk_code = substr('${b.code}', 1, 2)`),s.$$.dirty[0]&251658240&&(se||!He?se||(Va(Ra,{noResolve:se,...je}),r(27,He=!0)):Va(Ra,{noResolve:se})),s.$$.dirty[0]&524288&&r(29,he=j`-- #358: stage_label/stage_number are the dbt display columns (spec §1); no raw key, NULL
-- and the old 'uninhabited / no data' bucket read "No stage on record".
select
    stage_label as stage,
    stage_number,
    count(*) as n_areas
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and substr(area_code, 1, 4) = '${b.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`),s.$$.dirty[0]&524288&&r(30,De=`-- #358: stage_label/stage_number are the dbt display columns (spec §1); no raw key, NULL
-- and the old 'uninhabited / no data' bucket read "No stage on record".
select
    stage_label as stage,
    stage_number,
    count(*) as n_areas
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and substr(area_code, 1, 4) = '${b.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(he||!_e?he||(la(De,{noResolve:he,...Me}),r(31,_e=!0)):la(De,{noResolve:he})),s.$$.dirty[0]&524288&&r(33,Ae=j`-- Modal stage + heterogeneity flag, computed from the SAME stage_mix rows above (no new query
-- logic) -- see pages/berlin/area/bezirk/[code].md's matching query for the full rationale.
with
    mix as (
        select
            stage_label as stage,
            stage_number,
            count(*) as n_areas
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
          and substr(area_code, 1, 4) = '${b.code}'
          and period_yyyymm = (
              select max(period_yyyymm) from gentriduck_marts.gentrification_index
              where variant = 'live_data' and area_level = 'plr'
          )
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select stage, n_areas from mix order by n_areas desc limit 1),
    advanced as (
        select coalesce(sum(n_areas), 0) as n_advanced
        from mix
        where stage_number in (3, 4) -- 3 · Pioneer signal, 4 · Active gentrification
    )
select
    t.n_total,
    top.stage as top_stage,
    top.n_areas as top_stage_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_stage_share,
    a.n_advanced,
    (a.n_advanced::double / nullif(t.n_total, 0)) as advanced_share
from totals as t cross join top cross join advanced as a`),s.$$.dirty[0]&524288&&r(34,Ee=`-- Modal stage + heterogeneity flag, computed from the SAME stage_mix rows above (no new query
-- logic) -- see pages/berlin/area/bezirk/[code].md's matching query for the full rationale.
with
    mix as (
        select
            stage_label as stage,
            stage_number,
            count(*) as n_areas
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
          and substr(area_code, 1, 4) = '${b.code}'
          and period_yyyymm = (
              select max(period_yyyymm) from gentriduck_marts.gentrification_index
              where variant = 'live_data' and area_level = 'plr'
          )
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select stage, n_areas from mix order by n_areas desc limit 1),
    advanced as (
        select coalesce(sum(n_areas), 0) as n_advanced
        from mix
        where stage_number in (3, 4) -- 3 · Pioneer signal, 4 · Active gentrification
    )
select
    t.n_total,
    top.stage as top_stage,
    top.n_areas as top_stage_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_stage_share,
    a.n_advanced,
    (a.n_advanced::double / nullif(t.n_total, 0)) as advanced_share
from totals as t cross join top cross join advanced as a`),s.$$.dirty[1]&30&&(Ae||!qe?Ae||(Ja(Ee,{noResolve:Ae,...de}),r(35,qe=!0)):Ja(Ee,{noResolve:Ae})),s.$$.dirty[0]&524288&&r(37,ie=j`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 4) = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`),s.$$.dirty[0]&524288&&r(38,za=`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 4) = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`),s.$$.dirty[1]&480&&(ie||!_a?ie||(Ne(za,{noResolve:ie,...Fe}),r(39,_a=!0)):Ne(za,{noResolve:ie})),s.$$.dirty[0]&524288&&r(41,oe=j`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'pgr' and area_code = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'pgr' and area_code = '${b.code}'
  )
order by oa_domain desc`),s.$$.dirty[0]&524288&&r(42,Ea=`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'pgr' and area_code = '${b.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'pgr' and area_code = '${b.code}'
  )
order by oa_domain desc`),s.$$.dirty[1]&7680&&(oe||!Oe?oe||(Ta(Ea,{noResolve:oe,...Ie}),r(43,Oe=!0)):Ta(Ea,{noResolve:oe})),s.$$.dirty[0]&786432&&r(45,ye=j`select
    count(*) filter (where is_thin_base) as n_suppressed,
    count(*) filter (where not is_thin_base) as n_shown
from gentriduck_marts.mart_poi_dominance
where city_code = 'BER'
  and is_public_safe = true
  -- area_vintage/weight_variant pinned to avoid double-counting the same PLR across boundary
  -- vintages and weighting schemes -- see pages/berlin/area/bezirk/[code].md's header comment
  -- (#298 finding).
  and area_vintage = 'lor_2021'
  and weight_variant = 'standard'
  and dominance_group = '${x.dom_group.value}'
  and snapshot_year = ${x.dom_year.value}
  and substr(area_code, 1, 4) = '${b.code}'`),s.$$.dirty[0]&786432&&r(46,te=`select
    count(*) filter (where is_thin_base) as n_suppressed,
    count(*) filter (where not is_thin_base) as n_shown
from gentriduck_marts.mart_poi_dominance
where city_code = 'BER'
  and is_public_safe = true
  -- area_vintage/weight_variant pinned to avoid double-counting the same PLR across boundary
  -- vintages and weighting schemes -- see pages/berlin/area/bezirk/[code].md's header comment
  -- (#298 finding).
  and area_vintage = 'lor_2021'
  and weight_variant = 'standard'
  and dominance_group = '${x.dom_group.value}'
  and snapshot_year = ${x.dom_year.value}
  and substr(area_code, 1, 4) = '${b.code}'`),s.$$.dirty[1]&122880&&(ye||!da?ye||(Qa(te,{noResolve:ye,...be}),r(47,da=!0)):Qa(te,{noResolve:ye})),s.$$.dirty[0]&786432&&r(49,me=j`-- This Prognoseraum's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no PGR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,4) prefix filter this page's own stage_mix/poi_mix queries
-- already use -- a filter, not a new aggregation.
select
    d.area_code,
    coalesce(gi.area_name, d.area_code) as area_name,
    d.hhi,
    d.top_share,
    case when d.is_top_tied then 'Tied (no single leading type)' else d.top_child end as top_child_label,
    d.top_child_offering_tier,
    d.n_children,
    d.group_stock_local,
    '/berlin/area/' || d.area_code as area_link
from gentriduck_marts.mart_poi_dominance as d
left join gentriduck_marts.gentrification_index as gi
  on
    gi.area_code = d.area_code and gi.variant = 'live_data' and gi.area_level = 'plr'
    and gi.city_code = 'BER'
    and gi.period_yyyymm = (
        select max(period_yyyymm) from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    )
where
    d.city_code = 'BER'
    and d.is_public_safe = true
    -- area_vintage/weight_variant pinned (#298 finding, see pages/berlin/area/bezirk/[code].md's
    -- header comment) -- without this, the same PLR resurfaces once per boundary vintage x
    -- weighting scheme.
    and d.area_vintage = 'lor_2021'
    and d.weight_variant = 'standard'
    and d.dominance_group = '${x.dom_group.value}'
    and d.snapshot_year = ${x.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 4) = '${b.code}'
order by d.hhi desc
limit 15`),s.$$.dirty[0]&786432&&r(50,Sa=`-- This Prognoseraum's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no PGR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,4) prefix filter this page's own stage_mix/poi_mix queries
-- already use -- a filter, not a new aggregation.
select
    d.area_code,
    coalesce(gi.area_name, d.area_code) as area_name,
    d.hhi,
    d.top_share,
    case when d.is_top_tied then 'Tied (no single leading type)' else d.top_child end as top_child_label,
    d.top_child_offering_tier,
    d.n_children,
    d.group_stock_local,
    '/berlin/area/' || d.area_code as area_link
from gentriduck_marts.mart_poi_dominance as d
left join gentriduck_marts.gentrification_index as gi
  on
    gi.area_code = d.area_code and gi.variant = 'live_data' and gi.area_level = 'plr'
    and gi.city_code = 'BER'
    and gi.period_yyyymm = (
        select max(period_yyyymm) from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    )
where
    d.city_code = 'BER'
    and d.is_public_safe = true
    -- area_vintage/weight_variant pinned (#298 finding, see pages/berlin/area/bezirk/[code].md's
    -- header comment) -- without this, the same PLR resurfaces once per boundary vintage x
    -- weighting scheme.
    and d.area_vintage = 'lor_2021'
    and d.weight_variant = 'standard'
    and d.dominance_group = '${x.dom_group.value}'
    and d.snapshot_year = ${x.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 4) = '${b.code}'
order by d.hhi desc
limit 15`),s.$$.dirty[1]&1966080&&(me||!Te?me||(Ya(Sa,{noResolve:me,...ve}),r(51,Te=!0)):Ya(Sa,{noResolve:me})),s.$$.dirty[0]&524288&&r(53,ue=j`select
    reference_year,
    residents_total,
    age_under18_share,
    age_18_27_share,
    age_27_45_share,
    age_45_65_share,
    age_65plus_share,
    mean_age_years,
    any_indicator_suppressed,
    n_plr
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by reference_year desc
limit 1`),s.$$.dirty[0]&524288&&r(54,ca=`select
    reference_year,
    residents_total,
    age_under18_share,
    age_18_27_share,
    age_27_45_share,
    age_45_65_share,
    age_65plus_share,
    mean_age_years,
    any_indicator_suppressed,
    n_plr
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by reference_year desc
limit 1`),s.$$.dirty[1]&31457280&&(ue||!Pa?ue||(Qe(ca,{noResolve:ue,...Ue}),r(55,Pa=!0)):Qe(ca,{noResolve:ue})),s.$$.dirty[0]&524288&&r(57,$e=j`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by snapshot_year desc
limit 1`),s.$$.dirty[0]&524288&&r(58,we=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
order by snapshot_year desc
limit 1`),s.$$.dirty[1]&503316480&&($e||!ma?$e||(Ge(we,{noResolve:$e,...We}),r(59,ma=!0)):Ge(we,{noResolve:$e})),s.$$.dirty[0]&524288&&r(61,fe=j`-- One row per infrastructure fact: this Prognoseraum vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${b.code}', 1, 2)
            and snapshot_year = (select snapshot_year from latest)
    )
select 1 as sort_order, 'Schools' as indicator, cast(cast(a.n_schools as bigint) as varchar) as area_value, cast(cast(d.n_schools as bigint) as varchar) as district_value
from area_row as a cross join district_row as d
union all
select 2, 'Kindergartens', cast(cast(a.n_kindergartens as bigint) as varchar), cast(cast(d.n_kindergartens as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 3, 'Doctors', cast(cast(a.n_doctors as bigint) as varchar), cast(cast(d.n_doctors as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 4, 'Dentists', cast(cast(a.n_dentists as bigint) as varchar), cast(cast(d.n_dentists as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 5, 'Pharmacies', cast(cast(a.n_pharmacies as bigint) as varchar), cast(cast(d.n_pharmacies as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 6, 'Supermarkets', cast(cast(a.n_supermarkets as bigint) as varchar), cast(cast(d.n_supermarkets as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 7, 'Playgrounds', cast(cast(a.n_playgrounds as bigint) as varchar), cast(cast(d.n_playgrounds as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 8, 'Transit stops', cast(cast(a.n_transit_stops as bigint) as varchar), cast(cast(d.n_transit_stops as bigint) as varchar)
from area_row as a cross join district_row as d
order by sort_order`),s.$$.dirty[0]&524288&&r(62,La=`-- One row per infrastructure fact: this Prognoseraum vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'pgr' and area_code = '${b.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${b.code}', 1, 2)
            and snapshot_year = (select snapshot_year from latest)
    )
select 1 as sort_order, 'Schools' as indicator, cast(cast(a.n_schools as bigint) as varchar) as area_value, cast(cast(d.n_schools as bigint) as varchar) as district_value
from area_row as a cross join district_row as d
union all
select 2, 'Kindergartens', cast(cast(a.n_kindergartens as bigint) as varchar), cast(cast(d.n_kindergartens as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 3, 'Doctors', cast(cast(a.n_doctors as bigint) as varchar), cast(cast(d.n_doctors as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 4, 'Dentists', cast(cast(a.n_dentists as bigint) as varchar), cast(cast(d.n_dentists as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 5, 'Pharmacies', cast(cast(a.n_pharmacies as bigint) as varchar), cast(cast(d.n_pharmacies as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 6, 'Supermarkets', cast(cast(a.n_supermarkets as bigint) as varchar), cast(cast(d.n_supermarkets as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 7, 'Playgrounds', cast(cast(a.n_playgrounds as bigint) as varchar), cast(cast(d.n_playgrounds as bigint) as varchar)
from area_row as a cross join district_row as d
union all
select 8, 'Transit stops', cast(cast(a.n_transit_stops as bigint) as varchar), cast(cast(d.n_transit_stops as bigint) as varchar)
from area_row as a cross join district_row as d
order by sort_order`),s.$$.dirty[1]&1610612736|s.$$.dirty[2]&3&&(fe||!Se?fe||(Xa(La,{noResolve:fe,...Ze}),r(63,Se=!0)):Xa(La,{noResolve:fe})),s.$$.dirty[0]&524288&&r(65,ke=j`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'pgr:' || '${b.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${b.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_vintage = 'lor_2021'
  and area_code = '${b.code}'
union all
select
    'bzr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${_t}/berlin/area/bzr/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 4) = '${b.code}'
order by sort_order, area_name`),s.$$.dirty[0]&524288&&r(66,Re=`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'pgr:' || '${b.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${b.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_vintage = 'lor_2021'
  and area_code = '${b.code}'
union all
select
    'bzr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${_t}/berlin/area/bzr/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 4) = '${b.code}'
order by sort_order, area_name`),s.$$.dirty[2]&60&&(ke||!Je?ke||(Ma(Re,{noResolve:ke,...Ve}),r(67,Je=!0)):Ma(Re,{noResolve:ke})),s.$$.dirty[0]&524288&&r(69,Ye=j`select
    d.area_code,
    coalesce(g.area_name, d.area_code) as area_name,
    d.residents_total,
    '/berlin/area/bzr/' || d.area_code as bzr_link
from gentriduck_marts.mart_area_demographics as d
left join gentriduck_marts.dim_area_geometry as g
  on g.city_code = 'BER' and g.area_level = 'bzr' and g.area_code = d.area_code
where d.city_code = 'BER' and d.area_level = 'bzr'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and d.area_code is not null and trim(d.area_code) <> ''
  and substr(d.area_code, 1, 4) = '${b.code}'
  and d.reference_year = (
      select max(reference_year) from gentriduck_marts.mart_area_demographics
      where city_code = 'BER' and area_level = 'bzr'
  )
order by d.residents_total desc nulls last`),s.$$.dirty[0]&524288&&r(70,Xe=`select
    d.area_code,
    coalesce(g.area_name, d.area_code) as area_name,
    d.residents_total,
    '/berlin/area/bzr/' || d.area_code as bzr_link
from gentriduck_marts.mart_area_demographics as d
left join gentriduck_marts.dim_area_geometry as g
  on g.city_code = 'BER' and g.area_level = 'bzr' and g.area_code = d.area_code
where d.city_code = 'BER' and d.area_level = 'bzr'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and d.area_code is not null and trim(d.area_code) <> ''
  and substr(d.area_code, 1, 4) = '${b.code}'
  and d.reference_year = (
      select max(reference_year) from gentriduck_marts.mart_area_demographics
      where city_code = 'BER' and area_level = 'bzr'
  )
order by d.residents_total desc nulls last`),s.$$.dirty[2]&960&&(Ye||!et?Ye||(Da(Xe,{noResolve:Ye,...ge}),r(71,et=!0)):Da(Xe,{noResolve:Ye})),s.$$.dirty[0]&1&&r(73,a=((S=ga==null?void 0:ga[0])==null?void 0:S.area_name)??null),s.$$.dirty[0]&2|s.$$.dirty[2]&2048&&r(15,i=[{label:"Berlin",href:"/berlin"},{label:"District & area profiles",href:"/berlin/area/bezirk"},...(ra=xe==null?void 0:xe[0])!=null&&ra.bezirk_code?[{label:xe[0].bezirk_name,href:"/berlin/area/bezirk/"+xe[0].bezirk_code}]:[],{label:a??"Prognoseraum"}]),s.$$.dirty[2]&2048&&r(14,o=a?`${a} — Prognoseraum profile · Berlin`:null),s.$$.dirty[0]&4&&r(72,c=ta==null?void 0:ta[0]),s.$$.dirty[2]&1024&&r(13,l=!c||c.n_total==null||Number(c.n_total)===0?null:(()=>{const pa=Number(c.n_total),at=Number(c.n_advanced||0),ea=c.top_stage_share!=null?Number(c.top_stage_share):null,tt=ea!=null&&ea>.5?`<b>${c.top_stage}</b> is the only stage holding a majority (${Math.round(ea*100)}%)`:"no single stage holds a majority";return`<b>${at}</b> of <b>${pa}</b> neighbourhoods (Planungsräume) here are classified <b>4 · Active gentrification</b> or <b>3 · Pioneer signal</b>; ${tt} — a distribution across this Prognoseraum's own neighbourhoods, never a single re-scored gentrification-index value for the Prognoseraum itself.`})())},[ga,xe,ta,le,xa,qa,ce,Ba,Ke,Ca,ja,Ha,Be,l,o,i,T,f,x,b,oa,aa,ze,ka,je,se,Ra,He,Me,he,De,_e,de,Ae,Ee,qe,Fe,ie,za,_a,Ie,oe,Ea,Oe,be,ye,te,da,ve,me,Sa,Te,Ue,ue,ca,Pa,We,$e,we,ma,Ze,fe,La,Se,Ve,ke,Re,Je,ge,Ye,Xe,et,c,a,u]}class Jn extends Ar{constructor(t){super(),Fr(this,t,Bn,Sn,Br,{data:16},null,[-1,-1,-1,-1])}}export{Jn as component};
