import{s as Lr,d as _,i as d,a as pe,b as x,c as b,h as jr,e as E,f as Bt,g as Ja,j as L,k as C,l as v,m as z,t as j,n as cr,o as Hr,p as Mr,q as Pr,r as Dr,u as J,v as Ar,H as Fr,w as Et}from"../chunks/scheduler.wXRIqz25.js";import{S as Ir,i as Nr,d as $,t as p,a as m,c as re,m as w,b as k,e as R,g as ne}from"../chunks/index.uz5rP6Z2.js";import{A as Or,P as Ur}from"../chunks/PageTitle.B5TEl8EZ.js";import{A as Qr}from"../chunks/AreaDrilldownMap.lxMJWjpo.js";import{F as Wr}from"../chunks/FooterNav.REYSnvqk.js";import{H as Zr}from"../chunks/Hero.C0o6T8tj.js";import{S as Kr}from"../chunks/StageNumberLegend.DOZy85Oa.js";import{S as Vr}from"../chunks/StatusTrendLegend.CS5WnfS4.js";import{D as jt,C as aa}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{b as dt,w as Jr}from"../chunks/entry.D70xqLjQ.js";import{A as fa}from"../chunks/Alert.B8qUuXfp.js";import{e as Yr,s as Gr,Q as Ce,p as Xr,a as mr,r as ur,C as en}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as H}from"../chunks/setTrackProxy.Cyfckp0w.js";import{D as fr,a as ua}from"../chunks/Dropdown.Cne6NDcT.js";import{p as an}from"../chunks/stores.B9edxtqY.js";import{Q as Le}from"../chunks/QueryViewer.JI7xtbep.js";import{B as Mt}from"../chunks/BarChart.m9qzGDhR.js";import{B as Ht}from"../chunks/BigValue.l9yri5qh.js";import{p as tn}from"../chunks/profile.BW8tN6E9.js";function rn(s){var i;let t,r=(S.title??((i=S.og)==null?void 0:i.title))+"",a;return{c(){t=z("h1"),a=j(r),this.h()},l(l){t=E(l,"H1",{class:!0});var c=Ja(t);a=L(c,r),c.forEach(_),this.h()},h(){x(t,"class","title")},m(l,c){d(l,t,c),pe(t,a)},p:J,d(l){l&&_(t)}}}function nn(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:J,p:J,d:J}}function sn(s){var c;let t,r,a,i,l;return document.title=t=S.title??((c=S.og)==null?void 0:c.title),{c(){r=v(),a=z("meta"),i=v(),l=z("meta"),this.h()},l(o){r=b(o),a=E(o,"META",{property:!0,content:!0}),i=b(o),l=E(o,"META",{name:!0,content:!0}),this.h()},h(){var o,u;x(a,"property","og:title"),x(a,"content",((o=S.og)==null?void 0:o.title)??S.title),x(l,"name","twitter:title"),x(l,"content",((u=S.og)==null?void 0:u.title)??S.title)},m(o,u){d(o,r,u),d(o,a,u),d(o,i,u),d(o,l,u)},p(o,u){var h;u&0&&t!==(t=S.title??((h=S.og)==null?void 0:h.title))&&(document.title=t)},d(o){o&&(_(r),_(a),_(i),_(l))}}}function on(s){var l,c;let t,r,a=(S.description||((l=S.og)==null?void 0:l.description))&&ln(),i=((c=S.og)==null?void 0:c.image)&&_n();return{c(){a&&a.c(),t=v(),i&&i.c(),r=Bt()},l(o){a&&a.l(o),t=b(o),i&&i.l(o),r=Bt()},m(o,u){a&&a.m(o,u),d(o,t,u),i&&i.m(o,u),d(o,r,u)},p(o,u){var h,q;(S.description||(h=S.og)!=null&&h.description)&&a.p(o,u),(q=S.og)!=null&&q.image&&i.p(o,u)},d(o){o&&(_(t),_(r)),a&&a.d(o),i&&i.d(o)}}}function ln(s){let t,r,a,i,l;return{c(){t=z("meta"),r=v(),a=z("meta"),i=v(),l=z("meta"),this.h()},l(c){t=E(c,"META",{name:!0,content:!0}),r=b(c),a=E(c,"META",{property:!0,content:!0}),i=b(c),l=E(c,"META",{name:!0,content:!0}),this.h()},h(){var c,o,u;x(t,"name","description"),x(t,"content",S.description??((c=S.og)==null?void 0:c.description)),x(a,"property","og:description"),x(a,"content",((o=S.og)==null?void 0:o.description)??S.description),x(l,"name","twitter:description"),x(l,"content",((u=S.og)==null?void 0:u.description)??S.description)},m(c,o){d(c,t,o),d(c,r,o),d(c,a,o),d(c,i,o),d(c,l,o)},p:J,d(c){c&&(_(t),_(r),_(a),_(i),_(l))}}}function _n(s){let t,r,a;return{c(){t=z("meta"),r=v(),a=z("meta"),this.h()},l(i){t=E(i,"META",{property:!0,content:!0}),r=b(i),a=E(i,"META",{name:!0,content:!0}),this.h()},h(){var i,l;x(t,"property","og:image"),x(t,"content",mr((i=S.og)==null?void 0:i.image)),x(a,"name","twitter:image"),x(a,"content",mr((l=S.og)==null?void 0:l.image))},m(i,l){d(i,t,l),d(i,r,l),d(i,a,l)},p:J,d(i){i&&(_(t),_(r),_(a))}}}function gr(s){let t,r;return t=new Le({props:{queryID:"bzr_name",queryResult:s[0]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&1&&(l.queryResult=a[0]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function pr(s){let t,r;return t=new Le({props:{queryID:"pgr_name",queryResult:s[1]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&2&&(l.queryResult=a[1]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function dn(s){let t,r="Prognoseraum profile";return{c(){t=z("a"),t.textContent=r,this.h()},l(a){t=E(a,"A",{href:!0,"data-svelte-h":!0}),C(t)!=="svelte-1u8s2sp"&&(t.textContent=r),this.h()},h(){x(t,"href","/gentriduck/berlin/area/bezirk")},m(a,i){d(a,t,i)},p:J,d(a){a&&_(t)}}}function cn(s){let t,r=s[1][0].area_name+"",a,i;return{c(){t=z("a"),a=j(r),this.h()},l(l){t=E(l,"A",{href:!0});var c=Ja(t);a=L(c,r),c.forEach(_),this.h()},h(){x(t,"href",i="/gentriduck/berlin/area/pgr/"+s[1][0].area_code)},m(l,c){d(l,t,c),pe(t,a)},p(l,c){c[0]&2&&r!==(r=l[1][0].area_name+"")&&Et(a,r),c[0]&2&&i!==(i="/gentriduck/berlin/area/pgr/"+l[1][0].area_code)&&x(t,"href",i)},d(l){l&&_(t)}}}function mn(s){let t,r,a="sums and population-weighted averages",i,l,c="methodology page",o;return{c(){t=j("Figures on this page are "),r=z("b"),r.textContent=a,i=j(` of this Bezirksregion's
  neighbourhoods — never a separately re-scored index. Each neighbourhood below has its own full
  profile (index, trajectory, commercial mix) — see the
  `),l=z("a"),l.textContent=c,o=j(" for why this coarser grain is not re-scored."),this.h()},l(u){t=L(u,"Figures on this page are "),r=E(u,"B",{"data-svelte-h":!0}),C(r)!=="svelte-rhlwxq"&&(r.textContent=a),i=L(u,` of this Bezirksregion's
  neighbourhoods — never a separately re-scored index. Each neighbourhood below has its own full
  profile (index, trajectory, commercial mix) — see the
  `),l=E(u,"A",{href:!0,"data-svelte-h":!0}),C(l)!=="svelte-1l2pw3"&&(l.textContent=c),o=L(u," for why this coarser grain is not re-scored."),this.h()},h(){x(l,"href","/gentriduck/methodology")},m(u,h){d(u,t,h),d(u,r,h),d(u,i,h),d(u,l,h),d(u,o,h)},p:J,d(u){u&&(_(t),_(r),_(i),_(l),_(o))}}}function hr(s){let t,r;return t=new Le({props:{queryID:"stage_mix",queryResult:s[3]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&8&&(l.queryResult=a[3]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function yr(s){let t,r;return t=new Le({props:{queryID:"stage_mix_summary",queryResult:s[2]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&4&&(l.queryResult=a[2]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function un(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[gn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[3]&4&&(l.$$scope={dirty:i,ctx:a}),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function fn(s){let t,r;return{c(){t=z("p"),r=new Fr(!1),this.h()},l(a){t=E(a,"P",{});var i=Ja(t);r=Ar(i,!1),i.forEach(_),this.h()},h(){r.a=null},m(a,i){d(a,t,i),r.m(s[13],t)},p(a,i){i[0]&8192&&r.p(a[13])},i:J,o:J,d(a){a&&_(t)}}}function gn(s){let t;return{c(){t=j("No neighbourhood-stage data available for this area.")},l(r){t=L(r,"No neighbourhood-stage data available for this area.")},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function br(s){let t,r;return t=new Le({props:{queryID:"poi_mix",queryResult:s[4]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&16&&(l.queryResult=a[4]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function pn(s){let t,r="Bezirksregion (BZR) is this project's recommended public headline scale",a,i,l="Offering Advantage decoder",c;return{c(){t=z("b"),t.textContent=r,a=j(` for anything
  coarser than a single neighbourhood — stabler than a single Kiez (PLR), and less individually
  identifying, while still keeping meaningfully more resolution than a whole district. See the
  `),i=z("a"),i.textContent=l,c=j(` for the full "dial, not a ladder"
  framing.`),this.h()},l(o){t=E(o,"B",{"data-svelte-h":!0}),C(t)!=="svelte-9u1cbs"&&(t.textContent=r),a=L(o,` for anything
  coarser than a single neighbourhood — stabler than a single Kiez (PLR), and less individually
  identifying, while still keeping meaningfully more resolution than a whole district. See the
  `),i=E(o,"A",{href:!0,"data-svelte-h":!0}),C(i)!=="svelte-168mye8"&&(i.textContent=l),c=L(o,` for the full "dial, not a ladder"
  framing.`),this.h()},h(){x(i,"href","/gentriduck/methodology-oa-modes")},m(o,u){d(o,t,u),d(o,a,u),d(o,i,u),d(o,c,u)},p:J,d(o){o&&(_(t),_(a),_(i),_(c))}}}function vr(s){let t,r;return t=new Le({props:{queryID:"oa_arealevel",queryResult:s[5]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&32&&(l.queryResult=a[5]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function $r(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[hn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function hn(s){let t,r="MAUP fragility disclosure (always shown at this grain).",a,i,l="Offering Advantage decoder",c;return{c(){t=z("b"),t.textContent=r,a=j(` PLR-vs-BZR rankings for the
  canonical nested location quotient correlate only moderately (pooled Spearman ρ ≈ 0.66, below this
  project's own 0.7 stability threshold) — this Bezirksregion's apparent rank in a domain can
  genuinely shift depending on the spatial scale read. See the
  `),i=z("a"),i.textContent=l,c=j(" §4/§7 for the full finding."),this.h()},l(o){t=E(o,"B",{"data-svelte-h":!0}),C(t)!=="svelte-1impqbu"&&(t.textContent=r),a=L(o,` PLR-vs-BZR rankings for the
  canonical nested location quotient correlate only moderately (pooled Spearman ρ ≈ 0.66, below this
  project's own 0.7 stability threshold) — this Bezirksregion's apparent rank in a domain can
  genuinely shift depending on the spatial scale read. See the
  `),i=E(o,"A",{href:!0,"data-svelte-h":!0}),C(i)!=="svelte-168mye8"&&(i.textContent=l),c=L(o," §4/§7 for the full finding."),this.h()},h(){x(i,"href","/gentriduck/methodology-oa-modes")},m(o,u){d(o,t,u),d(o,a,u),d(o,i,u),d(o,c,u)},p:J,d(o){o&&(_(t),_(a),_(i),_(c))}}}function yn(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[vn]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[3]&4&&(l.$$scope={dirty:i,ctx:a}),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function bn(s){let t,r;return t=new Mt({props:{data:s[5],x:"poi_domain_h",y:"pct_vs_baseline",title:"Offering Advantage vs. Berlin average, by domain",yAxisTitle:"% vs. citywide average",swapXY:"true",emptySet:"warn",emptyMessage:"No Offering Advantage data for this Bezirksregion."}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&32&&(l.data=a[5]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function vn(s){let t;return{c(){t=j("No Offering Advantage data for this Bezirksregion.")},l(r){t=L(r,"No Offering Advantage data for this Bezirksregion.")},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function wr(s){let t,r;return t=new fa({props:{status:"info",$$slots:{default:[$n]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function $n(s){let t;return{c(){t=j(`Domain(s) with too few mapped places to compute a stable ratio at this grain are omitted from the
  chart above ("too thinly observed to characterize", never "commercially dead") — this rarely
  triggers at BZR grain, since coarser levels pool far more POIs per area than a single
  neighbourhood.`)},l(r){t=L(r,`Domain(s) with too few mapped places to compute a stable ratio at this grain are omitted from the
  chart above ("too thinly observed to characterize", never "commercially dead") — this rarely
  triggers at BZR grain, since coarser levels pool far more POIs per area than a single
  neighbourhood.`)},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function wn(s){let t,r="Dominance is sign-blind",a,i,l="Offering Advantage decoder",c;return{c(){t=z("b"),t.textContent=r,a=j(` — a high concentration figure says only that a group's mix is
  concentrated in the named leading type, never whether that is an up-market or down-market shift.
  Read it alongside each neighbourhood's own status/dynamism trajectory. Cuisine-typed dominance is
  barred from this table (public-safe groups only); see the
  `),i=z("a"),i.textContent=l,c=j(" §5 for the full ethics note."),this.h()},l(o){t=E(o,"B",{"data-svelte-h":!0}),C(t)!=="svelte-1m1shgn"&&(t.textContent=r),a=L(o,` — a high concentration figure says only that a group's mix is
  concentrated in the named leading type, never whether that is an up-market or down-market shift.
  Read it alongside each neighbourhood's own status/dynamism trajectory. Cuisine-typed dominance is
  barred from this table (public-safe groups only); see the
  `),i=E(o,"A",{href:!0,"data-svelte-h":!0}),C(i)!=="svelte-168mye8"&&(i.textContent=l),c=L(o," §5 for the full ethics note."),this.h()},h(){x(i,"href","/gentriduck/methodology-oa-modes")},m(o,u){d(o,t,u),d(o,a,u),d(o,i,u),d(o,c,u)},p:J,d(o){o&&(_(t),_(a),_(i),_(c))}}}function kn(s){let t,r,a,i,l,c,o,u;return t=new ua({props:{value:"gastronomy_category",valueLabel:"Gastronomy (Café / Restaurant / Fast Food)"}}),a=new ua({props:{value:"retail_category",valueLabel:"Retail (12 categories)"}}),l=new ua({props:{value:"entertainment_category",valueLabel:"Entertainment (Bar / Nightlife / Culture / Leisure)"}}),o=new ua({props:{value:"wellness_curated",valueLabel:"Wellness / fitness (curated cross-domain group)"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(l.$$.fragment),c=v(),R(o.$$.fragment)},l(h){k(t.$$.fragment,h),r=b(h),k(a.$$.fragment,h),i=b(h),k(l.$$.fragment,h),c=b(h),k(o.$$.fragment,h)},m(h,q){w(t,h,q),d(h,r,q),w(a,h,q),d(h,i,q),w(l,h,q),d(h,c,q),w(o,h,q),u=!0},p:J,i(h){u||(m(t.$$.fragment,h),m(a.$$.fragment,h),m(l.$$.fragment,h),m(o.$$.fragment,h),u=!0)},o(h){p(t.$$.fragment,h),p(a.$$.fragment,h),p(l.$$.fragment,h),p(o.$$.fragment,h),u=!1},d(h){h&&(_(r),_(i),_(c)),$(t,h),$(a,h),$(l,h),$(o,h)}}}function Rn(s){let t,r,a,i,l,c,o,u,h,q,f,M;return t=new ua({props:{value:"2025",valueLabel:"2025"}}),a=new ua({props:{value:"2024",valueLabel:"2024"}}),l=new ua({props:{value:"2023",valueLabel:"2023"}}),o=new ua({props:{value:"2022",valueLabel:"2022"}}),h=new ua({props:{value:"2021",valueLabel:"2021"}}),f=new ua({props:{value:"2020",valueLabel:"2020"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(l.$$.fragment),c=v(),R(o.$$.fragment),u=v(),R(h.$$.fragment),q=v(),R(f.$$.fragment)},l(g){k(t.$$.fragment,g),r=b(g),k(a.$$.fragment,g),i=b(g),k(l.$$.fragment,g),c=b(g),k(o.$$.fragment,g),u=b(g),k(h.$$.fragment,g),q=b(g),k(f.$$.fragment,g)},m(g,B){w(t,g,B),d(g,r,B),w(a,g,B),d(g,i,B),w(l,g,B),d(g,c,B),w(o,g,B),d(g,u,B),w(h,g,B),d(g,q,B),w(f,g,B),M=!0},p:J,i(g){M||(m(t.$$.fragment,g),m(a.$$.fragment,g),m(l.$$.fragment,g),m(o.$$.fragment,g),m(h.$$.fragment,g),m(f.$$.fragment,g),M=!0)},o(g){p(t.$$.fragment,g),p(a.$$.fragment,g),p(l.$$.fragment,g),p(o.$$.fragment,g),p(h.$$.fragment,g),p(f.$$.fragment,g),M=!1},d(g){g&&(_(r),_(i),_(c),_(u),_(q)),$(t,g),$(a,g),$(l,g),$(o,g),$(h,g),$(f,g)}}}function kr(s){let t,r;return t=new Le({props:{queryID:"dom_suppressed_count",queryResult:s[6]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&64&&(l.queryResult=a[6]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function xn(s){let t,r=(s[6][0]?s[6][0].n_suppressed:0)+"",a,i,l=(s[6][0]?s[6][0].n_suppressed+s[6][0].n_shown:0)+"",c,o,u;return{c(){t=z("b"),a=j(r),i=j(" of "),c=j(l),o=j(" neighbourhoods here are suppressed below as too thinly observed to characterize"),u=j(' — never read that as "commercially dead," only as "too few businesses in this group here to say anything about the mix."')},l(h){t=E(h,"B",{});var q=Ja(t);a=L(q,r),i=L(q," of "),c=L(q,l),o=L(q," neighbourhoods here are suppressed below as too thinly observed to characterize"),q.forEach(_),u=L(h,' — never read that as "commercially dead," only as "too few businesses in this group here to say anything about the mix."')},m(h,q){d(h,t,q),pe(t,a),pe(t,i),pe(t,c),pe(t,o),d(h,u,q)},p(h,q){q[0]&64&&r!==(r=(h[6][0]?h[6][0].n_suppressed:0)+"")&&Et(a,r),q[0]&64&&l!==(l=(h[6][0]?h[6][0].n_suppressed+h[6][0].n_shown:0)+"")&&Et(c,l)},d(h){h&&(_(t),_(u))}}}function Rr(s){let t,r;return t=new Le({props:{queryID:"dominance_children",queryResult:s[7]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&128&&(l.queryResult=a[7]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Bn(s){let t,r,a,i,l,c,o,u,h,q,f,M;return t=new aa({props:{id:"area_name",title:"Neighbourhood (PLR)"}}),a=new aa({props:{id:"hhi",title:"HHI (higher = more concentrated)",fmt:"num2"}}),l=new aa({props:{id:"top_share",title:"Top-share",fmt:"pct1"}}),o=new aa({props:{id:"top_child_label",title:"Leading type"}}),h=new aa({props:{id:"n_children",title:"Types in this group here"}}),f=new aa({props:{id:"group_stock_local",title:"Group's total POI count here",fmt:"num0"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(l.$$.fragment),c=v(),R(o.$$.fragment),u=v(),R(h.$$.fragment),q=v(),R(f.$$.fragment)},l(g){k(t.$$.fragment,g),r=b(g),k(a.$$.fragment,g),i=b(g),k(l.$$.fragment,g),c=b(g),k(o.$$.fragment,g),u=b(g),k(h.$$.fragment,g),q=b(g),k(f.$$.fragment,g)},m(g,B){w(t,g,B),d(g,r,B),w(a,g,B),d(g,i,B),w(l,g,B),d(g,c,B),w(o,g,B),d(g,u,B),w(h,g,B),d(g,q,B),w(f,g,B),M=!0},p:J,i(g){M||(m(t.$$.fragment,g),m(a.$$.fragment,g),m(l.$$.fragment,g),m(o.$$.fragment,g),m(h.$$.fragment,g),m(f.$$.fragment,g),M=!0)},o(g){p(t.$$.fragment,g),p(a.$$.fragment,g),p(l.$$.fragment,g),p(o.$$.fragment,g),p(h.$$.fragment,g),p(f.$$.fragment,g),M=!1},d(g){g&&(_(r),_(i),_(c),_(u),_(q)),$(t,g),$(a,g),$(l,g),$(o,g),$(h,g),$(f,g)}}}function xr(s){let t,r;return t=new Le({props:{queryID:"demographics",queryResult:s[8]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&256&&(l.queryResult=a[8]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Br(s){let t,r;return t=new fa({props:{status:"warning",$$slots:{default:[En]},$$scope:{ctx:s}}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function En(s){let t;return{c(){t=j(`At least one constituent neighbourhood had a suppressed EWR cell (small-count privacy rule) —
  this area's figures may understate the true total.`)},l(r){t=L(r,`At least one constituent neighbourhood had a suppressed EWR cell (small-count privacy rule) —
  this area's figures may understate the true total.`)},m(r,a){d(r,t,a)},d(r){r&&_(t)}}}function Er(s){let t,r;return t=new Le({props:{queryID:"amenities_current",queryResult:s[9]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&512&&(l.queryResult=a[9]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function zr(s){let t,r;return t=new Le({props:{queryID:"amenities_table",queryResult:s[10]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&1024&&(l.queryResult=a[10]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function zn(s){let t;return{c(){t=j("No amenity data is available for this area yet.")},l(r){t=L(r,"No amenity data is available for this area yet.")},m(r,a){d(r,t,a)},p:J,d(r){r&&_(t)}}}function qn(s){let t,r,a=s[9][0].snapshot_year+"",i,l;return{c(){t=j("Based on OpenStreetMap tagging as of "),r=z("b"),i=j(a),l=j(`, this Bezirksregion
has the everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},l(c){t=L(c,"Based on OpenStreetMap tagging as of "),r=E(c,"B",{});var o=Ja(r);i=L(o,a),o.forEach(_),l=L(c,`, this Bezirksregion
has the everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},m(c,o){d(c,t,o),d(c,r,o),pe(r,i),d(c,l,o)},p(c,o){o[0]&512&&a!==(a=c[9][0].snapshot_year+"")&&Et(i,a)},d(c){c&&(_(t),_(r),_(l))}}}function Tn(s){let t,r,a,i,l,c;return t=new aa({props:{id:"indicator",title:"Infrastructure"}}),a=new aa({props:{id:"area_value",title:"This Bezirksregion"}}),l=new aa({props:{id:"district_value",title:"District total"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(l.$$.fragment)},l(o){k(t.$$.fragment,o),r=b(o),k(a.$$.fragment,o),i=b(o),k(l.$$.fragment,o)},m(o,u){w(t,o,u),d(o,r,u),w(a,o,u),d(o,i,u),w(l,o,u),c=!0},p:J,i(o){c||(m(t.$$.fragment,o),m(a.$$.fragment,o),m(l.$$.fragment,o),c=!0)},o(o){p(t.$$.fragment,o),p(a.$$.fragment,o),p(l.$$.fragment,o),c=!1},d(o){o&&(_(r),_(i)),$(t,o),$(a,o),$(l,o)}}}function Sn(s){let t,r,a="0",i,l,c="open-data",o;return{c(){t=j("These figures come from OpenStreetMap tagging, not an official registry. A "),r=z("b"),r.textContent=a,i=j(` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),l=z("a"),l.textContent=c,o=j(` page for
  more on this project's data-completeness caveats generally.`),this.h()},l(u){t=L(u,"These figures come from OpenStreetMap tagging, not an official registry. A "),r=E(u,"B",{"data-svelte-h":!0}),C(r)!=="svelte-12bhsds"&&(r.textContent=a),i=L(u,` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),l=E(u,"A",{href:!0,"data-svelte-h":!0}),C(l)!=="svelte-1jijq3i"&&(l.textContent=c),o=L(u,` page for
  more on this project's data-completeness caveats generally.`),this.h()},h(){x(l,"href","/gentriduck/open-data")},m(u,h){d(u,t,h),d(u,r,h),d(u,i,h),d(u,l,h),d(u,o,h)},p:J,d(u){u&&(_(t),_(r),_(i),_(l),_(o))}}}function qr(s){let t,r;return t=new Le({props:{queryID:"minimap_areas",queryResult:s[11]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&2048&&(l.queryResult=a[11]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Tr(s){let t,r;return t=new Le({props:{queryID:"children",queryResult:s[12]}}),{c(){R(t.$$.fragment)},l(a){k(t.$$.fragment,a)},m(a,i){w(t,a,i),r=!0},p(a,i){const l={};i[0]&4096&&(l.queryResult=a[12]),t.$set(l)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){p(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Cn(s){let t,r,a,i,l,c;return t=new aa({props:{id:"area_name",title:"Neighbourhood (PLR)"}}),a=new aa({props:{id:"stage",title:"Stage",wrap:"true"}}),l=new aa({props:{id:"status_trend",title:"Status trend"}}),{c(){R(t.$$.fragment),r=v(),R(a.$$.fragment),i=v(),R(l.$$.fragment)},l(o){k(t.$$.fragment,o),r=b(o),k(a.$$.fragment,o),i=b(o),k(l.$$.fragment,o)},m(o,u){w(t,o,u),d(o,r,u),w(a,o,u),d(o,i,u),w(l,o,u),c=!0},p:J,i(o){c||(m(t.$$.fragment,o),m(a.$$.fragment,o),m(l.$$.fragment,o),c=!0)},o(o){p(t.$$.fragment,o),p(a.$$.fragment,o),p(l.$$.fragment,o),c=!1},d(o){o&&(_(r),_(i)),$(t,o),$(a,o),$(l,o)}}}function Ln(s){var Jt;let t,r,a,i,l,c,o,u,h,q,f,M,g,B,it,Y,y,oa="all districts",ta,xe,ga="full neighbourhood list",ka,je,He,se,Ra='<a href="#social-status--trajectory">Social status &amp; trajectory</a>',Be,Me,Ya=`Every neighbourhood (Planungsraum) in this Bezirksregion is individually classified into one of six
gentrification stages (see <a href="/gentriduck/methodology" class="markdown">methodology</a>). This page reports the <strong class="markdown">distribution</strong> of
those neighbourhood-level stages — never a single re-scored index value for the Bezirksregion
itself, since averaging ordinal stage codes across such different neighbourhoods would mask exactly
the neighbourhood-to-neighbourhood heterogeneity gentrification tracking depends on (see &quot;Honest
caveats&quot; below).`,Pe,he,De,le,_e,la,de,Ae,Ee,ra,ze,Ga='<a href="#commercial-mix--offering-advantage">Commercial mix &amp; Offering Advantage</a>',Fe,ie,xa='<a href="#mapped-places">Mapped places</a>',Ba,_a,Ie,Ne,oe,Ea='<a href="#offering-advantage-across-the-area-hierarchy">Offering Advantage across the area hierarchy</a>',za,Oe,qa,ye,be,te,ce,da,Wa=s[5].some(Sr),ve,me,Ta=`Values shown are the canonical nested location quotient, summed up from constituent
neighbourhoods&#39; counts and re-computed at this grain (never averaged — ADR-0024 D2) — the same
already-published figure this project publishes, not a new statistic. See the
<a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> for the other eight calculation methods and the
full roll-up rule.`,Sa,qe,Xa='<a href="#within-group-dominance">Within-group dominance</a>',Ue,ue,ca,Qe,Ca,We,Ze,$e,we,La,ma,Ke,Ve,fe,ja=`A high HHI/top-share here says only that a neighbourhood&#39;s mix is concentrated in the named leading
type — never, by itself, whether that concentration is an up-market or down-market signal. Compare
against each neighbourhood&#39;s own status/dynamism trajectory before drawing any conclusion. See the
<a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> for the full dominance methodology.`,Ha,Te,et='<a href="#people--structure">People &amp; structure</a>',Je,ke,Re,Ma,Ye,Pa,ge,Ge,Xe,Se,at='<a href="#amenities--everyday-infrastructure">Amenities &amp; everyday infrastructure</a>',Da,T,na,pa,tt,ea,rt,Aa,ct,Za,Pt=`This block is a plain inventory, not a recommendation — it never ranks or scores this area against
others, and makes no claim about whether it is a good or bad place to live.`,mt,ha,Dt='<a href="#where-this-area-sits">Where this area sits</a>',ut,nt,Fa,ft,ya,At='<a href="#neighbourhoods-planungsräume-in-this-bezirksregion">Neighbourhoods (Planungsräume) in this Bezirksregion</a>',gt,st,Ia,pt,Ka,ht,ba,Ft='<a href="#honest-caveats">Honest caveats</a>',yt,Na,It=`<li class="markdown"><strong class="markdown">This page never shows a single re-scored gentrification-index value for this Bezirksregion</strong> —
only the distribution of its constituent neighbourhoods&#39; (Planungsräume) own stages. A population-
weighted average of ordinal stage/Dynamik classes would violate this project&#39;s own &quot;never average
ordinal class codes&quot; rule and would describe no actual neighbourhood while masking exactly the
frontier heterogeneity gentrification tracking depends on (see
<code class="markdown">docs/epic-i/I-coarse-index-geo-decision.md</code> / <code class="markdown">docs/epic-i/I-coarse-index-domain-decision.md</code>,
both <strong class="markdown">decline</strong> the coarse-grain point value).</li> <li class="markdown"><strong class="markdown">Offering Advantage and within-group dominance figures on this page describe the whole pooled
Bezirksregion, not any one neighbourhood inside it</strong> — see the MAUP fragility disclosure above, and
the <a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> before comparing areas.</li> <li class="markdown">Figures on this page are <strong class="markdown">sums and population-weighted averages</strong> of this Bezirksregion&#39;s
neighbourhoods, never observed at the Bezirksregion level itself. Land value and estimated rent
are only published at the individual-neighbourhood grain — see any neighbourhood&#39;s own page
(linked above) for those figures.</li> <li class="markdown">See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources §6</a> for the full list of project-wide limitations
(ecological fallacy, no displacement measurement, OSM completeness bias, and more).</li>`,bt,va,Nt='<a href="#further-reading">Further reading</a>',vt,Oa,Ot=`See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources</a> for what the index means and why coarser grains are
reported as distributions rather than a re-scored value, <a href="/gentriduck/berlin/area-detail" class="markdown">browse by district</a>
for other areas, or drill into any of this Bezirksregion&#39;s own neighbourhoods above for the full
profile, index, and trajectory.`,$t,ot,wt,Va,kt,$a=typeof S<"u"&&(S.title||((Jt=S.og)==null?void 0:Jt.title))&&S.hide_title!==!0&&rn();function Cr(e,n){var ae;return typeof S<"u"&&(S.title||(ae=S.og)!=null&&ae.title)?sn:nn}let lt=Cr()(s),wa=typeof S=="object"&&on(),P=s[0]&&gr(s),D=s[1]&&pr(s);u=new Or({props:{crumbs:s[15]}}),q=new Ur({props:{title:s[14]}}),M=new Zr({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence",title:(s[0][0]&&s[0][0].area_name)+" — Bezirksregion profile",lede:"Population, composition, and neighbourhood-stage mix for this Bezirksregion, summed and recomputed from its constituent Planungsräume — never a re-scored index at this grain."}});function Ut(e,n){var ae;return(ae=e[1][0])!=null&&ae.area_code?cn:dn}let Rt=Ut(s),sa=Rt(s);je=new fa({props:{status:"info",$$slots:{default:[mn]},$$scope:{ctx:s}}});let A=s[3]&&hr(s),F=s[2]&&yr(s);const Qt=[fn,un],Ua=[];function Wt(e,n){return e[13]?0:1}le=Wt(s),_e=Ua[le]=Qt[le](s),de=new Mt({props:{data:s[3],x:"stage",y:"n_areas",title:"Neighbourhoods by stage",swapXY:"true",sort:"false",chartAreaHeight:"300",echartsOptions:{yAxis:{axisLabel:{width:130,overflow:"break",interval:0,hideOverlap:!1}},grid:{left:16,containLabel:!0}}}}),Ee=new Kr({});let I=s[4]&&br(s);Ie=new Mt({props:{data:s[4],x:"poi_category_h",y:"poi_count",title:"Mapped places by category (latest snapshot)",swapXY:"true"}}),Oe=new fa({props:{status:"info",$$slots:{default:[pn]},$$scope:{ctx:s}}});let N=s[5]&&vr(s),G=s[5][0]&&s[5][0].maup_caveat_required&&$r(s);const Zt=[bn,yn],Qa=[];function Kt(e,n){return e[5].length>0?0:1}te=Kt(s),ce=Qa[te]=Zt[te](s);let X=Wa&&wr(s);ue=new fa({props:{status:"info",$$slots:{default:[wn]},$$scope:{ctx:s}}}),Qe=new fr({props:{name:"dom_group",title:"Business group",defaultValue:"gastronomy_category",$$slots:{default:[kn]},$$scope:{ctx:s}}}),We=new fr({props:{name:"dom_year",title:"Year",defaultValue:"2025",$$slots:{default:[Rn]},$$scope:{ctx:s}}});let O=s[6]&&kr(s);we=new fa({props:{status:"info",$$slots:{default:[xn]},$$scope:{ctx:s}}});let U=s[7]&&Rr(s);Ke=new jt({props:{data:s[7],rows:"15",link:"area_link",emptySet:"warn",emptyMessage:"No non-suppressed neighbourhoods for this group/year in this Bezirksregion.",$$slots:{default:[Bn]},$$scope:{ctx:s}}});let Q=s[8]&&xr(s);Re=new Ht({props:{data:s[8],value:"residents_total",title:"Residents (latest EWR year)",fmt:"num0",emptySet:"warn"}}),Ye=new Ht({props:{data:s[8],value:"n_plr",title:"Constituent neighbourhoods (Planungsräume)",emptySet:"warn"}}),ge=new Ht({props:{data:s[8],value:"mean_age_years",title:"Mean age (years)",fmt:"num1",emptySet:"warn"}});let ee=s[8]&&s[8][0]&&s[8][0].any_indicator_suppressed&&Br(s),W=s[9]&&Er(s),Z=s[10]&&zr(s);function Vt(e,n){var ae;return(ae=e[9][0])!=null&&ae.snapshot_year?qn:zn}let xt=Vt(s),ia=xt(s);ea=new jt({props:{data:s[10],rows:"8",emptySet:"warn",emptyMessage:"No amenity data for this area.",$$slots:{default:[Tn]},$$scope:{ctx:s}}}),Aa=new fa({props:{status:"info",$$slots:{default:[Sn]},$$scope:{ctx:s}}});let K=s[11]&&qr(s);Fa=new Qr({props:{data:s[11],geoJsonUrl:`${dt}/geo/bzr_plr_drilldown.geojson`,title:(s[0][0]?s[0][0].area_name:"This Bezirksregion")+" and its neighbourhoods"}});let V=s[12]&&Tr(s);return Ia=new jt({props:{data:s[12],rows:"20",link:"area_link",$$slots:{default:[Cn]},$$scope:{ctx:s}}}),Ka=new Vr({}),Va=new Wr({}),{c(){$a&&$a.c(),t=v(),lt.c(),r=z("meta"),a=z("meta"),wa&&wa.c(),i=Bt(),l=v(),P&&P.c(),c=v(),D&&D.c(),o=v(),R(u.$$.fragment),h=v(),R(q.$$.fragment),f=v(),R(M.$$.fragment),g=v(),B=z("p"),it=j("Up: "),sa.c(),Y=j(" · "),y=z("a"),y.textContent=oa,ta=j(" · "),xe=z("a"),xe.textContent=ga,ka=v(),R(je.$$.fragment),He=v(),se=z("h2"),se.innerHTML=Ra,Be=v(),Me=z("p"),Me.innerHTML=Ya,Pe=v(),A&&A.c(),he=v(),F&&F.c(),De=v(),_e.c(),la=v(),R(de.$$.fragment),Ae=v(),R(Ee.$$.fragment),ra=v(),ze=z("h2"),ze.innerHTML=Ga,Fe=v(),ie=z("h3"),ie.innerHTML=xa,Ba=v(),I&&I.c(),_a=v(),R(Ie.$$.fragment),Ne=v(),oe=z("h3"),oe.innerHTML=Ea,za=v(),R(Oe.$$.fragment),qa=v(),N&&N.c(),ye=v(),G&&G.c(),be=v(),ce.c(),da=v(),X&&X.c(),ve=v(),me=z("p"),me.innerHTML=Ta,Sa=v(),qe=z("h2"),qe.innerHTML=Xa,Ue=v(),R(ue.$$.fragment),ca=v(),R(Qe.$$.fragment),Ca=v(),R(We.$$.fragment),Ze=v(),O&&O.c(),$e=v(),R(we.$$.fragment),La=v(),U&&U.c(),ma=v(),R(Ke.$$.fragment),Ve=v(),fe=z("p"),fe.innerHTML=ja,Ha=v(),Te=z("h2"),Te.innerHTML=et,Je=v(),Q&&Q.c(),ke=v(),R(Re.$$.fragment),Ma=v(),R(Ye.$$.fragment),Pa=v(),R(ge.$$.fragment),Ge=v(),ee&&ee.c(),Xe=v(),Se=z("h2"),Se.innerHTML=at,Da=v(),W&&W.c(),T=v(),Z&&Z.c(),na=v(),pa=z("p"),ia.c(),tt=v(),R(ea.$$.fragment),rt=v(),R(Aa.$$.fragment),ct=v(),Za=z("p"),Za.textContent=Pt,mt=v(),ha=z("h2"),ha.innerHTML=Dt,ut=v(),K&&K.c(),nt=v(),R(Fa.$$.fragment),ft=v(),ya=z("h3"),ya.innerHTML=At,gt=v(),V&&V.c(),st=v(),R(Ia.$$.fragment),pt=v(),R(Ka.$$.fragment),ht=v(),ba=z("h2"),ba.innerHTML=Ft,yt=v(),Na=z("ul"),Na.innerHTML=It,bt=v(),va=z("h2"),va.innerHTML=Nt,vt=v(),Oa=z("p"),Oa.innerHTML=Ot,$t=v(),ot=z("hr"),wt=v(),R(Va.$$.fragment),this.h()},l(e){$a&&$a.l(e),t=b(e);const n=jr("svelte-2igo1p",document.head);lt.l(n),r=E(n,"META",{name:!0,content:!0}),a=E(n,"META",{name:!0,content:!0}),wa&&wa.l(n),i=Bt(),n.forEach(_),l=b(e),P&&P.l(e),c=b(e),D&&D.l(e),o=b(e),k(u.$$.fragment,e),h=b(e),k(q.$$.fragment,e),f=b(e),k(M.$$.fragment,e),g=b(e),B=E(e,"P",{});var ae=Ja(B);it=L(ae,"Up: "),sa.l(ae),Y=L(ae," · "),y=E(ae,"A",{href:!0,"data-svelte-h":!0}),C(y)!=="svelte-6j2qr0"&&(y.textContent=oa),ta=L(ae," · "),xe=E(ae,"A",{href:!0,"data-svelte-h":!0}),C(xe)!=="svelte-z78e0k"&&(xe.textContent=ga),ae.forEach(_),ka=b(e),k(je.$$.fragment,e),He=b(e),se=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(se)!=="svelte-14f17uo"&&(se.innerHTML=Ra),Be=b(e),Me=E(e,"P",{class:!0,"data-svelte-h":!0}),C(Me)!=="svelte-9cztr0"&&(Me.innerHTML=Ya),Pe=b(e),A&&A.l(e),he=b(e),F&&F.l(e),De=b(e),_e.l(e),la=b(e),k(de.$$.fragment,e),Ae=b(e),k(Ee.$$.fragment,e),ra=b(e),ze=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(ze)!=="svelte-1i9w9pn"&&(ze.innerHTML=Ga),Fe=b(e),ie=E(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),C(ie)!=="svelte-3hvew3"&&(ie.innerHTML=xa),Ba=b(e),I&&I.l(e),_a=b(e),k(Ie.$$.fragment,e),Ne=b(e),oe=E(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),C(oe)!=="svelte-5mc7pd"&&(oe.innerHTML=Ea),za=b(e),k(Oe.$$.fragment,e),qa=b(e),N&&N.l(e),ye=b(e),G&&G.l(e),be=b(e),ce.l(e),da=b(e),X&&X.l(e),ve=b(e),me=E(e,"P",{class:!0,"data-svelte-h":!0}),C(me)!=="svelte-1q1lnxb"&&(me.innerHTML=Ta),Sa=b(e),qe=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(qe)!=="svelte-4kb45v"&&(qe.innerHTML=Xa),Ue=b(e),k(ue.$$.fragment,e),ca=b(e),k(Qe.$$.fragment,e),Ca=b(e),k(We.$$.fragment,e),Ze=b(e),O&&O.l(e),$e=b(e),k(we.$$.fragment,e),La=b(e),U&&U.l(e),ma=b(e),k(Ke.$$.fragment,e),Ve=b(e),fe=E(e,"P",{class:!0,"data-svelte-h":!0}),C(fe)!=="svelte-1xa7bh7"&&(fe.innerHTML=ja),Ha=b(e),Te=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(Te)!=="svelte-1mdzqzc"&&(Te.innerHTML=et),Je=b(e),Q&&Q.l(e),ke=b(e),k(Re.$$.fragment,e),Ma=b(e),k(Ye.$$.fragment,e),Pa=b(e),k(ge.$$.fragment,e),Ge=b(e),ee&&ee.l(e),Xe=b(e),Se=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(Se)!=="svelte-12k6lqd"&&(Se.innerHTML=at),Da=b(e),W&&W.l(e),T=b(e),Z&&Z.l(e),na=b(e),pa=E(e,"P",{});var _t=Ja(pa);ia.l(_t),_t.forEach(_),tt=b(e),k(ea.$$.fragment,e),rt=b(e),k(Aa.$$.fragment,e),ct=b(e),Za=E(e,"P",{"data-svelte-h":!0}),C(Za)!=="svelte-ja6pm6"&&(Za.textContent=Pt),mt=b(e),ha=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(ha)!=="svelte-60cjj9"&&(ha.innerHTML=Dt),ut=b(e),K&&K.l(e),nt=b(e),k(Fa.$$.fragment,e),ft=b(e),ya=E(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),C(ya)!=="svelte-fqpmt1"&&(ya.innerHTML=At),gt=b(e),V&&V.l(e),st=b(e),k(Ia.$$.fragment,e),pt=b(e),k(Ka.$$.fragment,e),ht=b(e),ba=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(ba)!=="svelte-ad0syq"&&(ba.innerHTML=Ft),yt=b(e),Na=E(e,"UL",{class:!0,"data-svelte-h":!0}),C(Na)!=="svelte-1eqtvvm"&&(Na.innerHTML=It),bt=b(e),va=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),C(va)!=="svelte-oimjns"&&(va.innerHTML=Nt),vt=b(e),Oa=E(e,"P",{class:!0,"data-svelte-h":!0}),C(Oa)!=="svelte-4b8jxq"&&(Oa.innerHTML=Ot),$t=b(e),ot=E(e,"HR",{class:!0}),wt=b(e),k(Va.$$.fragment,e),this.h()},h(){x(r,"name","twitter:card"),x(r,"content","summary_large_image"),x(a,"name","twitter:site"),x(a,"content","@evidence_dev"),x(y,"href","/gentriduck/berlin/area/bezirk"),x(xe,"href","/gentriduck/berlin/area"),x(se,"class","markdown"),x(se,"id","social-status--trajectory"),x(Me,"class","markdown"),x(ze,"class","markdown"),x(ze,"id","commercial-mix--offering-advantage"),x(ie,"class","markdown"),x(ie,"id","mapped-places"),x(oe,"class","markdown"),x(oe,"id","offering-advantage-across-the-area-hierarchy"),x(me,"class","markdown"),x(qe,"class","markdown"),x(qe,"id","within-group-dominance"),x(fe,"class","markdown"),x(Te,"class","markdown"),x(Te,"id","people--structure"),x(Se,"class","markdown"),x(Se,"id","amenities--everyday-infrastructure"),x(ha,"class","markdown"),x(ha,"id","where-this-area-sits"),x(ya,"class","markdown"),x(ya,"id","neighbourhoods-planungsräume-in-this-bezirksregion"),x(ba,"class","markdown"),x(ba,"id","honest-caveats"),x(Na,"class","markdown"),x(va,"class","markdown"),x(va,"id","further-reading"),x(Oa,"class","markdown"),x(ot,"class","markdown")},m(e,n){$a&&$a.m(e,n),d(e,t,n),lt.m(document.head,null),pe(document.head,r),pe(document.head,a),wa&&wa.m(document.head,null),pe(document.head,i),d(e,l,n),P&&P.m(e,n),d(e,c,n),D&&D.m(e,n),d(e,o,n),w(u,e,n),d(e,h,n),w(q,e,n),d(e,f,n),w(M,e,n),d(e,g,n),d(e,B,n),pe(B,it),sa.m(B,null),pe(B,Y),pe(B,y),pe(B,ta),pe(B,xe),d(e,ka,n),w(je,e,n),d(e,He,n),d(e,se,n),d(e,Be,n),d(e,Me,n),d(e,Pe,n),A&&A.m(e,n),d(e,he,n),F&&F.m(e,n),d(e,De,n),Ua[le].m(e,n),d(e,la,n),w(de,e,n),d(e,Ae,n),w(Ee,e,n),d(e,ra,n),d(e,ze,n),d(e,Fe,n),d(e,ie,n),d(e,Ba,n),I&&I.m(e,n),d(e,_a,n),w(Ie,e,n),d(e,Ne,n),d(e,oe,n),d(e,za,n),w(Oe,e,n),d(e,qa,n),N&&N.m(e,n),d(e,ye,n),G&&G.m(e,n),d(e,be,n),Qa[te].m(e,n),d(e,da,n),X&&X.m(e,n),d(e,ve,n),d(e,me,n),d(e,Sa,n),d(e,qe,n),d(e,Ue,n),w(ue,e,n),d(e,ca,n),w(Qe,e,n),d(e,Ca,n),w(We,e,n),d(e,Ze,n),O&&O.m(e,n),d(e,$e,n),w(we,e,n),d(e,La,n),U&&U.m(e,n),d(e,ma,n),w(Ke,e,n),d(e,Ve,n),d(e,fe,n),d(e,Ha,n),d(e,Te,n),d(e,Je,n),Q&&Q.m(e,n),d(e,ke,n),w(Re,e,n),d(e,Ma,n),w(Ye,e,n),d(e,Pa,n),w(ge,e,n),d(e,Ge,n),ee&&ee.m(e,n),d(e,Xe,n),d(e,Se,n),d(e,Da,n),W&&W.m(e,n),d(e,T,n),Z&&Z.m(e,n),d(e,na,n),d(e,pa,n),ia.m(pa,null),d(e,tt,n),w(ea,e,n),d(e,rt,n),w(Aa,e,n),d(e,ct,n),d(e,Za,n),d(e,mt,n),d(e,ha,n),d(e,ut,n),K&&K.m(e,n),d(e,nt,n),w(Fa,e,n),d(e,ft,n),d(e,ya,n),d(e,gt,n),V&&V.m(e,n),d(e,st,n),w(Ia,e,n),d(e,pt,n),w(Ka,e,n),d(e,ht,n),d(e,ba,n),d(e,yt,n),d(e,Na,n),d(e,bt,n),d(e,va,n),d(e,vt,n),d(e,Oa,n),d(e,$t,n),d(e,ot,n),d(e,wt,n),w(Va,e,n),kt=!0},p(e,n){var dr;typeof S<"u"&&(S.title||(dr=S.og)!=null&&dr.title)&&S.hide_title!==!0&&$a.p(e,n),lt.p(e,n),typeof S=="object"&&wa.p(e,n),e[0]?P?(P.p(e,n),n[0]&1&&m(P,1)):(P=gr(e),P.c(),m(P,1),P.m(c.parentNode,c)):P&&(ne(),p(P,1,1,()=>{P=null}),re()),e[1]?D?(D.p(e,n),n[0]&2&&m(D,1)):(D=pr(e),D.c(),m(D,1),D.m(o.parentNode,o)):D&&(ne(),p(D,1,1,()=>{D=null}),re());const ae={};n[0]&32768&&(ae.crumbs=e[15]),u.$set(ae);const _t={};n[0]&16384&&(_t.title=e[14]),q.$set(_t);const Yt={};n[0]&1&&(Yt.title=(e[0][0]&&e[0][0].area_name)+" — Bezirksregion profile"),M.$set(Yt),Rt===(Rt=Ut(e))&&sa?sa.p(e,n):(sa.d(1),sa=Rt(e),sa&&(sa.c(),sa.m(B,Y)));const Gt={};n[3]&4&&(Gt.$$scope={dirty:n,ctx:e}),je.$set(Gt),e[3]?A?(A.p(e,n),n[0]&8&&m(A,1)):(A=hr(e),A.c(),m(A,1),A.m(he.parentNode,he)):A&&(ne(),p(A,1,1,()=>{A=null}),re()),e[2]?F?(F.p(e,n),n[0]&4&&m(F,1)):(F=yr(e),F.c(),m(F,1),F.m(De.parentNode,De)):F&&(ne(),p(F,1,1,()=>{F=null}),re());let zt=le;le=Wt(e),le===zt?Ua[le].p(e,n):(ne(),p(Ua[zt],1,1,()=>{Ua[zt]=null}),re(),_e=Ua[le],_e?_e.p(e,n):(_e=Ua[le]=Qt[le](e),_e.c()),m(_e,1),_e.m(la.parentNode,la));const Xt={};n[0]&8&&(Xt.data=e[3]),de.$set(Xt),e[4]?I?(I.p(e,n),n[0]&16&&m(I,1)):(I=br(e),I.c(),m(I,1),I.m(_a.parentNode,_a)):I&&(ne(),p(I,1,1,()=>{I=null}),re());const er={};n[0]&16&&(er.data=e[4]),Ie.$set(er);const ar={};n[3]&4&&(ar.$$scope={dirty:n,ctx:e}),Oe.$set(ar),e[5]?N?(N.p(e,n),n[0]&32&&m(N,1)):(N=vr(e),N.c(),m(N,1),N.m(ye.parentNode,ye)):N&&(ne(),p(N,1,1,()=>{N=null}),re()),e[5][0]&&e[5][0].maup_caveat_required?G?n[0]&32&&m(G,1):(G=$r(e),G.c(),m(G,1),G.m(be.parentNode,be)):G&&(ne(),p(G,1,1,()=>{G=null}),re());let qt=te;te=Kt(e),te===qt?Qa[te].p(e,n):(ne(),p(Qa[qt],1,1,()=>{Qa[qt]=null}),re(),ce=Qa[te],ce?ce.p(e,n):(ce=Qa[te]=Zt[te](e),ce.c()),m(ce,1),ce.m(da.parentNode,da)),n[0]&32&&(Wa=e[5].some(Sr)),Wa?X?n[0]&32&&m(X,1):(X=wr(e),X.c(),m(X,1),X.m(ve.parentNode,ve)):X&&(ne(),p(X,1,1,()=>{X=null}),re());const tr={};n[3]&4&&(tr.$$scope={dirty:n,ctx:e}),ue.$set(tr);const rr={};n[3]&4&&(rr.$$scope={dirty:n,ctx:e}),Qe.$set(rr);const nr={};n[3]&4&&(nr.$$scope={dirty:n,ctx:e}),We.$set(nr),e[6]?O?(O.p(e,n),n[0]&64&&m(O,1)):(O=kr(e),O.c(),m(O,1),O.m($e.parentNode,$e)):O&&(ne(),p(O,1,1,()=>{O=null}),re());const sr={};n[0]&64|n[3]&4&&(sr.$$scope={dirty:n,ctx:e}),we.$set(sr),e[7]?U?(U.p(e,n),n[0]&128&&m(U,1)):(U=Rr(e),U.c(),m(U,1),U.m(ma.parentNode,ma)):U&&(ne(),p(U,1,1,()=>{U=null}),re());const Tt={};n[0]&128&&(Tt.data=e[7]),n[3]&4&&(Tt.$$scope={dirty:n,ctx:e}),Ke.$set(Tt),e[8]?Q?(Q.p(e,n),n[0]&256&&m(Q,1)):(Q=xr(e),Q.c(),m(Q,1),Q.m(ke.parentNode,ke)):Q&&(ne(),p(Q,1,1,()=>{Q=null}),re());const ir={};n[0]&256&&(ir.data=e[8]),Re.$set(ir);const or={};n[0]&256&&(or.data=e[8]),Ye.$set(or);const lr={};n[0]&256&&(lr.data=e[8]),ge.$set(lr),e[8]&&e[8][0]&&e[8][0].any_indicator_suppressed?ee?n[0]&256&&m(ee,1):(ee=Br(e),ee.c(),m(ee,1),ee.m(Xe.parentNode,Xe)):ee&&(ne(),p(ee,1,1,()=>{ee=null}),re()),e[9]?W?(W.p(e,n),n[0]&512&&m(W,1)):(W=Er(e),W.c(),m(W,1),W.m(T.parentNode,T)):W&&(ne(),p(W,1,1,()=>{W=null}),re()),e[10]?Z?(Z.p(e,n),n[0]&1024&&m(Z,1)):(Z=zr(e),Z.c(),m(Z,1),Z.m(na.parentNode,na)):Z&&(ne(),p(Z,1,1,()=>{Z=null}),re()),xt===(xt=Vt(e))&&ia?ia.p(e,n):(ia.d(1),ia=xt(e),ia&&(ia.c(),ia.m(pa,null)));const St={};n[0]&1024&&(St.data=e[10]),n[3]&4&&(St.$$scope={dirty:n,ctx:e}),ea.$set(St);const _r={};n[3]&4&&(_r.$$scope={dirty:n,ctx:e}),Aa.$set(_r),e[11]?K?(K.p(e,n),n[0]&2048&&m(K,1)):(K=qr(e),K.c(),m(K,1),K.m(nt.parentNode,nt)):K&&(ne(),p(K,1,1,()=>{K=null}),re());const Ct={};n[0]&2048&&(Ct.data=e[11]),n[0]&1&&(Ct.title=(e[0][0]?e[0][0].area_name:"This Bezirksregion")+" and its neighbourhoods"),Fa.$set(Ct),e[12]?V?(V.p(e,n),n[0]&4096&&m(V,1)):(V=Tr(e),V.c(),m(V,1),V.m(st.parentNode,st)):V&&(ne(),p(V,1,1,()=>{V=null}),re());const Lt={};n[0]&4096&&(Lt.data=e[12]),n[3]&4&&(Lt.$$scope={dirty:n,ctx:e}),Ia.$set(Lt)},i(e){kt||(m(P),m(D),m(u.$$.fragment,e),m(q.$$.fragment,e),m(M.$$.fragment,e),m(je.$$.fragment,e),m(A),m(F),m(_e),m(de.$$.fragment,e),m(Ee.$$.fragment,e),m(I),m(Ie.$$.fragment,e),m(Oe.$$.fragment,e),m(N),m(G),m(ce),m(X),m(ue.$$.fragment,e),m(Qe.$$.fragment,e),m(We.$$.fragment,e),m(O),m(we.$$.fragment,e),m(U),m(Ke.$$.fragment,e),m(Q),m(Re.$$.fragment,e),m(Ye.$$.fragment,e),m(ge.$$.fragment,e),m(ee),m(W),m(Z),m(ea.$$.fragment,e),m(Aa.$$.fragment,e),m(K),m(Fa.$$.fragment,e),m(V),m(Ia.$$.fragment,e),m(Ka.$$.fragment,e),m(Va.$$.fragment,e),kt=!0)},o(e){p(P),p(D),p(u.$$.fragment,e),p(q.$$.fragment,e),p(M.$$.fragment,e),p(je.$$.fragment,e),p(A),p(F),p(_e),p(de.$$.fragment,e),p(Ee.$$.fragment,e),p(I),p(Ie.$$.fragment,e),p(Oe.$$.fragment,e),p(N),p(G),p(ce),p(X),p(ue.$$.fragment,e),p(Qe.$$.fragment,e),p(We.$$.fragment,e),p(O),p(we.$$.fragment,e),p(U),p(Ke.$$.fragment,e),p(Q),p(Re.$$.fragment,e),p(Ye.$$.fragment,e),p(ge.$$.fragment,e),p(ee),p(W),p(Z),p(ea.$$.fragment,e),p(Aa.$$.fragment,e),p(K),p(Fa.$$.fragment,e),p(V),p(Ia.$$.fragment,e),p(Ka.$$.fragment,e),p(Va.$$.fragment,e),kt=!1},d(e){e&&(_(t),_(l),_(c),_(o),_(h),_(f),_(g),_(B),_(ka),_(He),_(se),_(Be),_(Me),_(Pe),_(he),_(De),_(la),_(Ae),_(ra),_(ze),_(Fe),_(ie),_(Ba),_(_a),_(Ne),_(oe),_(za),_(qa),_(ye),_(be),_(da),_(ve),_(me),_(Sa),_(qe),_(Ue),_(ca),_(Ca),_(Ze),_($e),_(La),_(ma),_(Ve),_(fe),_(Ha),_(Te),_(Je),_(ke),_(Ma),_(Pa),_(Ge),_(Xe),_(Se),_(Da),_(T),_(na),_(pa),_(tt),_(rt),_(ct),_(Za),_(mt),_(ha),_(ut),_(nt),_(ft),_(ya),_(gt),_(st),_(pt),_(ht),_(ba),_(yt),_(Na),_(bt),_(va),_(vt),_(Oa),_($t),_(ot),_(wt)),$a&&$a.d(e),lt.d(e),_(r),_(a),wa&&wa.d(e),_(i),P&&P.d(e),D&&D.d(e),$(u,e),$(q,e),$(M,e),sa.d(),$(je,e),A&&A.d(e),F&&F.d(e),Ua[le].d(e),$(de,e),$(Ee,e),I&&I.d(e),$(Ie,e),$(Oe,e),N&&N.d(e),G&&G.d(e),Qa[te].d(e),X&&X.d(e),$(ue,e),$(Qe,e),$(We,e),O&&O.d(e),$(we,e),U&&U.d(e),$(Ke,e),Q&&Q.d(e),$(Re,e),$(Ye,e),$(ge,e),ee&&ee.d(e),W&&W.d(e),Z&&Z.d(e),ia.d(),$(ea,e),$(Aa,e),K&&K.d(e),$(Fa,e),V&&V.d(e),$(Ia,e),$(Ka,e),$(Va,e)}}}const S={},Sr=s=>s.oa_domain_min_base_flag;function jn(s,t,r){let a,i,l,c,o,u,h;cr(s,an,T=>r(74,u=T)),cr(s,ur,T=>r(78,h=T));let{data:q}=t,{data:f={},customFormattingSettings:M,__db:g,inputs:B}=q;Hr(ur,h="a84918331b5c343c58cc632906369951",h);let it=Yr(Jr(B));Mr(it.subscribe(T=>r(18,B=T))),Pr(en,{getCustomFormats:()=>M.customFormats||[]});const Y=(T,na)=>tn(g.query,T,{query_name:na});Gr(Y);let y=u.params;Dr(()=>!0);let oa={initialData:void 0,initialError:void 0},ta=H`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
limit 1`,xe=`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
limit 1`;f.bzr_name_data&&(f.bzr_name_data instanceof Error?oa.initialError=f.bzr_name_data:oa.initialData=f.bzr_name_data,f.bzr_name_columns&&(oa.knownColumns=f.bzr_name_columns));let ga,ka=!1;const je=Ce.createReactive({callback:T=>{r(0,ga=T)},execFn:Y},{id:"bzr_name",...oa});je(xe,{noResolve:ta,...oa}),globalThis[Symbol.for("bzr_name")]={get value(){return ga}};let He={initialData:void 0,initialError:void 0},se=H`select area_code, area_name, '/berlin/area/pgr/' || area_code as pgr_link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = substr('${y.code}', 1, 4)
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  -- (dim_area_geometry.area_code has no nulls today; this belt-and-suspenders check just makes
  -- sure a future regression there can't feed a null into pgr_link / the Up-link below.)
  and area_code is not null and trim(area_code) <> ''
limit 1`,Ra=`select area_code, area_name, '/berlin/area/pgr/' || area_code as pgr_link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = substr('${y.code}', 1, 4)
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  -- (dim_area_geometry.area_code has no nulls today; this belt-and-suspenders check just makes
  -- sure a future regression there can't feed a null into pgr_link / the Up-link below.)
  and area_code is not null and trim(area_code) <> ''
limit 1`;f.pgr_name_data&&(f.pgr_name_data instanceof Error?He.initialError=f.pgr_name_data:He.initialData=f.pgr_name_data,f.pgr_name_columns&&(He.knownColumns=f.pgr_name_columns));let Be,Me=!1;const Ya=Ce.createReactive({callback:T=>{r(1,Be=T)},execFn:Y},{id:"pgr_name",...He});Ya(Ra,{noResolve:se,...He}),globalThis[Symbol.for("pgr_name")]={get value(){return Be}};let Pe={initialData:void 0,initialError:void 0},he=H`-- #358: stage_label/stage_number are the dbt display columns (spec §1); no raw key, NULL
-- and the old 'uninhabited / no data' bucket read "No stage on record".
select
    stage_label as stage,
    stage_number,
    count(*) as n_areas
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and substr(area_code, 1, 6) = '${y.code}'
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
  and substr(area_code, 1, 6) = '${y.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`;f.stage_mix_data&&(f.stage_mix_data instanceof Error?Pe.initialError=f.stage_mix_data:Pe.initialData=f.stage_mix_data,f.stage_mix_columns&&(Pe.knownColumns=f.stage_mix_columns));let le,_e=!1;const la=Ce.createReactive({callback:T=>{r(3,le=T)},execFn:Y},{id:"stage_mix",...Pe});la(De,{noResolve:he,...Pe}),globalThis[Symbol.for("stage_mix")]={get value(){return le}};let de={initialData:void 0,initialError:void 0},Ae=H`-- Modal stage + heterogeneity flag, computed from the SAME stage_mix rows above (no new query
-- logic) -- see pages/berlin/area/bezirk/[code].md's matching query for the full rationale.
with
    mix as (
        select
            stage_label as stage,
            stage_number,
            count(*) as n_areas
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
          and substr(area_code, 1, 6) = '${y.code}'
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
          and substr(area_code, 1, 6) = '${y.code}'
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
from totals as t cross join top cross join advanced as a`;f.stage_mix_summary_data&&(f.stage_mix_summary_data instanceof Error?de.initialError=f.stage_mix_summary_data:de.initialData=f.stage_mix_summary_data,f.stage_mix_summary_columns&&(de.knownColumns=f.stage_mix_summary_columns));let ra,ze=!1;const Ga=Ce.createReactive({callback:T=>{r(2,ra=T)},execFn:Y},{id:"stage_mix_summary",...de});Ga(Ee,{noResolve:Ae,...de}),globalThis[Symbol.for("stage_mix_summary")]={get value(){return ra}};let Fe={initialData:void 0,initialError:void 0},ie=H`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 6) = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`,xa=`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 6) = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`;f.poi_mix_data&&(f.poi_mix_data instanceof Error?Fe.initialError=f.poi_mix_data:Fe.initialData=f.poi_mix_data,f.poi_mix_columns&&(Fe.knownColumns=f.poi_mix_columns));let Ba,_a=!1;const Ie=Ce.createReactive({callback:T=>{r(4,Ba=T)},execFn:Y},{id:"poi_mix",...Fe});Ie(xa,{noResolve:ie,...Fe}),globalThis[Symbol.for("poi_mix")]={get value(){return Ba}};let Ne={initialData:void 0,initialError:void 0},oe=H`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'bzr' and area_code = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'bzr' and area_code = '${y.code}'
  )
order by oa_domain desc`,Ea=`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'bzr' and area_code = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'bzr' and area_code = '${y.code}'
  )
order by oa_domain desc`;f.oa_arealevel_data&&(f.oa_arealevel_data instanceof Error?Ne.initialError=f.oa_arealevel_data:Ne.initialData=f.oa_arealevel_data,f.oa_arealevel_columns&&(Ne.knownColumns=f.oa_arealevel_columns));let za,Oe=!1;const qa=Ce.createReactive({callback:T=>{r(5,za=T)},execFn:Y},{id:"oa_arealevel",...Ne});qa(Ea,{noResolve:oe,...Ne}),globalThis[Symbol.for("oa_arealevel")]={get value(){return za}};let ye={initialData:void 0,initialError:void 0},be=H`select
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
  and dominance_group = '${B.dom_group.value}'
  and snapshot_year = ${B.dom_year.value}
  and substr(area_code, 1, 6) = '${y.code}'`,te=`select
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
  and dominance_group = '${B.dom_group.value}'
  and snapshot_year = ${B.dom_year.value}
  and substr(area_code, 1, 6) = '${y.code}'`;f.dom_suppressed_count_data&&(f.dom_suppressed_count_data instanceof Error?ye.initialError=f.dom_suppressed_count_data:ye.initialData=f.dom_suppressed_count_data,f.dom_suppressed_count_columns&&(ye.knownColumns=f.dom_suppressed_count_columns));let ce,da=!1;const Wa=Ce.createReactive({callback:T=>{r(6,ce=T)},execFn:Y},{id:"dom_suppressed_count",...ye});Wa(te,{noResolve:be,...ye}),globalThis[Symbol.for("dom_suppressed_count")]={get value(){return ce}};let ve={initialData:void 0,initialError:void 0},me=H`-- This Bezirksregion's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no BZR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,6) prefix filter this page already uses for every other
-- children query -- a filter, not a new aggregation.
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
    and d.dominance_group = '${B.dom_group.value}'
    and d.snapshot_year = ${B.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 6) = '${y.code}'
order by d.hhi desc
limit 15`,Ta=`-- This Bezirksregion's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no BZR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,6) prefix filter this page already uses for every other
-- children query -- a filter, not a new aggregation.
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
    and d.dominance_group = '${B.dom_group.value}'
    and d.snapshot_year = ${B.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 6) = '${y.code}'
order by d.hhi desc
limit 15`;f.dominance_children_data&&(f.dominance_children_data instanceof Error?ve.initialError=f.dominance_children_data:ve.initialData=f.dominance_children_data,f.dominance_children_columns&&(ve.knownColumns=f.dominance_children_columns));let Sa,qe=!1;const Xa=Ce.createReactive({callback:T=>{r(7,Sa=T)},execFn:Y},{id:"dominance_children",...ve});Xa(Ta,{noResolve:me,...ve}),globalThis[Symbol.for("dominance_children")]={get value(){return Sa}};let Ue={initialData:void 0,initialError:void 0},ue=H`select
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
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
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
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
order by reference_year desc
limit 1`;f.demographics_data&&(f.demographics_data instanceof Error?Ue.initialError=f.demographics_data:Ue.initialData=f.demographics_data,f.demographics_columns&&(Ue.knownColumns=f.demographics_columns));let Qe,Ca=!1;const We=Ce.createReactive({callback:T=>{r(8,Qe=T)},execFn:Y},{id:"demographics",...Ue});We(ca,{noResolve:ue,...Ue}),globalThis[Symbol.for("demographics")]={get value(){return Qe}};let Ze={initialData:void 0,initialError:void 0},$e=H`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
order by snapshot_year desc
limit 1`,we=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
order by snapshot_year desc
limit 1`;f.amenities_current_data&&(f.amenities_current_data instanceof Error?Ze.initialError=f.amenities_current_data:Ze.initialData=f.amenities_current_data,f.amenities_current_columns&&(Ze.knownColumns=f.amenities_current_columns));let La,ma=!1;const Ke=Ce.createReactive({callback:T=>{r(9,La=T)},execFn:Y},{id:"amenities_current",...Ze});Ke(we,{noResolve:$e,...Ze}),globalThis[Symbol.for("amenities_current")]={get value(){return La}};let Ve={initialData:void 0,initialError:void 0},fe=H`-- One row per infrastructure fact: this Bezirksregion vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${y.code}', 1, 2)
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
order by sort_order`,ja=`-- One row per infrastructure fact: this Bezirksregion vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${y.code}', 1, 2)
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
order by sort_order`;f.amenities_table_data&&(f.amenities_table_data instanceof Error?Ve.initialError=f.amenities_table_data:Ve.initialData=f.amenities_table_data,f.amenities_table_columns&&(Ve.knownColumns=f.amenities_table_columns));let Ha,Te=!1;const et=Ce.createReactive({callback:T=>{r(10,Ha=T)},execFn:Y},{id:"amenities_table",...Ve});et(ja,{noResolve:fe,...Ve}),globalThis[Symbol.for("amenities_table")]={get value(){return Ha}};let Je={initialData:void 0,initialError:void 0},ke=H`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'bzr:' || '${y.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${y.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code = '${y.code}'
union all
select
    'plr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${dt}/berlin/area/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
order by sort_order, area_name`,Re=`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'bzr:' || '${y.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${y.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code = '${y.code}'
union all
select
    'plr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${dt}/berlin/area/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
order by sort_order, area_name`;f.minimap_areas_data&&(f.minimap_areas_data instanceof Error?Je.initialError=f.minimap_areas_data:Je.initialData=f.minimap_areas_data,f.minimap_areas_columns&&(Je.knownColumns=f.minimap_areas_columns));let Ma,Ye=!1;const Pa=Ce.createReactive({callback:T=>{r(11,Ma=T)},execFn:Y},{id:"minimap_areas",...Je});Pa(Re,{noResolve:ke,...Je}),globalThis[Symbol.for("minimap_areas")]={get value(){return Ma}};let ge={initialData:void 0,initialError:void 0},Ge=H`select
    area_code,
    area_name,
    stage_label as stage,
    status_trend,
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
-- #358 (spec §3): cycle order, then name, then code; user-sortable.
order by stage_number nulls last, area_name, area_code`,Xe=`select
    area_code,
    area_name,
    stage_label as stage,
    status_trend,
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
-- #358 (spec §3): cycle order, then name, then code; user-sortable.
order by stage_number nulls last, area_name, area_code`;f.children_data&&(f.children_data instanceof Error?ge.initialError=f.children_data:ge.initialData=f.children_data,f.children_columns&&(ge.knownColumns=f.children_columns));let Se,at=!1;const Da=Ce.createReactive({callback:T=>{r(12,Se=T)},execFn:Y},{id:"children",...ge});return Da(Xe,{noResolve:Ge,...ge}),globalThis[Symbol.for("children")]={get value(){return Se}},s.$$set=T=>{"data"in T&&r(16,q=T.data)},s.$$.update=()=>{var T,na;s.$$.dirty[0]&65536&&r(17,{data:f={},customFormattingSettings:M,__db:g}=q,f),s.$$.dirty[0]&131072&&Xr.set(Object.keys(f).length>0),s.$$.dirty[2]&4096&&r(19,y=u.params),s.$$.dirty[0]&524288&&r(21,ta=H`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
limit 1`),s.$$.dirty[0]&524288&&r(22,xe=`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
limit 1`),s.$$.dirty[0]&15728640&&(ta||!ka?ta||(je(xe,{noResolve:ta,...oa}),r(23,ka=!0)):je(xe,{noResolve:ta})),s.$$.dirty[0]&524288&&r(25,se=H`select area_code, area_name, '/berlin/area/pgr/' || area_code as pgr_link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = substr('${y.code}', 1, 4)
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  -- (dim_area_geometry.area_code has no nulls today; this belt-and-suspenders check just makes
  -- sure a future regression there can't feed a null into pgr_link / the Up-link below.)
  and area_code is not null and trim(area_code) <> ''
limit 1`),s.$$.dirty[0]&524288&&r(26,Ra=`select area_code, area_name, '/berlin/area/pgr/' || area_code as pgr_link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'pgr' and area_code = substr('${y.code}', 1, 4)
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  -- (dim_area_geometry.area_code has no nulls today; this belt-and-suspenders check just makes
  -- sure a future regression there can't feed a null into pgr_link / the Up-link below.)
  and area_code is not null and trim(area_code) <> ''
limit 1`),s.$$.dirty[0]&251658240&&(se||!Me?se||(Ya(Ra,{noResolve:se,...He}),r(27,Me=!0)):Ya(Ra,{noResolve:se})),s.$$.dirty[0]&524288&&r(29,he=H`-- #358: stage_label/stage_number are the dbt display columns (spec §1); no raw key, NULL
-- and the old 'uninhabited / no data' bucket read "No stage on record".
select
    stage_label as stage,
    stage_number,
    count(*) as n_areas
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and substr(area_code, 1, 6) = '${y.code}'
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
  and substr(area_code, 1, 6) = '${y.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(he||!_e?he||(la(De,{noResolve:he,...Pe}),r(31,_e=!0)):la(De,{noResolve:he})),s.$$.dirty[0]&524288&&r(33,Ae=H`-- Modal stage + heterogeneity flag, computed from the SAME stage_mix rows above (no new query
-- logic) -- see pages/berlin/area/bezirk/[code].md's matching query for the full rationale.
with
    mix as (
        select
            stage_label as stage,
            stage_number,
            count(*) as n_areas
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
          and substr(area_code, 1, 6) = '${y.code}'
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
          and substr(area_code, 1, 6) = '${y.code}'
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
from totals as t cross join top cross join advanced as a`),s.$$.dirty[1]&30&&(Ae||!ze?Ae||(Ga(Ee,{noResolve:Ae,...de}),r(35,ze=!0)):Ga(Ee,{noResolve:Ae})),s.$$.dirty[0]&524288&&r(37,ie=H`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 6) = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`),s.$$.dirty[0]&524288&&r(38,xa=`select
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021'
  and substr(area_code, 1, 6) = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'BER' and area_vintage = 'lor_2021'
  )
group by all
order by poi_count desc`),s.$$.dirty[1]&480&&(ie||!_a?ie||(Ie(xa,{noResolve:ie,...Fe}),r(39,_a=!0)):Ie(xa,{noResolve:ie})),s.$$.dirty[0]&524288&&r(41,oe=H`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'bzr' and area_code = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'bzr' and area_code = '${y.code}'
  )
order by oa_domain desc`),s.$$.dirty[0]&524288&&r(42,Ea=`select
    poi_domain_h,
    case when oa_domain_min_base_flag then null else oa_domain end as oa_domain,
    case when oa_domain_min_base_flag then null else (oa_domain - 1) * 100 end as pct_vs_baseline,
    oa_domain_min_base_flag,
    maup_caveat_required,
    area_level_publish_tier
from gentriduck_marts.mart_poi_oa_arealevel
where area_level = 'bzr' and area_code = '${y.code}'
  and snapshot_year = (
      select max(snapshot_year)
      from gentriduck_marts.mart_poi_oa_arealevel
      where area_level = 'bzr' and area_code = '${y.code}'
  )
order by oa_domain desc`),s.$$.dirty[1]&7680&&(oe||!Oe?oe||(qa(Ea,{noResolve:oe,...Ne}),r(43,Oe=!0)):qa(Ea,{noResolve:oe})),s.$$.dirty[0]&786432&&r(45,be=H`select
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
  and dominance_group = '${B.dom_group.value}'
  and snapshot_year = ${B.dom_year.value}
  and substr(area_code, 1, 6) = '${y.code}'`),s.$$.dirty[0]&786432&&r(46,te=`select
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
  and dominance_group = '${B.dom_group.value}'
  and snapshot_year = ${B.dom_year.value}
  and substr(area_code, 1, 6) = '${y.code}'`),s.$$.dirty[1]&122880&&(be||!da?be||(Wa(te,{noResolve:be,...ye}),r(47,da=!0)):Wa(te,{noResolve:be})),s.$$.dirty[0]&786432&&r(49,me=H`-- This Bezirksregion's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no BZR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,6) prefix filter this page already uses for every other
-- children query -- a filter, not a new aggregation.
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
    and d.dominance_group = '${B.dom_group.value}'
    and d.snapshot_year = ${B.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 6) = '${y.code}'
order by d.hhi desc
limit 15`),s.$$.dirty[0]&786432&&r(50,Ta=`-- This Bezirksregion's own constituent PLRs' already-computed dominance rows (mart_poi_dominance is
-- PLR-grain only -- no BZR-level dominance figure exists to relocate; see this file's header
-- comment). Same substr(area_code,1,6) prefix filter this page already uses for every other
-- children query -- a filter, not a new aggregation.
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
    and d.dominance_group = '${B.dom_group.value}'
    and d.snapshot_year = ${B.dom_year.value}
    and not d.is_thin_base
    and substr(d.area_code, 1, 6) = '${y.code}'
order by d.hhi desc
limit 15`),s.$$.dirty[1]&1966080&&(me||!qe?me||(Xa(Ta,{noResolve:me,...ve}),r(51,qe=!0)):Xa(Ta,{noResolve:me})),s.$$.dirty[0]&524288&&r(53,ue=H`select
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
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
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
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
order by reference_year desc
limit 1`),s.$$.dirty[1]&31457280&&(ue||!Ca?ue||(We(ca,{noResolve:ue,...Ue}),r(55,Ca=!0)):We(ca,{noResolve:ue})),s.$$.dirty[0]&524288&&r(57,$e=H`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
order by snapshot_year desc
limit 1`),s.$$.dirty[0]&524288&&r(58,we=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
order by snapshot_year desc
limit 1`),s.$$.dirty[1]&503316480&&($e||!ma?$e||(Ke(we,{noResolve:$e,...Ze}),r(59,ma=!0)):Ke(we,{noResolve:$e})),s.$$.dirty[0]&524288&&r(61,fe=H`-- One row per infrastructure fact: this Bezirksregion vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${y.code}', 1, 2)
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
order by sort_order`),s.$$.dirty[0]&524288&&r(62,ja=`-- One row per infrastructure fact: this Bezirksregion vs. its district (Bezirk, already summed by
-- the mart's own rollup -- extensive counts, no share-weighting needed). Same structure as the PLR
-- page's amenities_table query, area_level/area_code swapped only.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bzr' and area_code = '${y.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${y.code}', 1, 2)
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
order by sort_order`),s.$$.dirty[1]&1610612736|s.$$.dirty[2]&3&&(fe||!Te?fe||(et(ja,{noResolve:fe,...Ve}),r(63,Te=!0)):et(ja,{noResolve:fe})),s.$$.dirty[0]&524288&&r(65,ke=H`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'bzr:' || '${y.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${y.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code = '${y.code}'
union all
select
    'plr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${dt}/berlin/area/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
order by sort_order, area_name`),s.$$.dirty[0]&524288&&r(66,Re=`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'bzr:' || '${y.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${y.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'bzr' and area_vintage = 'lor_2021'
  and area_code = '${y.code}'
union all
select
    'plr:' || area_code as feature_key,
    coalesce(area_name, area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${dt}/berlin/area/' || area_code as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
order by sort_order, area_name`),s.$$.dirty[2]&60&&(ke||!Ye?ke||(Pa(Re,{noResolve:ke,...Je}),r(67,Ye=!0)):Pa(Re,{noResolve:ke})),s.$$.dirty[0]&524288&&r(69,Ge=H`select
    area_code,
    area_name,
    stage_label as stage,
    status_trend,
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
-- #358 (spec §3): cycle order, then name, then code; user-sortable.
order by stage_number nulls last, area_name, area_code`),s.$$.dirty[0]&524288&&r(70,Xe=`select
    area_code,
    area_name,
    stage_label as stage,
    status_trend,
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  -- #255: defensive guard, see the matching comment in bezirk/[code].md's "children" query.
  and area_code is not null and trim(area_code) <> ''
  and substr(area_code, 1, 6) = '${y.code}'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr'
  )
-- #358 (spec §3): cycle order, then name, then code; user-sortable.
order by stage_number nulls last, area_name, area_code`),s.$$.dirty[2]&960&&(Ge||!at?Ge||(Da(Xe,{noResolve:Ge,...ge}),r(71,at=!0)):Da(Xe,{noResolve:Ge})),s.$$.dirty[0]&1&&r(73,a=((T=ga==null?void 0:ga[0])==null?void 0:T.area_name)??null),s.$$.dirty[0]&2|s.$$.dirty[2]&2048&&r(15,i=[{label:"Berlin",href:"/berlin"},{label:"District & area profiles",href:"/berlin/area/bezirk"},...(na=Be==null?void 0:Be[0])!=null&&na.area_code?[{label:Be[0].area_name,href:"/berlin/area/pgr/"+Be[0].area_code}]:[],{label:a??"Bezirksregion"}]),s.$$.dirty[2]&2048&&r(14,l=a?`${a} — Bezirksregion profile · Berlin`:null),s.$$.dirty[0]&4&&r(72,c=ra==null?void 0:ra[0]),s.$$.dirty[2]&1024&&r(13,o=!c||c.n_total==null||Number(c.n_total)===0?null:(()=>{const pa=Number(c.n_total),tt=Number(c.n_advanced||0),ea=c.top_stage_share!=null?Number(c.top_stage_share):null,rt=ea!=null&&ea>.5?`<b>${c.top_stage}</b> is the only stage holding a majority (${Math.round(ea*100)}%)`:"no single stage holds a majority";return`<b>${tt}</b> of <b>${pa}</b> neighbourhoods (Planungsräume) here are classified <b>4 · Active gentrification</b> or <b>3 · Pioneer signal</b>; ${rt} — a distribution across this Bezirksregion's own neighbourhoods, never a single re-scored gentrification-index value for the Bezirksregion itself.`})())},[ga,Be,ra,le,Ba,za,ce,Sa,Qe,La,Ha,Ma,Se,o,l,i,q,f,B,y,oa,ta,xe,ka,He,se,Ra,Me,Pe,he,De,_e,de,Ae,Ee,ze,Fe,ie,xa,_a,Ne,oe,Ea,Oe,ye,be,te,da,ve,me,Ta,qe,Ue,ue,ca,Ca,Ze,$e,we,ma,Ve,fe,ja,Te,Je,ke,Re,Ye,ge,Ge,Xe,at,c,a,u]}class as extends Ir{constructor(t){super(),Nr(this,t,jn,Ln,Lr,{data:16},null,[-1,-1,-1,-1])}}export{as as component};
