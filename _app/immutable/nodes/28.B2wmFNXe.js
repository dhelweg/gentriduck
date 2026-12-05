import{s as Ci,d as l,x as Gi,w as St,i as _,a as R,b as w,c as y,h as qi,e as v,f as hr,g as Se,j as k,k as M,l as b,m as H,t as $,n as Zr,o as Ri,p as Mi,q as Ei,r as Li,u as je,v as Ii,H as Ni}from"../chunks/scheduler.wXRIqz25.js";import{S as Oi,i as Di,d as T,t as p,a as m,c as J,m as C,b as G,e as q,g as V}from"../chunks/index.uz5rP6Z2.js";import{e as ei}from"../chunks/each.nHEApTB1.js";import{A as Bi,P as Ai}from"../chunks/PageTitle.B5TEl8EZ.js";import{A as Fi}from"../chunks/AreaDrilldownMap.lxMJWjpo.js";import{F as zi}from"../chunks/FooterNav.REYSnvqk.js";import{H as Pi}from"../chunks/HamburgTrajectoryNote.CKKLYyeu.js";import{H as Ui}from"../chunks/Hero.C0o6T8tj.js";import{N as fr}from"../chunks/NotYetPublished.DBZHY5V6.js";import{S as Qi}from"../chunks/StageNumberLegend.DOZy85Oa.js";import{S as Ji}from"../chunks/StatusTrendLegend.CS5WnfS4.js";import{T as Vi}from"../chunks/TrajectoryLegend.CSrRD1j4.js";import{D as Wi,C as Sr}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{b as Ki,w as Yi}from"../chunks/entry.D70xqLjQ.js";import{A as ua}from"../chunks/Alert.B8qUuXfp.js";import{e as Xi,s as Zi,Q as Be,p as es,a as ti,r as ai,C as ts}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as D}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as as}from"../chunks/stores.B9edxtqY.js";import{Q as Ae}from"../chunks/QueryViewer.JI7xtbep.js";import{B as rs,E as is}from"../chunks/BarChart.m9qzGDhR.js";import{B as rr}from"../chunks/BigValue.l9yri5qh.js";import{p as ss}from"../chunks/profile.BW8tN6E9.js";function ri(i,r,a){const t=i.slice();return t[126]=r[a],t}function os(i){var n;let r,a=(L.title??((n=L.og)==null?void 0:n.title))+"",t;return{c(){r=H("h1"),t=$(a),this.h()},l(s){r=v(s,"H1",{class:!0});var d=Se(r);t=k(d,a),d.forEach(l),this.h()},h(){w(r,"class","title")},m(s,d){_(s,r,d),R(r,t)},p:je,d(s){s&&l(r)}}}function ns(i){return{c(){this.h()},l(r){this.h()},h(){document.title="Evidence"},m:je,p:je,d:je}}function ls(i){var d;let r,a,t,n,s;return document.title=r=L.title??((d=L.og)==null?void 0:d.title),{c(){a=b(),t=H("meta"),n=b(),s=H("meta"),this.h()},l(c){a=y(c),t=v(c,"META",{property:!0,content:!0}),n=y(c),s=v(c,"META",{name:!0,content:!0}),this.h()},h(){var c,h;w(t,"property","og:title"),w(t,"content",((c=L.og)==null?void 0:c.title)??L.title),w(s,"name","twitter:title"),w(s,"content",((h=L.og)==null?void 0:h.title)??L.title)},m(c,h){_(c,a,h),_(c,t,h),_(c,n,h),_(c,s,h)},p(c,h){var S;h&0&&r!==(r=L.title??((S=L.og)==null?void 0:S.title))&&(document.title=r)},d(c){c&&(l(a),l(t),l(n),l(s))}}}function _s(i){var s,d;let r,a,t=(L.description||((s=L.og)==null?void 0:s.description))&&cs(),n=((d=L.og)==null?void 0:d.image)&&ds();return{c(){t&&t.c(),r=b(),n&&n.c(),a=hr()},l(c){t&&t.l(c),r=y(c),n&&n.l(c),a=hr()},m(c,h){t&&t.m(c,h),_(c,r,h),n&&n.m(c,h),_(c,a,h)},p(c,h){var S,g;(L.description||(S=L.og)!=null&&S.description)&&t.p(c,h),(g=L.og)!=null&&g.image&&n.p(c,h)},d(c){c&&(l(r),l(a)),t&&t.d(c),n&&n.d(c)}}}function cs(i){let r,a,t,n,s;return{c(){r=H("meta"),a=b(),t=H("meta"),n=b(),s=H("meta"),this.h()},l(d){r=v(d,"META",{name:!0,content:!0}),a=y(d),t=v(d,"META",{property:!0,content:!0}),n=y(d),s=v(d,"META",{name:!0,content:!0}),this.h()},h(){var d,c,h;w(r,"name","description"),w(r,"content",L.description??((d=L.og)==null?void 0:d.description)),w(t,"property","og:description"),w(t,"content",((c=L.og)==null?void 0:c.description)??L.description),w(s,"name","twitter:description"),w(s,"content",((h=L.og)==null?void 0:h.description)??L.description)},m(d,c){_(d,r,c),_(d,a,c),_(d,t,c),_(d,n,c),_(d,s,c)},p:je,d(d){d&&(l(r),l(a),l(t),l(n),l(s))}}}function ds(i){let r,a,t;return{c(){r=H("meta"),a=b(),t=H("meta"),this.h()},l(n){r=v(n,"META",{property:!0,content:!0}),a=y(n),t=v(n,"META",{name:!0,content:!0}),this.h()},h(){var n,s;w(r,"property","og:image"),w(r,"content",ti((n=L.og)==null?void 0:n.image)),w(t,"name","twitter:image"),w(t,"content",ti((s=L.og)==null?void 0:s.image))},m(n,s){_(n,r,s),_(n,a,s),_(n,t,s)},p:je,d(n){n&&(l(r),l(a),l(t))}}}function ii(i){let r,a;return r=new Ae({props:{queryID:"code_info",queryResult:i[0]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&1&&(s.queryResult=t[0]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function si(i){let r,a;return r=new Ae({props:{queryID:"area_exists",queryResult:i[15]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&32768&&(s.queryResult=t[15]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function oi(i){let r,a;return r=new Ae({props:{queryID:"name_info",queryResult:i[1]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&2&&(s.queryResult=t[1]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function ni(i){let r,a;return r=new Ae({props:{queryID:"parent_info",queryResult:i[2]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&4&&(s.queryResult=t[2]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function li(i){let r,a;return r=new Ae({props:{queryID:"current_stage",queryResult:i[3]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&8&&(s.queryResult=t[3]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function _i(i){let r,a;return r=new Ae({props:{queryID:"trajectory_summary",queryResult:i[4]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&16&&(s.queryResult=t[4]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function ci(i){let r,a;return r=new Ae({props:{queryID:"sibling_trajectory_mix",queryResult:i[5]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&32&&(s.queryResult=t[5]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function di(i){let r,a;return r=new Ae({props:{queryID:"gebiet_label_stats",queryResult:i[6]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&64&&(s.queryResult=t[6]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function ms(i){let r,a="Stadtteil profile";return{c(){r=H("a"),r.textContent=a,this.h()},l(t){r=v(t,"A",{href:!0,"data-svelte-h":!0}),M(r)!=="svelte-220xn5"&&(r.textContent=a),this.h()},h(){w(r,"href","/gentriduck/hamburg/area/subarea_l1")},m(t,n){_(t,r,n)},p:je,d(t){t&&l(r)}}}function us(i){let r,a=(i[2][0].stadtteil_name??"Stadtteil profile")+"",t,n;return{c(){r=H("a"),t=$(a),this.h()},l(s){r=v(s,"A",{href:!0});var d=Se(r);t=k(d,a),d.forEach(l),this.h()},h(){w(r,"href",n="/gentriduck/hamburg/area/subarea_l1/"+i[2][0].stadtteil_code)},m(s,d){_(s,r,d),R(r,t)},p(s,d){d[0]&4&&a!==(a=(s[2][0].stadtteil_name??"Stadtteil profile")+"")&&St(t,a),d[0]&4&&n!==(n="/gentriduck/hamburg/area/subarea_l1/"+s[2][0].stadtteil_code)&&w(r,"href",n)},d(s){s&&l(r)}}}function mi(i){let r,a;return r=new ua({props:{status:"warning",$$slots:{default:[fs]},$$scope:{ctx:i}}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&16384|n[4]&32&&(s.$$scope={dirty:n,ctx:t}),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function fs(i){let r,a,t,n,s,d="the Gebiet list",c;return{c(){r=$("No Hamburg Gebiet geometry found for code "),a=H("b"),t=$(i[14]),n=$(` —
  this route should only be reachable via a real crawled link from
  `),s=H("a"),s.textContent=d,c=$(`; if you landed here another way, that list is the
  reliable starting point.`),this.h()},l(h){r=k(h,"No Hamburg Gebiet geometry found for code "),a=v(h,"B",{});var S=Se(a);t=k(S,i[14]),S.forEach(l),n=k(h,` —
  this route should only be reachable via a real crawled link from
  `),s=v(h,"A",{href:!0,"data-svelte-h":!0}),M(s)!=="svelte-5vmt59"&&(s.textContent=d),c=k(h,`; if you landed here another way, that list is the
  reliable starting point.`),this.h()},h(){w(s,"href","/gentriduck/hamburg/area")},m(h,S){_(h,r,S),_(h,a,S),R(a,t),_(h,n,S),_(h,s,S),_(h,c,S)},p(h,S){S[0]&16384&&St(t,h[14])},d(h){h&&(l(r),l(a),l(n),l(s),l(c))}}}function ui(i){let r,a,t=i[126]+"";return{c(){r=H("p"),a=new Ni(!1),this.h()},l(n){r=v(n,"P",{});var s=Se(r);a=Ii(s,!1),s.forEach(l),this.h()},h(){a.a=null},m(n,s){_(n,r,s),a.m(t,r)},p(n,s){s[0]&8388608&&t!==(t=n[126]+"")&&a.p(t)},d(n){n&&l(r)}}}function hs(i){let r,a="How to read this section:",t,n,s="1 = least deprived",d,c,h="4 = most deprived",S,g,x="falls",pe,A,U="less",O,z,ye="methodology & data sources",P;return{c(){r=H("b"),r.textContent=a,t=$(" Hamburg's official status runs "),n=H("b"),n.textContent=s,d=$(` to
  `),c=H("b"),c.textContent=h,S=$(", so a status that "),g=H("b"),g.textContent=x,pe=$(" means the Gebiet became "),A=H("b"),A.textContent=U,O=$(`
  deprived (its status rose) — which is also the signature of gentrification, not automatically good
  news for existing residents. Figures come from Hamburg's own annual Sozialmonitoring —
  see the `),z=H("a"),z.textContent=ye,P=$(` page, §6 for how it differs from
  Berlin's.`),this.h()},l(E){r=v(E,"B",{"data-svelte-h":!0}),M(r)!=="svelte-180tz6y"&&(r.textContent=a),t=k(E," Hamburg's official status runs "),n=v(E,"B",{"data-svelte-h":!0}),M(n)!=="svelte-1bcgix4"&&(n.textContent=s),d=k(E,` to
  `),c=v(E,"B",{"data-svelte-h":!0}),M(c)!=="svelte-1cr3k8t"&&(c.textContent=h),S=k(E,", so a status that "),g=v(E,"B",{"data-svelte-h":!0}),M(g)!=="svelte-c1n766"&&(g.textContent=x),pe=k(E," means the Gebiet became "),A=v(E,"B",{"data-svelte-h":!0}),M(A)!=="svelte-u149sn"&&(A.textContent=U),O=k(E,`
  deprived (its status rose) — which is also the signature of gentrification, not automatically good
  news for existing residents. Figures come from Hamburg's own annual Sozialmonitoring —
  see the `),z=v(E,"A",{href:!0,"data-svelte-h":!0}),M(z)!=="svelte-3zcnok"&&(z.textContent=ye),P=k(E,` page, §6 for how it differs from
  Berlin's.`),this.h()},h(){w(z,"href","/gentriduck/methodology")},m(E,N){_(E,r,N),_(E,t,N),_(E,n,N),_(E,d,N),_(E,c,N),_(E,S,N),_(E,g,N),_(E,pe,N),_(E,A,N),_(E,O,N),_(E,z,N),_(E,P,N)},p:je,d(E){E&&(l(r),l(t),l(n),l(d),l(c),l(S),l(g),l(pe),l(A),l(O),l(z),l(P))}}}function ps(i){let r,a;return r=new ua({props:{status:"info",$$slots:{default:[ys]},$$scope:{ctx:i}}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[4]&32&&(s.$$scope={dirty:n,ctx:t}),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function gs(i){let r,a,t,n;return r=new rr({props:{data:i[3],value:"stage_label",title:"Current stage"}}),t=new rr({props:{data:i[3],value:"status_trend",title:"Status trend"}}),{c(){q(r.$$.fragment),a=b(),q(t.$$.fragment)},l(s){G(r.$$.fragment,s),a=y(s),G(t.$$.fragment,s)},m(s,d){C(r,s,d),_(s,a,d),C(t,s,d),n=!0},p(s,d){const c={};d[0]&8&&(c.data=s[3]),r.$set(c);const h={};d[0]&8&&(h.data=s[3]),t.$set(h)},i(s){n||(m(r.$$.fragment,s),m(t.$$.fragment,s),n=!0)},o(s){p(r.$$.fragment,s),p(t.$$.fragment,s),n=!1},d(s){s&&l(a),T(r,s),T(t,s)}}}function ys(i){let r;return{c(){r=$(`No current Sozialmonitoring stage is on record for this Gebiet in the latest Hamburg edition on
  this site, so no current stage applies here.`)},l(a){r=k(a,`No current Sozialmonitoring stage is on record for this Gebiet in the latest Hamburg edition on
  this site, so no current stage applies here.`)},m(a,t){_(a,r,t)},d(a){a&&l(r)}}}function fi(i){let r,a;return r=new ua({props:{status:"info",$$slots:{default:[bs]},$$scope:{ctx:i}}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function bs(i){let r;return{c(){r=$(`No trajectory classification is available yet for this Gebiet within the 2019–2025 window (e.g.
  no usable Sozialmonitoring reading on record for this area in that span).`)},l(a){r=k(a,`No trajectory classification is available yet for this Gebiet within the 2019–2025 window (e.g.
  no usable Sozialmonitoring reading on record for this area in that span).`)},m(a,t){_(a,r,t)},d(a){a&&l(r)}}}function ws(i){let r,a,t="fct_gentrification_change",n;return{c(){r=$("Berlin's chart reads "),a=H("code"),a.textContent=t,n=$(`, which is kept Berlin-only
  until Hamburg has its own sign-off for it (H3 sign-off, scope-guard condition 4). Hamburg's 13 annual editions are not charted as a time
  series anywhere on this site yet: the Hamburg trajectory sign-off (#314) asks for any long-run
  Hamburg view to be a separately labelled product, not a reuse of the 2019–2025 labels above.`)},l(s){r=k(s,"Berlin's chart reads "),a=v(s,"CODE",{"data-svelte-h":!0}),M(a)!=="svelte-1hzbn8z"&&(a.textContent=t),n=k(s,`, which is kept Berlin-only
  until Hamburg has its own sign-off for it (H3 sign-off, scope-guard condition 4). Hamburg's 13 annual editions are not charted as a time
  series anywhere on this site yet: the Hamburg trajectory sign-off (#314) asks for any long-run
  Hamburg view to be a separately labelled product, not a reuse of the 2019–2025 labels above.`)},m(s,d){_(s,r,d),_(s,a,d),_(s,n,d)},p:je,d(s){s&&(l(r),l(a),l(n))}}}function hi(i){let r,a;return r=new Ae({props:{queryID:"poi_trend",queryResult:i[7]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&128&&(s.queryResult=t[7]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function pi(i){let r,a;return r=new Ae({props:{queryID:"poi_mix_context",queryResult:i[8]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&256&&(s.queryResult=t[8]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function gi(i){var ia;let r,a,t=i[21].snapshot_year+"",n,s,d,c=i[21].area_top_category+"",h,S,g=(((ia=i[25])==null?void 0:ia.stadtteil_name)??"its Stadtteil")+"",x,pe,A,U=(i[21].stadtteil_top_category??"—")+"",O,z,ye,P=(i[21].city_top_category??"—")+"",E,N;return{c(){r=H("p"),a=$("The most common kind of mapped place here in "),n=$(t),s=$(" is "),d=H("b"),h=$(c),S=$(`;
across `),x=$(g),pe=$(" it's "),A=H("b"),O=$(U),z=$(`, and across
Hamburg as a whole it's `),ye=H("b"),E=$(P),N=$(".")},l(W){r=v(W,"P",{});var I=Se(r);a=k(I,"The most common kind of mapped place here in "),n=k(I,t),s=k(I," is "),d=v(I,"B",{});var Ye=Se(d);h=k(Ye,c),Ye.forEach(l),S=k(I,`;
across `),x=k(I,g),pe=k(I," it's "),A=v(I,"B",{});var sa=Se(A);O=k(sa,U),sa.forEach(l),z=k(I,`, and across
Hamburg as a whole it's `),ye=v(I,"B",{});var Me=Se(ye);E=k(Me,P),Me.forEach(l),N=k(I,"."),I.forEach(l)},m(W,I){_(W,r,I),R(r,a),R(r,n),R(r,s),R(r,d),R(d,h),R(r,S),R(r,x),R(r,pe),R(r,A),R(A,O),R(r,z),R(r,ye),R(ye,E),R(r,N)},p(W,I){var Ye;I[0]&2097152&&t!==(t=W[21].snapshot_year+"")&&St(n,t),I[0]&2097152&&c!==(c=W[21].area_top_category+"")&&St(h,c),I[0]&33554432&&g!==(g=(((Ye=W[25])==null?void 0:Ye.stadtteil_name)??"its Stadtteil")+"")&&St(x,g),I[0]&2097152&&U!==(U=(W[21].stadtteil_top_category??"—")+"")&&St(O,U),I[0]&2097152&&P!==(P=(W[21].city_top_category??"—")+"")&&St(E,P)},d(W){W&&l(r)}}}function vs(i){let r,a,t="Hamburg POI map",n;return{c(){r=$(`These are OpenStreetMap-derived counts. Mapper coverage grew fastest in Hamburg's earliest years
  (the citywide coverage curve stabilizes only around ~2014–2015, see the
  `),a=H("a"),a.textContent=t,n=$(`), so early-year growth can reflect new mappers
  catching up rather than real commercial change. OSM coverage is also not spatially neutral:
  poorer or peripheral areas tend to be less thoroughly mapped (Haklay 2010), so a low count can be
  a coverage gap rather than a real absence.`),this.h()},l(s){r=k(s,`These are OpenStreetMap-derived counts. Mapper coverage grew fastest in Hamburg's earliest years
  (the citywide coverage curve stabilizes only around ~2014–2015, see the
  `),a=v(s,"A",{href:!0,"data-svelte-h":!0}),M(a)!=="svelte-1s0pubu"&&(a.textContent=t),n=k(s,`), so early-year growth can reflect new mappers
  catching up rather than real commercial change. OSM coverage is also not spatially neutral:
  poorer or peripheral areas tend to be less thoroughly mapped (Haklay 2010), so a low count can be
  a coverage gap rather than a real absence.`),this.h()},h(){w(a,"href","/gentriduck/hamburg/poi-map")},m(s,d){_(s,r,d),_(s,a,d),_(s,n,d)},p:je,d(s){s&&(l(r),l(a),l(n))}}}function yi(i){let r,a;return r=new Ae({props:{queryID:"poi_oa_radar",queryResult:i[9]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&512&&(s.queryResult=t[9]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function bi(i){let r,a;return r=new Ae({props:{queryID:"poi_oa_suppressed",queryResult:i[16]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&65536&&(s.queryResult=t[16]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function Hs(i){let r,a;return r=new ua({props:{status:"warning",$$slots:{default:[$s]},$$scope:{ctx:i}}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[4]&32&&(s.$$scope={dirty:n,ctx:t}),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function ks(i){let r,a;return r=new is({props:{config:i[20],data:i[9],height:"360px",downloadableData:!0,downloadableImage:!0}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&1048576&&(s.config=t[20]),n[0]&512&&(s.data=t[9]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function $s(i){let r;return{c(){r=$(`No Offering Advantage value is shown for this Gebiet — too few mapped places are recorded here to
  compute a stable ratio. That means "too thinly observed to characterize", never "commercially
  dead".`)},l(a){r=k(a,`No Offering Advantage value is shown for this Gebiet — too few mapped places are recorded here to
  compute a stable ratio. That means "too thinly observed to characterize", never "commercially
  dead".`)},m(a,t){_(a,r,t)},d(a){a&&l(r)}}}function wi(i){let r,a;return r=new ua({props:{status:"info",$$slots:{default:[Ss]},$$scope:{ctx:i}}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function Ss(i){let r;return{c(){r=$(`Some domains are left out of the chart because this Gebiet has too few mapped places overall for
  a stable ratio in the latest year (the same minimum-base rule the Hamburg POI map uses) — "too
  thinly observed", never "commercially dead".`)},l(a){r=k(a,`Some domains are left out of the chart because this Gebiet has too few mapped places overall for
  a stable ratio in the latest year (the same minimum-base rule the Hamburg POI map uses) — "too
  thinly observed", never "commercially dead".`)},m(a,t){_(a,r,t)},d(a){a&&l(r)}}}function vi(i){let r,a;return r=new ua({props:{status:"warning",$$slots:{default:[js]},$$scope:{ctx:i}}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&1024|n[4]&32&&(s.$$scope={dirty:n,ctx:t}),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function js(i){let r,a,t="†",n,s,d,c=i[10].filter(ji).map(xi).join(", ")+"",h,S;return{c(){r=$("Domains marked "),a=H("b"),a.textContent=t,n=$(" are based on very few mapped places here (fewer than "),s=$(jr),d=$(`) —
  treat their percentage cautiously, since a single new or closed business can swing a small base
  sharply. Counts: `),h=$(c),S=$(".")},l(g){r=k(g,"Domains marked "),a=v(g,"B",{"data-svelte-h":!0}),M(a)!=="svelte-yahvc0"&&(a.textContent=t),n=k(g," are based on very few mapped places here (fewer than "),s=k(g,jr),d=k(g,`) —
  treat their percentage cautiously, since a single new or closed business can swing a small base
  sharply. Counts: `),h=k(g,c),S=k(g,".")},m(g,x){_(g,r,x),_(g,a,x),_(g,n,x),_(g,s,x),_(g,d,x),_(g,h,x),_(g,S,x)},p(g,x){x[0]&1024&&c!==(c=g[10].filter(ji).map(xi).join(", ")+"")&&St(h,c)},d(g){g&&(l(r),l(a),l(n),l(s),l(d),l(h),l(S))}}}function xs(i){let r,a,t="mart_poi_dominance",n;return{c(){r=$("The underlying mart ("),a=H("code"),a.textContent=t,n=$(`) carries Hamburg rows, but the site's data
  source deliberately restricts it to Berlin, and no sign-off has yet reviewed a Hamburg public view
  of it (the dominance ethics conditions, OA-D0 domain sign-off, were checked for Berlin only).`)},l(s){r=k(s,"The underlying mart ("),a=v(s,"CODE",{"data-svelte-h":!0}),M(a)!=="svelte-1dglync"&&(a.textContent=t),n=k(s,`) carries Hamburg rows, but the site's data
  source deliberately restricts it to Berlin, and no sign-off has yet reviewed a Hamburg public view
  of it (the dominance ethics conditions, OA-D0 domain sign-off, were checked for Berlin only).`)},m(s,d){_(s,r,d),_(s,a,d),_(s,n,d)},p:je,d(s){s&&(l(r),l(a),l(n))}}}function Ts(i){let r;return{c(){r=$(`Hamburg's population-register figures are only published at Stadtteil and district level, not
  for single Gebiete (methodology §6, point 3). Even at Stadtteil level, the Hamburg demographics
  sign-off (#313) sets conditions that bind a future Hamburg web page of its own, which has not been
  built or reviewed yet.`)},l(a){r=k(a,`Hamburg's population-register figures are only published at Stadtteil and district level, not
  for single Gebiete (methodology §6, point 3). Even at Stadtteil level, the Hamburg demographics
  sign-off (#313) sets conditions that bind a future Hamburg web page of its own, which has not been
  built or reviewed yet.`)},m(a,t){_(a,r,t)},d(a){a&&l(r)}}}function Hi(i){let r,a;return r=new Ae({props:{queryID:"amenities_current",queryResult:i[17]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&131072&&(s.queryResult=t[17]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function ki(i){let r,a;return r=new Ae({props:{queryID:"amenities_table",queryResult:i[18]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&262144&&(s.queryResult=t[18]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function Cs(i){let r;return{c(){r=$("No amenity data is available for this area yet.")},l(a){r=k(a,"No amenity data is available for this area yet.")},m(a,t){_(a,r,t)},p:je,d(a){a&&l(r)}}}function Gs(i){let r,a,t=i[17][0].snapshot_year+"",n,s;return{c(){r=$("Based on OpenStreetMap tagging as of "),a=H("b"),n=$(t),s=$(`, this area has the
everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},l(d){r=k(d,"Based on OpenStreetMap tagging as of "),a=v(d,"B",{});var c=Se(a);n=k(c,t),c.forEach(l),s=k(d,`, this area has the
everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},m(d,c){_(d,r,c),_(d,a,c),R(a,n),_(d,s,c)},p(d,c){c[0]&131072&&t!==(t=d[17][0].snapshot_year+"")&&St(n,t)},d(d){d&&(l(r),l(a),l(s))}}}function qs(i){let r,a,t,n,s,d;return r=new Sr({props:{id:"indicator",title:"Infrastructure"}}),t=new Sr({props:{id:"area_value",title:"This area"}}),s=new Sr({props:{id:"district_value",title:"District total"}}),{c(){q(r.$$.fragment),a=b(),q(t.$$.fragment),n=b(),q(s.$$.fragment)},l(c){G(r.$$.fragment,c),a=y(c),G(t.$$.fragment,c),n=y(c),G(s.$$.fragment,c)},m(c,h){C(r,c,h),_(c,a,h),C(t,c,h),_(c,n,h),C(s,c,h),d=!0},p:je,i(c){d||(m(r.$$.fragment,c),m(t.$$.fragment,c),m(s.$$.fragment,c),d=!0)},o(c){p(r.$$.fragment,c),p(t.$$.fragment,c),p(s.$$.fragment,c),d=!1},d(c){c&&(l(a),l(n)),T(r,c),T(t,c),T(s,c)}}}function Rs(i){let r,a,t="0",n,s,d="open-data",c;return{c(){r=$("These figures come from OpenStreetMap tagging, not an official registry. A "),a=H("b"),a.textContent=t,n=$(` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),s=H("a"),s.textContent=d,c=$(` page for
  more on this project's data-completeness caveats generally.`),this.h()},l(h){r=k(h,"These figures come from OpenStreetMap tagging, not an official registry. A "),a=v(h,"B",{"data-svelte-h":!0}),M(a)!=="svelte-12bhsds"&&(a.textContent=t),n=k(h,` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),s=v(h,"A",{href:!0,"data-svelte-h":!0}),M(s)!=="svelte-1jijq3i"&&(s.textContent=d),c=k(h,` page for
  more on this project's data-completeness caveats generally.`),this.h()},h(){w(s,"href","/gentriduck/open-data")},m(h,S){_(h,r,S),_(h,a,S),_(h,n,S),_(h,s,S),_(h,c,S)},p:je,d(h){h&&(l(r),l(a),l(n),l(s),l(c))}}}function Ms(i){let r;return{c(){r=$(`Hamburg has no land-value (Bodenrichtwert) series on this site at all. Its rent signal is
  narrower in kind than Berlin's (Wohnlage tier composition plus a modelled Mietenspiegel rent, at
  Stadtteil level, current state only), and its sign-off (#303) requires a Hamburg-specific
  methodology disclosure before any of it is shown publicly — that has not been done yet.`)},l(a){r=k(a,`Hamburg has no land-value (Bodenrichtwert) series on this site at all. Its rent signal is
  narrower in kind than Berlin's (Wohnlage tier composition plus a modelled Mietenspiegel rent, at
  Stadtteil level, current state only), and its sign-off (#303) requires a Hamburg-specific
  methodology disclosure before any of it is shown publicly — that has not been done yet.`)},m(a,t){_(a,r,t)},d(a){a&&l(r)}}}function $i(i){let r,a;return r=new Ae({props:{queryID:"minimap_areas",queryResult:i[19]}}),{c(){q(r.$$.fragment)},l(t){G(r.$$.fragment,t)},m(t,n){C(r,t,n),a=!0},p(t,n){const s={};n[0]&524288&&(s.queryResult=t[19]),r.$set(s)},i(t){a||(m(r.$$.fragment,t),a=!0)},o(t){p(r.$$.fragment,t),a=!1},d(t){T(r,t)}}}function Es(i){let r,a,t="area-hierarchy reference",n;return{c(){r=$(`This Gebiet has no parent Stadtteil in the hierarchy. See the
`),a=H("a"),a.textContent=t,n=$("."),this.h()},l(s){r=k(s,`This Gebiet has no parent Stadtteil in the hierarchy. See the
`),a=v(s,"A",{href:!0,class:!0,"data-svelte-h":!0}),M(a)!=="svelte-1xy3j6n"&&(a.textContent=t),n=k(s,"."),this.h()},h(){w(a,"href","/gentriduck/reference/area-hierarchy"),w(a,"class","markdown")},m(s,d){_(s,r,d),_(s,a,d),_(s,n,d)},p:je,d(s){s&&(l(r),l(a),l(n))}}}function Ls(i){let r,a,t="area-hierarchy reference",n;return{c(){r=$(`This Gebiet has no parent Stadtteil: it is a placeholder shape in the source geodata, outside the city of Hamburg. See the
`),a=H("a"),a.textContent=t,n=$("."),this.h()},l(s){r=k(s,`This Gebiet has no parent Stadtteil: it is a placeholder shape in the source geodata, outside the city of Hamburg. See the
`),a=v(s,"A",{href:!0,class:!0,"data-svelte-h":!0}),M(a)!=="svelte-1xy3j6n"&&(a.textContent=t),n=k(s,"."),this.h()},h(){w(a,"href","/gentriduck/reference/area-hierarchy"),w(a,"class","markdown")},m(s,d){_(s,r,d),_(s,a,d),_(s,n,d)},p:je,d(s){s&&(l(r),l(a),l(n))}}}function Is(i){let r,a,t=(i[2][0].stadtteil_name??i[2][0].stadtteil_code)+"",n,s,d,c,h="area-hierarchy reference",S;return{c(){r=$("Its parent Stadtteil is "),a=H("a"),n=$(t),d=$(`
(see "Up:" above). The Stadtteil comes from the Gebiet code: the Stadtteil number is the code
without its last three digits — see the `),c=H("a"),c.textContent=h,S=$("."),this.h()},l(g){r=k(g,"Its parent Stadtteil is "),a=v(g,"A",{href:!0});var x=Se(a);n=k(x,t),x.forEach(l),d=k(g,`
(see "Up:" above). The Stadtteil comes from the Gebiet code: the Stadtteil number is the code
without its last three digits — see the `),c=v(g,"A",{href:!0,class:!0,"data-svelte-h":!0}),M(c)!=="svelte-1xy3j6n"&&(c.textContent=h),S=k(g,"."),this.h()},h(){w(a,"href",s="/gentriduck/hamburg/area/subarea_l1/"+i[2][0].stadtteil_code),w(c,"href","/gentriduck/reference/area-hierarchy"),w(c,"class","markdown")},m(g,x){_(g,r,x),_(g,a,x),R(a,n),_(g,d,x),_(g,c,x),_(g,S,x)},p(g,x){x[0]&4&&t!==(t=(g[2][0].stadtteil_name??g[2][0].stadtteil_code)+"")&&St(n,t),x[0]&4&&s!==(s="/gentriduck/hamburg/area/subarea_l1/"+g[2][0].stadtteil_code)&&w(a,"href",s)},d(g){g&&(l(r),l(a),l(d),l(c),l(S))}}}function Ns(i){let r,a,t="place=neighbourhood",n,s,d="quarter",c,h,S;return{c(){r=$(`the name above is this Gebiet's Stadtteil
plus either an OpenStreetMap `),a=H("code"),a.textContent=t,n=$("/"),s=H("code"),s.textContent=d,c=$(` name whose point lies inside the
Gebiet (`),h=$(i[24]),S=$(`) or, where there is none, the Gebiet's code. An OSM name marks a
point inside this Gebiet; the neighbourhood it names may be larger or smaller than the Gebiet.`),this.h()},l(g){r=k(g,`the name above is this Gebiet's Stadtteil
plus either an OpenStreetMap `),a=v(g,"CODE",{class:!0,"data-svelte-h":!0}),M(a)!=="svelte-15m84of"&&(a.textContent=t),n=k(g,"/"),s=v(g,"CODE",{class:!0,"data-svelte-h":!0}),M(s)!=="svelte-130gzfg"&&(s.textContent=d),c=k(g,` name whose point lies inside the
Gebiet (`),h=k(g,i[24]),S=k(g,`) or, where there is none, the Gebiet's code. An OSM name marks a
point inside this Gebiet; the neighbourhood it names may be larger or smaller than the Gebiet.`),this.h()},h(){w(a,"class","markdown"),w(s,"class","markdown")},m(g,x){_(g,r,x),_(g,a,x),_(g,n,x),_(g,s,x),_(g,c,x),_(g,h,x),_(g,S,x)},p(g,x){x[0]&16777216&&St(h,g[24])},d(g){g&&(l(r),l(a),l(n),l(s),l(c),l(h),l(S))}}}function Os(i){let r;return{c(){r=$("this Gebiet has no Stadtteil and is labelled by its code only.")},l(a){r=k(a,"this Gebiet has no Stadtteil and is labelled by its code only.")},m(a,t){_(a,r,t)},p:je,d(a){a&&l(r)}}}function Ds(i){var Pr;let r,a,t,n,s,d,c,h,S,g,x,pe,A,U,O,z,ye,P,E,N,ia,W,I,Ye="district browse",sa,Me,za="all districts",oa,u,jt,Bt,Ga,Ya,Q,f,be,At='<a href="#social-status--trajectory">Social status &amp; trajectory</a>',Ft,Fe,fa,xt,Xe,K,ge,zt,Ze,ha,xe,et,ze,Je,Tt,pa,Ee,tt,Ve,Ct,Pt,at,Ut=`A <em class="markdown">Status class rose</em> trajectory does not by itself mean the change was good for existing
residents; rising status can reflect displacement as easily as incumbent social mobility. More
on the <a href="/gentriduck/methodology#status-trajectory-not-a-stage" class="markdown">methodology page</a>.`,rt,Pe,Gt,We,Pa='<a href="#commercial-mix--offering-advantage">Commercial mix &amp; Offering Advantage</a>',it,we,ga='<a href="#how-its-commercial-mix-has-developed">How its commercial mix has developed</a>',qt,st,Ua=`Shops, cafés and other businesses tend to <em class="markdown">follow</em> — not lead — social change (see
<a href="/gentriduck/methodology" class="markdown">methodology</a> for the theory). This shows how the mix of mapped places here has
evolved.`,ot,Ue,nt,Le,ya,Qt,Te,lt,Ie,na='<a href="#offering-advantage-profile">Offering Advantage profile</a>',ba,_t,Jt=`<strong class="markdown">Offering Advantage (OA)</strong> compares each POI domain&#39;s share of this Gebiet&#39;s mapped places
(shops, cafés, and other points of interest) to that domain&#39;s share across Hamburg as a whole — a
compositional read on the local place <em class="markdown">mix</em>, not a count, and not a value judgment: being
over-represented in a domain doesn&#39;t mean an area is &quot;better&quot; or &quot;worse,&quot; only that its commercial
mix is more specialised in that direction than the city as a whole. The chart below shows each
domain as a <strong class="markdown">percentage above or below Hamburg&#39;s citywide average share</strong> for that domain — e.g.
&quot;+30%&quot; means this domain makes up about 30% more of the local mix here than it does citywide on
average; a <strong class="markdown">negative</strong> percentage means the opposite, under-representation, shown the same way.
The baseline is Hamburg&#39;s own, never pooled with Berlin&#39;s. For Hamburg, OA is commercial-side
context only: Hamburg&#39;s published stage above comes from its own Sozialmonitoring, not from OA (see
<a href="/gentriduck/methodology" class="markdown">methodology §6</a>). See the <a href="/gentriduck/hamburg/poi-map" class="markdown">POI &amp; Offering Advantage map</a> to explore
this across all of Hamburg.`,ct,dt,Ke,Ce,Ge,Qe,Rt=i[16][0]&&Number(i[16][0].n_flagged)>0&&i[10].length>0,mt,Vt=i[10].some(Si),Wt,ut,Kt=`Berlin's version of this chart also draws a district-average line. That average has not been
computed or reviewed for Hamburg, so only the citywide baseline is drawn here.`,ft,Ne,la='<a href="#within-group-dominance">Within-group dominance</a>',wa,ht,pt,ve,va='<a href="#people--structure">People &amp; structure</a>',Ha,gt,ka,He,Yt='<a href="#amenities--everyday-infrastructure">Amenities &amp; everyday infrastructure</a>',Xt,Zt,ea,Mt,yt,qe,ta,bt,$a,Et,aa=`This block is a plain inventory, not a recommendation — it never ranks or scores this area against
others, and makes no claim about whether it is a good or bad place to live.`,wt,Oe,Qa='<a href="#land-value--estimated-rent">Land value &amp; estimated rent</a>',Sa,vt,Ja,j,B='<a href="#where-this-area-sits">Where this area sits</a>',Ht,qa,ra,Ra,kt,Va,ja,Lt,xr='<a href="#honest-caveats">Honest caveats</a>',ir,ke,_a,Ma,Tr="This Gebiet's name is a label, not an official designation (#307, #352).",pr,gr,Ea,Cr=`<strong class="markdown">A falling status means the area became <em class="markdown">less</em> deprived</strong> (its status rose) — which is also the
signature of gentrification, not automatically good news for existing residents.`,yr,La,Gr=`<strong class="markdown">Hamburg&#39;s stage is not directly equivalent to a same-named Berlin stage</strong> — Hamburg&#39;s Dynamik
window is 3 years, Berlin&#39;s 2 (<a href="/gentriduck/methodology" class="markdown">methodology §6</a>, point 1 and 4).`,br,Ia,qr=`<strong class="markdown">The trajectory labels describe a recent ~6-year (2019–2025) window</strong>, not this area&#39;s full
13-edition history, and are a <strong class="markdown">status-only classification</strong>, never a displacement verdict (see
the disclosure above that section).`,wr,Na,Rr=`<strong class="markdown">Offering Advantage is descriptive, not causal, and multi-signed</strong> — over- or under-representation
in a domain is a mix/specialization signal, never a standalone claim about gentrification.
Domains flagged † above rest on fewer than 5 mapped places here and should be read cautiously.`,vr,Oa,Mr=`<strong class="markdown">Some Berlin sections are not shown for Hamburg</strong> — the written portrait, the status-over-time
chart, within-group dominance, people &amp; structure, and land value &amp; rent — each with its reason
in its own section above. See the <a href="/gentriduck/hamburg" class="markdown">Hamburg data hub</a> for the full inventory and
<a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources §6</a> for how Hamburg&#39;s data differs from Berlin&#39;s.`,sr,ca,Er='<a href="#further-reading">Further reading</a>',or,xa,Lr=`See the <a href="/gentriduck/hamburg" class="markdown">Hamburg data hub</a> for what&#39;s published today, <a href="/gentriduck/hamburg/maps" class="markdown">Hamburg&#39;s map</a> for
every Gebiet&#39;s stage at a glance, the <a href="/gentriduck/hamburg/poi-map" class="markdown">POI &amp; Offering Advantage map</a> for the
commercial-mix signal citywide, <a href="/gentriduck/hamburg/area-detail" class="markdown">browse by district</a> for other Gebiete, or
the <a href="/gentriduck/hamburg/time-series" class="markdown">time-series view</a> for how Hamburg&#39;s Gebiete have moved since 2019.`,nr,Xa,lr,Da,Za,da=typeof L<"u"&&(L.title||((Pr=L.og)==null?void 0:Pr.title))&&L.hide_title!==!0&&os();function Ti(e,o){var F;return typeof L<"u"&&(L.title||(F=L.og)!=null&&F.title)?ls:ns}let er=Ti()(i),ma=typeof L=="object"&&_s(),Y=i[0]&&ii(i),X=i[15]&&si(i),Z=i[1]&&oi(i),ee=i[2]&&ni(i),te=i[3]&&li(i),ae=i[4]&&_i(i),re=i[5]&&ci(i),ie=i[6]&&di(i);U=new Bi({props:{crumbs:i[27]}}),z=new Ai({props:{title:i[26]}}),P=new Ui({props:{compact:!0,eyebrow:i[28],title:i[11],lede:"Stage, social-status trajectory, commercial mix, Offering Advantage, and everyday amenities for one Hamburg statistisches Gebiet — Hamburg's finest published small-area grain. It plays the role a Planungsraum plays for Berlin on this site, but a Gebiet is typically smaller."}});function Ir(e,o){var F;return(F=e[2][0])!=null&&F.stadtteil_code?us:ms}let _r=Ir(i),It=_r(i),se=i[15].length===0&&mi(i),Wa=ei(i[23]),$e=[];for(let e=0;e<Wa.length;e+=1)$e[e]=ui(ri(i,Wa,e));Fe=new ua({props:{status:"info",$$slots:{default:[hs]},$$scope:{ctx:i}}}),xt=new Pi({props:{subject:"this Gebiet"}});const Nr=[gs,ps],Ta=[];function Or(e,o){return e[13]&&e[13].stage?0:1}K=Or(i),ge=Ta[K]=Nr[K](i),Ze=new rr({props:{data:i[4],value:"trajectory_label",title:"Status trajectory, 2019–2025",emptySet:"warn"}}),xe=new rr({props:{data:i[4],value:"dominant_stage_label",title:"Most common stage",emptySet:"warn"}}),ze=new rr({props:{data:i[4],value:"trajectory_confidence",title:"Trajectory confidence",emptySet:"warn"}}),Tt=new Qi({}),Ee=new Ji({}),Ve=new Vi({});let fe=!i[12]&&i[4].length===0&&fi(i);Pe=new fr({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"A status-over-time chart (Berlin's profile pages draw one, with district and city lines)",$$slots:{default:[ws]},$$scope:{ctx:i}}});let oe=i[7]&&hi(i),ne=i[8]&&pi(i);Le=new rs({props:{data:i[7],x:"snapshot_year",y:"poi_count",series:"poi_category_h",seriesOrder:i[22],title:"Mapped places by category, "+i[11]+" (largest segment first)",yAxisTitle:"Number of mapped places",emptySet:"warn"}});let Re=i[21]&&i[21].area_top_category&&gi(i);Te=new ua({props:{status:"info",$$slots:{default:[vs]},$$scope:{ctx:i}}});let le=i[9]&&yi(i),_e=i[16]&&bi(i);const Dr=[ks,Hs],Ca=[];function Br(e,o){return e[10].length>0?0:1}Ce=Br(i),Ge=Ca[Ce]=Dr[Ce](i);let he=Rt&&wi(i),ce=Vt&&vi(i);ht=new fr({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"Within-group dominance (is one business type crowding out the rest of its group?)",$$slots:{default:[xs]},$$scope:{ctx:i}}}),gt=new fr({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"A population and composition table",$$slots:{default:[Ts]},$$scope:{ctx:i}}});let de=i[17]&&Hi(i),me=i[18]&&ki(i);function Ar(e,o){var F;return(F=e[17][0])!=null&&F.snapshot_year?Gs:Cs}let cr=Ar(i),Nt=cr(i);qe=new Wi({props:{data:i[18],rows:"8",emptySet:"warn",emptyMessage:"No amenity data for this area.",$$slots:{default:[qs]},$$scope:{ctx:i}}}),bt=new ua({props:{status:"info",$$slots:{default:[Rs]},$$scope:{ctx:i}}}),vt=new fr({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"Land value and estimated rent",$$slots:{default:[Ms]},$$scope:{ctx:i}}});let ue=i[19]&&$i(i);ra=new Fi({props:{data:i[19],geoJsonUrl:`${Ki}/geo/subarea_l1_subarea_l2_drilldown.geojson`,title:i[11]??i[14]}});function Fr(e,o){var F;return(F=e[2][0])!=null&&F.stadtteil_code?Is:e[29]?Ls:Es}let dr=Fr(i),Ot=dr(i);function zr(e,o){return e[29]?Os:Ns}let mr=zr(i),Dt=mr(i);return Da=new zi({}),{c(){da&&da.c(),r=b(),er.c(),a=H("meta"),t=H("meta"),ma&&ma.c(),n=hr(),s=b(),Y&&Y.c(),d=b(),X&&X.c(),c=b(),Z&&Z.c(),h=b(),ee&&ee.c(),S=b(),te&&te.c(),g=b(),ae&&ae.c(),x=b(),re&&re.c(),pe=b(),ie&&ie.c(),A=b(),q(U.$$.fragment),O=b(),q(z.$$.fragment),ye=b(),q(P.$$.fragment),E=b(),N=H("p"),ia=$("Up: "),It.c(),W=$(" · "),I=H("a"),I.textContent=Ye,sa=$(" · "),Me=H("a"),Me.textContent=za,oa=b(),se&&se.c(),u=b(),jt=H("h2"),Bt=H("a"),Ga=$(i[11]),Ya=$(" at a glance"),Q=b();for(let e=0;e<$e.length;e+=1)$e[e].c();f=b(),be=H("h2"),be.innerHTML=At,Ft=b(),q(Fe.$$.fragment),fa=b(),q(xt.$$.fragment),Xe=b(),ge.c(),zt=b(),q(Ze.$$.fragment),ha=b(),q(xe.$$.fragment),et=b(),q(ze.$$.fragment),Je=b(),q(Tt.$$.fragment),pa=b(),q(Ee.$$.fragment),tt=b(),q(Ve.$$.fragment),Ct=b(),fe&&fe.c(),Pt=b(),at=H("p"),at.innerHTML=Ut,rt=b(),q(Pe.$$.fragment),Gt=b(),We=H("h2"),We.innerHTML=Pa,it=b(),we=H("h3"),we.innerHTML=ga,qt=b(),st=H("p"),st.innerHTML=Ua,ot=b(),oe&&oe.c(),Ue=b(),ne&&ne.c(),nt=b(),q(Le.$$.fragment),ya=b(),Re&&Re.c(),Qt=b(),q(Te.$$.fragment),lt=b(),Ie=H("h3"),Ie.innerHTML=na,ba=b(),_t=H("p"),_t.innerHTML=Jt,ct=b(),le&&le.c(),dt=b(),_e&&_e.c(),Ke=b(),Ge.c(),Qe=b(),he&&he.c(),mt=b(),ce&&ce.c(),Wt=b(),ut=H("p"),ut.textContent=Kt,ft=b(),Ne=H("h2"),Ne.innerHTML=la,wa=b(),q(ht.$$.fragment),pt=b(),ve=H("h2"),ve.innerHTML=va,Ha=b(),q(gt.$$.fragment),ka=b(),He=H("h2"),He.innerHTML=Yt,Xt=b(),de&&de.c(),Zt=b(),me&&me.c(),ea=b(),Mt=H("p"),Nt.c(),yt=b(),q(qe.$$.fragment),ta=b(),q(bt.$$.fragment),$a=b(),Et=H("p"),Et.textContent=aa,wt=b(),Oe=H("h2"),Oe.innerHTML=Qa,Sa=b(),q(vt.$$.fragment),Ja=b(),j=H("h2"),j.innerHTML=B,Ht=b(),ue&&ue.c(),qa=b(),q(ra.$$.fragment),Ra=b(),kt=H("p"),Va=$(`This is Hamburg's finest published small-area grain (statistisches Gebiet) — there is no further
level to drill into. `),Ot.c(),ja=b(),Lt=H("h2"),Lt.innerHTML=xr,ir=b(),ke=H("ul"),_a=H("li"),Ma=H("strong"),Ma.textContent=Tr,pr=$(` Hamburg's own
statistisches-Gebiet source has no name field, so `),Dt.c(),gr=b(),Ea=H("li"),Ea.innerHTML=Cr,yr=b(),La=H("li"),La.innerHTML=Gr,br=b(),Ia=H("li"),Ia.innerHTML=qr,wr=b(),Na=H("li"),Na.innerHTML=Rr,vr=b(),Oa=H("li"),Oa.innerHTML=Mr,sr=b(),ca=H("h2"),ca.innerHTML=Er,or=b(),xa=H("p"),xa.innerHTML=Lr,nr=b(),Xa=H("hr"),lr=b(),q(Da.$$.fragment),this.h()},l(e){da&&da.l(e),r=y(e);const o=qi("svelte-2igo1p",document.head);er.l(o),a=v(o,"META",{name:!0,content:!0}),t=v(o,"META",{name:!0,content:!0}),ma&&ma.l(o),n=hr(),o.forEach(l),s=y(e),Y&&Y.l(e),d=y(e),X&&X.l(e),c=y(e),Z&&Z.l(e),h=y(e),ee&&ee.l(e),S=y(e),te&&te.l(e),g=y(e),ae&&ae.l(e),x=y(e),re&&re.l(e),pe=y(e),ie&&ie.l(e),A=y(e),G(U.$$.fragment,e),O=y(e),G(z.$$.fragment,e),ye=y(e),G(P.$$.fragment,e),E=y(e),N=v(e,"P",{});var F=Se(N);ia=k(F,"Up: "),It.l(F),W=k(F," · "),I=v(F,"A",{href:!0,"data-svelte-h":!0}),M(I)!=="svelte-1wr74xi"&&(I.textContent=Ye),sa=k(F," · "),Me=v(F,"A",{href:!0,"data-svelte-h":!0}),M(Me)!=="svelte-46ercb"&&(Me.textContent=za),F.forEach(l),oa=y(e),se&&se.l(e),u=y(e),jt=v(e,"H2",{class:!0,id:!0});var tr=Se(jt);Bt=v(tr,"A",{href:!0});var Ba=Se(Bt);Ga=k(Ba,i[11]),Ya=k(Ba," at a glance"),Ba.forEach(l),tr.forEach(l),Q=y(e);for(let Ka=0;Ka<$e.length;Ka+=1)$e[Ka].l(e);f=y(e),be=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(be)!=="svelte-14f17uo"&&(be.innerHTML=At),Ft=y(e),G(Fe.$$.fragment,e),fa=y(e),G(xt.$$.fragment,e),Xe=y(e),ge.l(e),zt=y(e),G(Ze.$$.fragment,e),ha=y(e),G(xe.$$.fragment,e),et=y(e),G(ze.$$.fragment,e),Je=y(e),G(Tt.$$.fragment,e),pa=y(e),G(Ee.$$.fragment,e),tt=y(e),G(Ve.$$.fragment,e),Ct=y(e),fe&&fe.l(e),Pt=y(e),at=v(e,"P",{class:!0,"data-svelte-h":!0}),M(at)!=="svelte-1om3efr"&&(at.innerHTML=Ut),rt=y(e),G(Pe.$$.fragment,e),Gt=y(e),We=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(We)!=="svelte-1i9w9pn"&&(We.innerHTML=Pa),it=y(e),we=v(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),M(we)!=="svelte-yatnem"&&(we.innerHTML=ga),qt=y(e),st=v(e,"P",{class:!0,"data-svelte-h":!0}),M(st)!=="svelte-1s6me3w"&&(st.innerHTML=Ua),ot=y(e),oe&&oe.l(e),Ue=y(e),ne&&ne.l(e),nt=y(e),G(Le.$$.fragment,e),ya=y(e),Re&&Re.l(e),Qt=y(e),G(Te.$$.fragment,e),lt=y(e),Ie=v(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),M(Ie)!=="svelte-1uvjo0a"&&(Ie.innerHTML=na),ba=y(e),_t=v(e,"P",{class:!0,"data-svelte-h":!0}),M(_t)!=="svelte-uq7p2u"&&(_t.innerHTML=Jt),ct=y(e),le&&le.l(e),dt=y(e),_e&&_e.l(e),Ke=y(e),Ge.l(e),Qe=y(e),he&&he.l(e),mt=y(e),ce&&ce.l(e),Wt=y(e),ut=v(e,"P",{class:!0,"data-svelte-h":!0}),M(ut)!=="svelte-1ruaof5"&&(ut.textContent=Kt),ft=y(e),Ne=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(Ne)!=="svelte-4kb45v"&&(Ne.innerHTML=la),wa=y(e),G(ht.$$.fragment,e),pt=y(e),ve=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(ve)!=="svelte-1mdzqzc"&&(ve.innerHTML=va),Ha=y(e),G(gt.$$.fragment,e),ka=y(e),He=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(He)!=="svelte-12k6lqd"&&(He.innerHTML=Yt),Xt=y(e),de&&de.l(e),Zt=y(e),me&&me.l(e),ea=y(e),Mt=v(e,"P",{});var ar=Se(Mt);Nt.l(ar),ar.forEach(l),yt=y(e),G(qe.$$.fragment,e),ta=y(e),G(bt.$$.fragment,e),$a=y(e),Et=v(e,"P",{"data-svelte-h":!0}),M(Et)!=="svelte-ja6pm6"&&(Et.textContent=aa),wt=y(e),Oe=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(Oe)!=="svelte-13a10dj"&&(Oe.innerHTML=Qa),Sa=y(e),G(vt.$$.fragment,e),Ja=y(e),j=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(j)!=="svelte-60cjj9"&&(j.innerHTML=B),Ht=y(e),ue&&ue.l(e),qa=y(e),G(ra.$$.fragment,e),Ra=y(e),kt=v(e,"P",{class:!0});var Aa=Se(kt);Va=k(Aa,`This is Hamburg's finest published small-area grain (statistisches Gebiet) — there is no further
level to drill into. `),Ot.l(Aa),Aa.forEach(l),ja=y(e),Lt=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(Lt)!=="svelte-ad0syq"&&(Lt.innerHTML=xr),ir=y(e),ke=v(e,"UL",{class:!0});var De=Se(ke);_a=v(De,"LI",{class:!0});var Fa=Se(_a);Ma=v(Fa,"STRONG",{class:!0,"data-svelte-h":!0}),M(Ma)!=="svelte-1fqtrmt"&&(Ma.textContent=Tr),pr=k(Fa,` Hamburg's own
statistisches-Gebiet source has no name field, so `),Dt.l(Fa),Fa.forEach(l),gr=y(De),Ea=v(De,"LI",{class:!0,"data-svelte-h":!0}),M(Ea)!=="svelte-88jax4"&&(Ea.innerHTML=Cr),yr=y(De),La=v(De,"LI",{class:!0,"data-svelte-h":!0}),M(La)!=="svelte-gt4vt1"&&(La.innerHTML=Gr),br=y(De),Ia=v(De,"LI",{class:!0,"data-svelte-h":!0}),M(Ia)!=="svelte-aln53w"&&(Ia.innerHTML=qr),wr=y(De),Na=v(De,"LI",{class:!0,"data-svelte-h":!0}),M(Na)!=="svelte-17ztge1"&&(Na.innerHTML=Rr),vr=y(De),Oa=v(De,"LI",{class:!0,"data-svelte-h":!0}),M(Oa)!=="svelte-190cwc0"&&(Oa.innerHTML=Mr),De.forEach(l),sr=y(e),ca=v(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(ca)!=="svelte-oimjns"&&(ca.innerHTML=Er),or=y(e),xa=v(e,"P",{class:!0,"data-svelte-h":!0}),M(xa)!=="svelte-perq8p"&&(xa.innerHTML=Lr),nr=y(e),Xa=v(e,"HR",{class:!0}),lr=y(e),G(Da.$$.fragment,e),this.h()},h(){w(a,"name","twitter:card"),w(a,"content","summary_large_image"),w(t,"name","twitter:site"),w(t,"content","@evidence_dev"),w(I,"href","/gentriduck/hamburg/area-detail"),w(Me,"href","/gentriduck/hamburg/area/district"),w(Bt,"href","#namelabel-at-a-glance"),w(jt,"class","markdown"),w(jt,"id","namelabel-at-a-glance"),w(be,"class","markdown"),w(be,"id","social-status--trajectory"),w(at,"class","markdown"),w(We,"class","markdown"),w(We,"id","commercial-mix--offering-advantage"),w(we,"class","markdown"),w(we,"id","how-its-commercial-mix-has-developed"),w(st,"class","markdown"),w(Ie,"class","markdown"),w(Ie,"id","offering-advantage-profile"),w(_t,"class","markdown"),w(ut,"class","markdown"),w(Ne,"class","markdown"),w(Ne,"id","within-group-dominance"),w(ve,"class","markdown"),w(ve,"id","people--structure"),w(He,"class","markdown"),w(He,"id","amenities--everyday-infrastructure"),w(Oe,"class","markdown"),w(Oe,"id","land-value--estimated-rent"),w(j,"class","markdown"),w(j,"id","where-this-area-sits"),w(kt,"class","markdown"),w(Lt,"class","markdown"),w(Lt,"id","honest-caveats"),w(Ma,"class","markdown"),w(_a,"class","markdown"),w(Ea,"class","markdown"),w(La,"class","markdown"),w(Ia,"class","markdown"),w(Na,"class","markdown"),w(Oa,"class","markdown"),w(ke,"class","markdown"),w(ca,"class","markdown"),w(ca,"id","further-reading"),w(xa,"class","markdown"),w(Xa,"class","markdown")},m(e,o){da&&da.m(e,o),_(e,r,o),er.m(document.head,null),R(document.head,a),R(document.head,t),ma&&ma.m(document.head,null),R(document.head,n),_(e,s,o),Y&&Y.m(e,o),_(e,d,o),X&&X.m(e,o),_(e,c,o),Z&&Z.m(e,o),_(e,h,o),ee&&ee.m(e,o),_(e,S,o),te&&te.m(e,o),_(e,g,o),ae&&ae.m(e,o),_(e,x,o),re&&re.m(e,o),_(e,pe,o),ie&&ie.m(e,o),_(e,A,o),C(U,e,o),_(e,O,o),C(z,e,o),_(e,ye,o),C(P,e,o),_(e,E,o),_(e,N,o),R(N,ia),It.m(N,null),R(N,W),R(N,I),R(N,sa),R(N,Me),_(e,oa,o),se&&se.m(e,o),_(e,u,o),_(e,jt,o),R(jt,Bt),R(Bt,Ga),R(Bt,Ya),_(e,Q,o);for(let F=0;F<$e.length;F+=1)$e[F]&&$e[F].m(e,o);_(e,f,o),_(e,be,o),_(e,Ft,o),C(Fe,e,o),_(e,fa,o),C(xt,e,o),_(e,Xe,o),Ta[K].m(e,o),_(e,zt,o),C(Ze,e,o),_(e,ha,o),C(xe,e,o),_(e,et,o),C(ze,e,o),_(e,Je,o),C(Tt,e,o),_(e,pa,o),C(Ee,e,o),_(e,tt,o),C(Ve,e,o),_(e,Ct,o),fe&&fe.m(e,o),_(e,Pt,o),_(e,at,o),_(e,rt,o),C(Pe,e,o),_(e,Gt,o),_(e,We,o),_(e,it,o),_(e,we,o),_(e,qt,o),_(e,st,o),_(e,ot,o),oe&&oe.m(e,o),_(e,Ue,o),ne&&ne.m(e,o),_(e,nt,o),C(Le,e,o),_(e,ya,o),Re&&Re.m(e,o),_(e,Qt,o),C(Te,e,o),_(e,lt,o),_(e,Ie,o),_(e,ba,o),_(e,_t,o),_(e,ct,o),le&&le.m(e,o),_(e,dt,o),_e&&_e.m(e,o),_(e,Ke,o),Ca[Ce].m(e,o),_(e,Qe,o),he&&he.m(e,o),_(e,mt,o),ce&&ce.m(e,o),_(e,Wt,o),_(e,ut,o),_(e,ft,o),_(e,Ne,o),_(e,wa,o),C(ht,e,o),_(e,pt,o),_(e,ve,o),_(e,Ha,o),C(gt,e,o),_(e,ka,o),_(e,He,o),_(e,Xt,o),de&&de.m(e,o),_(e,Zt,o),me&&me.m(e,o),_(e,ea,o),_(e,Mt,o),Nt.m(Mt,null),_(e,yt,o),C(qe,e,o),_(e,ta,o),C(bt,e,o),_(e,$a,o),_(e,Et,o),_(e,wt,o),_(e,Oe,o),_(e,Sa,o),C(vt,e,o),_(e,Ja,o),_(e,j,o),_(e,Ht,o),ue&&ue.m(e,o),_(e,qa,o),C(ra,e,o),_(e,Ra,o),_(e,kt,o),R(kt,Va),Ot.m(kt,null),_(e,ja,o),_(e,Lt,o),_(e,ir,o),_(e,ke,o),R(ke,_a),R(_a,Ma),R(_a,pr),Dt.m(_a,null),R(ke,gr),R(ke,Ea),R(ke,yr),R(ke,La),R(ke,br),R(ke,Ia),R(ke,wr),R(ke,Na),R(ke,vr),R(ke,Oa),_(e,sr,o),_(e,ca,o),_(e,or,o),_(e,xa,o),_(e,nr,o),_(e,Xa,o),_(e,lr,o),C(Da,e,o),Za=!0},p(e,o){var Yr;typeof L<"u"&&(L.title||(Yr=L.og)!=null&&Yr.title)&&L.hide_title!==!0&&da.p(e,o),er.p(e,o),typeof L=="object"&&ma.p(e,o),e[0]?Y?(Y.p(e,o),o[0]&1&&m(Y,1)):(Y=ii(e),Y.c(),m(Y,1),Y.m(d.parentNode,d)):Y&&(V(),p(Y,1,1,()=>{Y=null}),J()),e[15]?X?(X.p(e,o),o[0]&32768&&m(X,1)):(X=si(e),X.c(),m(X,1),X.m(c.parentNode,c)):X&&(V(),p(X,1,1,()=>{X=null}),J()),e[1]?Z?(Z.p(e,o),o[0]&2&&m(Z,1)):(Z=oi(e),Z.c(),m(Z,1),Z.m(h.parentNode,h)):Z&&(V(),p(Z,1,1,()=>{Z=null}),J()),e[2]?ee?(ee.p(e,o),o[0]&4&&m(ee,1)):(ee=ni(e),ee.c(),m(ee,1),ee.m(S.parentNode,S)):ee&&(V(),p(ee,1,1,()=>{ee=null}),J()),e[3]?te?(te.p(e,o),o[0]&8&&m(te,1)):(te=li(e),te.c(),m(te,1),te.m(g.parentNode,g)):te&&(V(),p(te,1,1,()=>{te=null}),J()),e[4]?ae?(ae.p(e,o),o[0]&16&&m(ae,1)):(ae=_i(e),ae.c(),m(ae,1),ae.m(x.parentNode,x)):ae&&(V(),p(ae,1,1,()=>{ae=null}),J()),e[5]?re?(re.p(e,o),o[0]&32&&m(re,1)):(re=ci(e),re.c(),m(re,1),re.m(pe.parentNode,pe)):re&&(V(),p(re,1,1,()=>{re=null}),J()),e[6]?ie?(ie.p(e,o),o[0]&64&&m(ie,1)):(ie=di(e),ie.c(),m(ie,1),ie.m(A.parentNode,A)):ie&&(V(),p(ie,1,1,()=>{ie=null}),J());const F={};o[0]&134217728&&(F.crumbs=e[27]),U.$set(F);const tr={};o[0]&67108864&&(tr.title=e[26]),z.$set(tr);const Ba={};if(o[0]&268435456&&(Ba.eyebrow=e[28]),o[0]&2048&&(Ba.title=e[11]),P.$set(Ba),_r===(_r=Ir(e))&&It?It.p(e,o):(It.d(1),It=_r(e),It&&(It.c(),It.m(N,W))),e[15].length===0?se?(se.p(e,o),o[0]&32768&&m(se,1)):(se=mi(e),se.c(),m(se,1),se.m(u.parentNode,u)):se&&(V(),p(se,1,1,()=>{se=null}),J()),(!Za||o[0]&2048)&&St(Ga,e[11]),o[0]&8388608){Wa=ei(e[23]);let $t;for($t=0;$t<Wa.length;$t+=1){const Xr=ri(e,Wa,$t);$e[$t]?$e[$t].p(Xr,o):($e[$t]=ui(Xr),$e[$t].c(),$e[$t].m(f.parentNode,f))}for(;$t<$e.length;$t+=1)$e[$t].d(1);$e.length=Wa.length}const ar={};o[4]&32&&(ar.$$scope={dirty:o,ctx:e}),Fe.$set(ar);let Aa=K;K=Or(e),K===Aa?Ta[K].p(e,o):(V(),p(Ta[Aa],1,1,()=>{Ta[Aa]=null}),J(),ge=Ta[K],ge?ge.p(e,o):(ge=Ta[K]=Nr[K](e),ge.c()),m(ge,1),ge.m(zt.parentNode,zt));const De={};o[0]&16&&(De.data=e[4]),Ze.$set(De);const Fa={};o[0]&16&&(Fa.data=e[4]),xe.$set(Fa);const Ka={};o[0]&16&&(Ka.data=e[4]),ze.$set(Ka),!e[12]&&e[4].length===0?fe?o[0]&4112&&m(fe,1):(fe=fi(e),fe.c(),m(fe,1),fe.m(Pt.parentNode,Pt)):fe&&(V(),p(fe,1,1,()=>{fe=null}),J());const Ur={};o[4]&32&&(Ur.$$scope={dirty:o,ctx:e}),Pe.$set(Ur),e[7]?oe?(oe.p(e,o),o[0]&128&&m(oe,1)):(oe=hi(e),oe.c(),m(oe,1),oe.m(Ue.parentNode,Ue)):oe&&(V(),p(oe,1,1,()=>{oe=null}),J()),e[8]?ne?(ne.p(e,o),o[0]&256&&m(ne,1)):(ne=pi(e),ne.c(),m(ne,1),ne.m(nt.parentNode,nt)):ne&&(V(),p(ne,1,1,()=>{ne=null}),J());const ur={};o[0]&128&&(ur.data=e[7]),o[0]&4194304&&(ur.seriesOrder=e[22]),o[0]&2048&&(ur.title="Mapped places by category, "+e[11]+" (largest segment first)"),Le.$set(ur),e[21]&&e[21].area_top_category?Re?Re.p(e,o):(Re=gi(e),Re.c(),Re.m(Qt.parentNode,Qt)):Re&&(Re.d(1),Re=null);const Qr={};o[4]&32&&(Qr.$$scope={dirty:o,ctx:e}),Te.$set(Qr),e[9]?le?(le.p(e,o),o[0]&512&&m(le,1)):(le=yi(e),le.c(),m(le,1),le.m(dt.parentNode,dt)):le&&(V(),p(le,1,1,()=>{le=null}),J()),e[16]?_e?(_e.p(e,o),o[0]&65536&&m(_e,1)):(_e=bi(e),_e.c(),m(_e,1),_e.m(Ke.parentNode,Ke)):_e&&(V(),p(_e,1,1,()=>{_e=null}),J());let Hr=Ce;Ce=Br(e),Ce===Hr?Ca[Ce].p(e,o):(V(),p(Ca[Hr],1,1,()=>{Ca[Hr]=null}),J(),Ge=Ca[Ce],Ge?Ge.p(e,o):(Ge=Ca[Ce]=Dr[Ce](e),Ge.c()),m(Ge,1),Ge.m(Qe.parentNode,Qe)),o[0]&66560&&(Rt=e[16][0]&&Number(e[16][0].n_flagged)>0&&e[10].length>0),Rt?he?o[0]&66560&&m(he,1):(he=wi(e),he.c(),m(he,1),he.m(mt.parentNode,mt)):he&&(V(),p(he,1,1,()=>{he=null}),J()),o[0]&1024&&(Vt=e[10].some(Si)),Vt?ce?(ce.p(e,o),o[0]&1024&&m(ce,1)):(ce=vi(e),ce.c(),m(ce,1),ce.m(Wt.parentNode,Wt)):ce&&(V(),p(ce,1,1,()=>{ce=null}),J());const Jr={};o[4]&32&&(Jr.$$scope={dirty:o,ctx:e}),ht.$set(Jr);const Vr={};o[4]&32&&(Vr.$$scope={dirty:o,ctx:e}),gt.$set(Vr),e[17]?de?(de.p(e,o),o[0]&131072&&m(de,1)):(de=Hi(e),de.c(),m(de,1),de.m(Zt.parentNode,Zt)):de&&(V(),p(de,1,1,()=>{de=null}),J()),e[18]?me?(me.p(e,o),o[0]&262144&&m(me,1)):(me=ki(e),me.c(),m(me,1),me.m(ea.parentNode,ea)):me&&(V(),p(me,1,1,()=>{me=null}),J()),cr===(cr=Ar(e))&&Nt?Nt.p(e,o):(Nt.d(1),Nt=cr(e),Nt&&(Nt.c(),Nt.m(Mt,null)));const kr={};o[0]&262144&&(kr.data=e[18]),o[4]&32&&(kr.$$scope={dirty:o,ctx:e}),qe.$set(kr);const Wr={};o[4]&32&&(Wr.$$scope={dirty:o,ctx:e}),bt.$set(Wr);const Kr={};o[4]&32&&(Kr.$$scope={dirty:o,ctx:e}),vt.$set(Kr),e[19]?ue?(ue.p(e,o),o[0]&524288&&m(ue,1)):(ue=$i(e),ue.c(),m(ue,1),ue.m(qa.parentNode,qa)):ue&&(V(),p(ue,1,1,()=>{ue=null}),J());const $r={};o[0]&524288&&($r.data=e[19]),o[0]&18432&&($r.title=e[11]??e[14]),ra.$set($r),dr===(dr=Fr(e))&&Ot?Ot.p(e,o):(Ot.d(1),Ot=dr(e),Ot&&(Ot.c(),Ot.m(kt,null))),mr===(mr=zr(e))&&Dt?Dt.p(e,o):(Dt.d(1),Dt=mr(e),Dt&&(Dt.c(),Dt.m(_a,null)))},i(e){Za||(m(Y),m(X),m(Z),m(ee),m(te),m(ae),m(re),m(ie),m(U.$$.fragment,e),m(z.$$.fragment,e),m(P.$$.fragment,e),m(se),m(Fe.$$.fragment,e),m(xt.$$.fragment,e),m(ge),m(Ze.$$.fragment,e),m(xe.$$.fragment,e),m(ze.$$.fragment,e),m(Tt.$$.fragment,e),m(Ee.$$.fragment,e),m(Ve.$$.fragment,e),m(fe),m(Pe.$$.fragment,e),m(oe),m(ne),m(Le.$$.fragment,e),m(Te.$$.fragment,e),m(le),m(_e),m(Ge),m(he),m(ce),m(ht.$$.fragment,e),m(gt.$$.fragment,e),m(de),m(me),m(qe.$$.fragment,e),m(bt.$$.fragment,e),m(vt.$$.fragment,e),m(ue),m(ra.$$.fragment,e),m(Da.$$.fragment,e),Za=!0)},o(e){p(Y),p(X),p(Z),p(ee),p(te),p(ae),p(re),p(ie),p(U.$$.fragment,e),p(z.$$.fragment,e),p(P.$$.fragment,e),p(se),p(Fe.$$.fragment,e),p(xt.$$.fragment,e),p(ge),p(Ze.$$.fragment,e),p(xe.$$.fragment,e),p(ze.$$.fragment,e),p(Tt.$$.fragment,e),p(Ee.$$.fragment,e),p(Ve.$$.fragment,e),p(fe),p(Pe.$$.fragment,e),p(oe),p(ne),p(Le.$$.fragment,e),p(Te.$$.fragment,e),p(le),p(_e),p(Ge),p(he),p(ce),p(ht.$$.fragment,e),p(gt.$$.fragment,e),p(de),p(me),p(qe.$$.fragment,e),p(bt.$$.fragment,e),p(vt.$$.fragment,e),p(ue),p(ra.$$.fragment,e),p(Da.$$.fragment,e),Za=!1},d(e){e&&(l(r),l(s),l(d),l(c),l(h),l(S),l(g),l(x),l(pe),l(A),l(O),l(ye),l(E),l(N),l(oa),l(u),l(jt),l(Q),l(f),l(be),l(Ft),l(fa),l(Xe),l(zt),l(ha),l(et),l(Je),l(pa),l(tt),l(Ct),l(Pt),l(at),l(rt),l(Gt),l(We),l(it),l(we),l(qt),l(st),l(ot),l(Ue),l(nt),l(ya),l(Qt),l(lt),l(Ie),l(ba),l(_t),l(ct),l(dt),l(Ke),l(Qe),l(mt),l(Wt),l(ut),l(ft),l(Ne),l(wa),l(pt),l(ve),l(Ha),l(ka),l(He),l(Xt),l(Zt),l(ea),l(Mt),l(yt),l(ta),l($a),l(Et),l(wt),l(Oe),l(Sa),l(Ja),l(j),l(Ht),l(qa),l(Ra),l(kt),l(ja),l(Lt),l(ir),l(ke),l(sr),l(ca),l(or),l(xa),l(nr),l(Xa),l(lr)),da&&da.d(e),er.d(e),l(a),l(t),ma&&ma.d(e),l(n),Y&&Y.d(e),X&&X.d(e),Z&&Z.d(e),ee&&ee.d(e),te&&te.d(e),ae&&ae.d(e),re&&re.d(e),ie&&ie.d(e),T(U,e),T(z,e),T(P,e),It.d(),se&&se.d(e),Gi($e,e),T(Fe,e),T(xt,e),Ta[K].d(e),T(Ze,e),T(xe,e),T(ze,e),T(Tt,e),T(Ee,e),T(Ve,e),fe&&fe.d(e),T(Pe,e),oe&&oe.d(e),ne&&ne.d(e),T(Le,e),Re&&Re.d(e),T(Te,e),le&&le.d(e),_e&&_e.d(e),Ca[Ce].d(e),he&&he.d(e),ce&&ce.d(e),T(ht,e),T(gt,e),de&&de.d(e),me&&me.d(e),Nt.d(),T(qe,e),T(bt,e),T(vt,e),ue&&ue.d(e),T(ra,e),Ot.d(),Dt.d(),T(Da,e)}}}const L={},jr=5,Si=i=>i.lowBase,ji=i=>i.lowBase,xi=i=>`${i.domain} (${i.poiCount??0})`;function Bs(i,r,a){let t,n,s,d,c,h,S,g,x,pe,A,U,O,z,ye,P,E,N,ia,W,I,Ye,sa,Me,za;Zr(i,as,j=>a(101,Me=j)),Zr(i,ai,j=>a(106,za=j));let{data:oa}=r,{data:u={},customFormattingSettings:jt,__db:Bt,inputs:Ga}=oa;Ri(ai,za="89d6a2c7209c2d907e58ae263a74d1a5",za);let Ya=Xi(Yi(Ga));Mi(Ya.subscribe(j=>Ga=j)),Ei(ts,{getCustomFormats:()=>jt.customFormats||[]});const Q=(j,B)=>ss(Bt.query,j,{query_name:B});Zi(Q);let f=Me.params;Li(()=>!0);let be={initialData:void 0,initialError:void 0},At=D`-- Build-time-fixed route parameter, the same \`${f.code}\` interpolation mechanism every
-- templated page on this site uses (see e.g. pages/berlin/area/[code].md's \`area_info\` query) --
-- selected into a plain row so it can be referenced in markup as \`code_info[0].area_code\`.
select '${f.code}' as area_code`,Ft=`-- Build-time-fixed route parameter, the same \`${f.code}\` interpolation mechanism every
-- templated page on this site uses (see e.g. pages/berlin/area/[code].md's \`area_info\` query) --
-- selected into a plain row so it can be referenced in markup as \`code_info[0].area_code\`.
select '${f.code}' as area_code`;u.code_info_data&&(u.code_info_data instanceof Error?be.initialError=u.code_info_data:be.initialData=u.code_info_data,u.code_info_columns&&(be.knownColumns=u.code_info_columns));let Fe,fa=!1;const xt=Be.createReactive({callback:j=>{a(0,Fe=j)},execFn:Q},{id:"code_info",...be});xt(Ft,{noResolve:At,...be}),globalThis[Symbol.for("code_info")]={get value(){return Fe}};let Xe={initialData:void 0,initialError:void 0},K=D`select area_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`,ge=`select area_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`;u.area_exists_data&&(u.area_exists_data instanceof Error?Xe.initialError=u.area_exists_data:Xe.initialData=u.area_exists_data,u.area_exists_columns&&(Xe.knownColumns=u.area_exists_columns));let zt,Ze=!1;const ha=Be.createReactive({callback:j=>{a(15,zt=j)},execFn:Q},{id:"area_exists",...Xe});ha(ge,{noResolve:K,...Xe}),globalThis[Symbol.for("area_exists")]={get value(){return zt}};let xe={initialData:void 0,initialError:void 0},et=D`-- #307/#352: the Gebiet's display label. The source has no Gebiet names, so
-- dim_area_geometry.area_name for subarea_l2 is derived (int_hamburg_gebiet_names):
-- '<Stadtteil> · <OSM place name>' where an OSM neighbourhood/quarter point lies inside the
-- Gebiet, else '<Stadtteil> · Gebiet <code>'. Every Gebiet has one; the script fallback below
-- only covers a route with no geometry row at all.
-- #353 (#352 review follow-up): \`label_has_code\` is the ONE label-contains-code test used site-wide
-- (same expression as the code_note columns on /hamburg/maps, /hamburg/poi-map and the Gebiet
-- lists), replacing a JS \`areaName.includes(code)\` check that could also match a code appearing
-- inside an OSM name.
select area_name, strpos(area_name, 'Gebiet ' || area_code) > 0 as label_has_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`,ze=`-- #307/#352: the Gebiet's display label. The source has no Gebiet names, so
-- dim_area_geometry.area_name for subarea_l2 is derived (int_hamburg_gebiet_names):
-- '<Stadtteil> · <OSM place name>' where an OSM neighbourhood/quarter point lies inside the
-- Gebiet, else '<Stadtteil> · Gebiet <code>'. Every Gebiet has one; the script fallback below
-- only covers a route with no geometry row at all.
-- #353 (#352 review follow-up): \`label_has_code\` is the ONE label-contains-code test used site-wide
-- (same expression as the code_note columns on /hamburg/maps, /hamburg/poi-map and the Gebiet
-- lists), replacing a JS \`areaName.includes(code)\` check that could also match a code appearing
-- inside an OSM name.
select area_name, strpos(area_name, 'Gebiet ' || area_code) > 0 as label_has_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`;u.name_info_data&&(u.name_info_data instanceof Error?xe.initialError=u.name_info_data:xe.initialData=u.name_info_data,u.name_info_columns&&(xe.knownColumns=u.name_info_columns));let Je,Tt=!1;const pa=Be.createReactive({callback:j=>{a(1,Je=j)},execFn:Q},{id:"name_info",...xe});pa(ze,{noResolve:et,...xe}),globalThis[Symbol.for("name_info")]={get value(){return Je}};let Ee={initialData:void 0,initialError:void 0},tt=D`-- #302 (I21-h): resolved parent Stadtteil, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l2_to_l1 CTE, the #374 code-prefix Stadtteil assignment -- see that
-- model's header for the method; this query re-derives nothing). Joined against dim_area_geometry for the
-- display name (structural lookup, not a statistic -- same framing as area_exists above).
-- #353: plus the Stadtteil's own parent district (hh_l1_to_district, source-provided), for the
-- breadcrumb/Up line and the district-total amenity column's label.
select
    h.parent_area_code as stadtteil_code,
    g.area_name as stadtteil_name,
    h2.parent_area_code as district_code,
    gd.area_name as district_name
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.parent_area_code
left join
    gentriduck_marts.mart_area_hierarchy as h2
    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1' and h2.area_code = h.parent_area_code
left join
    gentriduck_marts.dim_area_geometry as gd
    on gd.city_code = 'HH' and gd.area_level = 'district' and gd.area_code = h2.parent_area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = '${f.code}'
limit 1`,Ve=`-- #302 (I21-h): resolved parent Stadtteil, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l2_to_l1 CTE, the #374 code-prefix Stadtteil assignment -- see that
-- model's header for the method; this query re-derives nothing). Joined against dim_area_geometry for the
-- display name (structural lookup, not a statistic -- same framing as area_exists above).
-- #353: plus the Stadtteil's own parent district (hh_l1_to_district, source-provided), for the
-- breadcrumb/Up line and the district-total amenity column's label.
select
    h.parent_area_code as stadtteil_code,
    g.area_name as stadtteil_name,
    h2.parent_area_code as district_code,
    gd.area_name as district_name
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.parent_area_code
left join
    gentriduck_marts.mart_area_hierarchy as h2
    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1' and h2.area_code = h.parent_area_code
left join
    gentriduck_marts.dim_area_geometry as gd
    on gd.city_code = 'HH' and gd.area_level = 'district' and gd.area_code = h2.parent_area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = '${f.code}'
limit 1`;u.parent_info_data&&(u.parent_info_data instanceof Error?Ee.initialError=u.parent_info_data:Ee.initialData=u.parent_info_data,u.parent_info_columns&&(Ee.knownColumns=u.parent_info_columns));let Ct,Pt=!1;const at=Be.createReactive({callback:j=>{a(2,Ct=j)},execFn:Q},{id:"parent_info",...Ee});at(Ve,{noResolve:tt,...Ee}),globalThis[Symbol.for("parent_info")]={get value(){return Ct}};let Ut={initialData:void 0,initialError:void 0},rt=D`-- #353: this Gebiet's current stage and status trend -- the exact row /hamburg/maps' \`areas_leaf\`
-- query colours this Gebiet by (live_data, subarea_l2, latest Hamburg period; H3/#237). Re-shown
-- here, not re-derived. #358: stage_label / status_trend are the dbt display columns.
select
    period_yyyymm,
    status_class as stage,
    status_trend,
    status_index,
    stage_label
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  and area_code = '${f.code}'
  and period_yyyymm = (
      select max(period_yyyymm)
      from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  )`,Pe=`-- #353: this Gebiet's current stage and status trend -- the exact row /hamburg/maps' \`areas_leaf\`
-- query colours this Gebiet by (live_data, subarea_l2, latest Hamburg period; H3/#237). Re-shown
-- here, not re-derived. #358: stage_label / status_trend are the dbt display columns.
select
    period_yyyymm,
    status_class as stage,
    status_trend,
    status_index,
    stage_label
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  and area_code = '${f.code}'
  and period_yyyymm = (
      select max(period_yyyymm)
      from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  )`;u.current_stage_data&&(u.current_stage_data instanceof Error?Ut.initialError=u.current_stage_data:Ut.initialData=u.current_stage_data,u.current_stage_columns&&(Ut.knownColumns=u.current_stage_columns));let Gt,We=!1;const Pa=Be.createReactive({callback:j=>{a(3,Gt=j)},execFn:Q},{id:"current_stage",...Ut});Pa(Pe,{noResolve:rt,...Ut}),globalThis[Symbol.for("current_stage")]={get value(){return Gt}};let it={initialData:void 0,initialError:void 0},we=D`-- #317: real Hamburg trajectory data, via fct_gentrification_trajectory (Hamburg admitted #314,
-- H-C2/#159 cadence-normalized trajectory_window_years=6 window, area_vintage='current'). Same
-- shape as pages/berlin/area/[code].md's own trajectory_summary query, area_vintage/city_code
-- swapped -- no new computation, this ticket is display wiring only.
select
    n_editions,
    first_edition,
    last_edition,
    status_index_first,
    status_index_last,
    status_delta,
    trajectory_type,
    -- #376: display label, not the raw key (proposal L1).
    trajectory_label,
    -- #358: display label, not the raw key (spec §1).
    dominant_stage_label,
    trajectory_confidence
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'`,ga=`-- #317: real Hamburg trajectory data, via fct_gentrification_trajectory (Hamburg admitted #314,
-- H-C2/#159 cadence-normalized trajectory_window_years=6 window, area_vintage='current'). Same
-- shape as pages/berlin/area/[code].md's own trajectory_summary query, area_vintage/city_code
-- swapped -- no new computation, this ticket is display wiring only.
select
    n_editions,
    first_edition,
    last_edition,
    status_index_first,
    status_index_last,
    status_delta,
    trajectory_type,
    -- #376: display label, not the raw key (proposal L1).
    trajectory_label,
    -- #358: display label, not the raw key (spec §1).
    dominant_stage_label,
    trajectory_confidence
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'`;u.trajectory_summary_data&&(u.trajectory_summary_data instanceof Error?it.initialError=u.trajectory_summary_data:it.initialData=u.trajectory_summary_data,u.trajectory_summary_columns&&(it.knownColumns=u.trajectory_summary_columns));let qt,st=!1;const Ua=Be.createReactive({callback:j=>{a(4,qt=j)},execFn:Q},{id:"trajectory_summary",...it});Ua(ga,{noResolve:we,...it}),globalThis[Symbol.for("trajectory_summary")]={get value(){return qt}};let ot={initialData:void 0,initialError:void 0},Ue=D`-- Distribution of trajectory_type across this Gebiet's sibling Gebiete (same Stadtteil) -- the same
-- "N of M other areas ... show this pattern" comparison as the PLR page's district_trajectory_mix,
-- resolved via mart_area_hierarchy's already-published subarea_l2 -> subarea_l1 edge (#374 code prefix,
-- #302/I21-h), not re-derived here.
select t.trajectory_type, t.trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as h
    on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = t.area_code
where
    t.city_code = 'HH' and t.area_vintage = 'current'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' Gebiet has none).
    and t.n_editions >= 2
    and h.parent_area_code = (
        select parent_area_code
        from gentriduck_marts.mart_area_hierarchy
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
        limit 1
    )
group by all`,nt=`-- Distribution of trajectory_type across this Gebiet's sibling Gebiete (same Stadtteil) -- the same
-- "N of M other areas ... show this pattern" comparison as the PLR page's district_trajectory_mix,
-- resolved via mart_area_hierarchy's already-published subarea_l2 -> subarea_l1 edge (#374 code prefix,
-- #302/I21-h), not re-derived here.
select t.trajectory_type, t.trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as h
    on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = t.area_code
where
    t.city_code = 'HH' and t.area_vintage = 'current'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' Gebiet has none).
    and t.n_editions >= 2
    and h.parent_area_code = (
        select parent_area_code
        from gentriduck_marts.mart_area_hierarchy
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
        limit 1
    )
group by all`;u.sibling_trajectory_mix_data&&(u.sibling_trajectory_mix_data instanceof Error?ot.initialError=u.sibling_trajectory_mix_data:ot.initialData=u.sibling_trajectory_mix_data,u.sibling_trajectory_mix_columns&&(ot.knownColumns=u.sibling_trajectory_mix_columns));let Le,ya=!1;const Qt=Be.createReactive({callback:j=>{a(5,Le=j)},execFn:Q},{id:"sibling_trajectory_mix",...ot});Qt(nt,{noResolve:Ue,...ot}),globalThis[Symbol.for("sibling_trajectory_mix")]={get value(){return Le}};let Te={initialData:void 0,initialError:void 0},lt=D`-- #353 (#352 review follow-up): how many Gebiet labels carry an OSM place name, computed instead of
-- the hard-coded "41 of 943" -- same label_has_code test as name_info above.
select
    count(*) filter (where strpos(area_name, 'Gebiet ' || area_code) = 0) as n_osm_named,
    count(*) as n_gebiete
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2'`,Ie=`-- #353 (#352 review follow-up): how many Gebiet labels carry an OSM place name, computed instead of
-- the hard-coded "41 of 943" -- same label_has_code test as name_info above.
select
    count(*) filter (where strpos(area_name, 'Gebiet ' || area_code) = 0) as n_osm_named,
    count(*) as n_gebiete
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2'`;u.gebiet_label_stats_data&&(u.gebiet_label_stats_data instanceof Error?Te.initialError=u.gebiet_label_stats_data:Te.initialData=u.gebiet_label_stats_data,u.gebiet_label_stats_columns&&(Te.knownColumns=u.gebiet_label_stats_columns));let na,ba=!1;const _t=Be.createReactive({callback:j=>{a(6,na=j)},execFn:Q},{id:"gebiet_label_stats",...Te});_t(Ie,{noResolve:lt,...Te}),globalThis[Symbol.for("gebiet_label_stats")]={get value(){return na}};let Jt={initialData:void 0,initialError:void 0},ct=D`-- #353: same query as the Berlin PLR page's poi_trend, Hamburg's single 'current' vintage. The
-- per-Gebiet counts are the ones /hamburg/poi-map's density and tooltip figures are built from.
select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
group by all
order by snapshot_year`,dt=`-- #353: same query as the Berlin PLR page's poi_trend, Hamburg's single 'current' vintage. The
-- per-Gebiet counts are the ones /hamburg/poi-map's density and tooltip figures are built from.
select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
group by all
order by snapshot_year`;u.poi_trend_data&&(u.poi_trend_data instanceof Error?Jt.initialError=u.poi_trend_data:Jt.initialData=u.poi_trend_data,u.poi_trend_columns&&(Jt.knownColumns=u.poi_trend_columns));let Ke,Ce=!1;const Ge=Be.createReactive({callback:j=>{a(7,Ke=j)},execFn:Q},{id:"poi_trend",...Jt});Ge(dt,{noResolve:ct,...Jt}),globalThis[Symbol.for("poi_trend")]={get value(){return Ke}};let Qe={initialData:void 0,initialError:void 0},Rt=D`-- Latest-year top category here vs. this Gebiet's Stadtteil vs. Hamburg -- textual context for the
-- stacked bar below, same shape as the Berlin PLR page's poi_mix_context (plain sums of counts;
-- the Stadtteil set is the mart_area_hierarchy subarea_l2 -> subarea_l1 edge, #374 code prefix).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    stadtteil_mix as (
        select f.poi_category_h, sum(f.poi_count) as poi_count
        from gentriduck_marts.fct_poi_development as f
        join
            gentriduck_marts.mart_area_hierarchy as h
            on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = f.area_code
        where
            f.city_code = 'HH' and f.area_vintage = 'current'
            and h.parent_area_code = (
                select parent_area_code
                from gentriduck_marts.mart_area_hierarchy
                where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
                limit 1
            )
            and f.snapshot_year = (select snapshot_year from area_latest)
        group by f.poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from stadtteil_mix order by poi_count desc limit 1) as stadtteil_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`,mt=`-- Latest-year top category here vs. this Gebiet's Stadtteil vs. Hamburg -- textual context for the
-- stacked bar below, same shape as the Berlin PLR page's poi_mix_context (plain sums of counts;
-- the Stadtteil set is the mart_area_hierarchy subarea_l2 -> subarea_l1 edge, #374 code prefix).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    stadtteil_mix as (
        select f.poi_category_h, sum(f.poi_count) as poi_count
        from gentriduck_marts.fct_poi_development as f
        join
            gentriduck_marts.mart_area_hierarchy as h
            on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = f.area_code
        where
            f.city_code = 'HH' and f.area_vintage = 'current'
            and h.parent_area_code = (
                select parent_area_code
                from gentriduck_marts.mart_area_hierarchy
                where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
                limit 1
            )
            and f.snapshot_year = (select snapshot_year from area_latest)
        group by f.poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from stadtteil_mix order by poi_count desc limit 1) as stadtteil_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`;u.poi_mix_context_data&&(u.poi_mix_context_data instanceof Error?Qe.initialError=u.poi_mix_context_data:Qe.initialData=u.poi_mix_context_data,u.poi_mix_context_columns&&(Qe.knownColumns=u.poi_mix_context_columns));let Vt,Wt=!1;const ut=Be.createReactive({callback:j=>{a(8,Vt=j)},execFn:Q},{id:"poi_mix_context",...Qe});ut(mt,{noResolve:Rt,...Qe}),globalThis[Symbol.for("poi_mix_context")]={get value(){return Vt}};let Kt={initialData:void 0,initialError:void 0},ft=D`-- #353: the same mart rows /hamburg/poi-map colours its map by (HH, standard/faithful), this
-- Gebiet, latest snapshot_year with a value. Rows carrying the mart's minimum-base flag are
-- dropped here -- /hamburg/poi-map shows the same Gebiet-years as hatched "No data" -- and their
-- count is disclosed below via poi_oa_suppressed. #357: the mart's zero-filled rows (no POI of
-- the domain, oa_domain NULL) are excluded here and in poi_oa_suppressed, so both read the same
-- rows as before the zero-fill.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and not oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and oa_domain is not null
    )
order by oa_domain desc`,Ne=`-- #353: the same mart rows /hamburg/poi-map colours its map by (HH, standard/faithful), this
-- Gebiet, latest snapshot_year with a value. Rows carrying the mart's minimum-base flag are
-- dropped here -- /hamburg/poi-map shows the same Gebiet-years as hatched "No data" -- and their
-- count is disclosed below via poi_oa_suppressed. #357: the mart's zero-filled rows (no POI of
-- the domain, oa_domain NULL) are excluded here and in poi_oa_suppressed, so both read the same
-- rows as before the zero-fill.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and not oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and oa_domain is not null
    )
order by oa_domain desc`;u.poi_oa_radar_data&&(u.poi_oa_radar_data instanceof Error?Kt.initialError=u.poi_oa_radar_data:Kt.initialData=u.poi_oa_radar_data,u.poi_oa_radar_columns&&(Kt.knownColumns=u.poi_oa_radar_columns));let la,wa=!1;const ht=Be.createReactive({callback:j=>{a(9,la=j)},execFn:Q},{id:"poi_oa_radar",...Kt});ht(Ne,{noResolve:ft,...Kt}),globalThis[Symbol.for("poi_oa_radar")]={get value(){return la}};let pt={initialData:void 0,initialError:void 0},ve=D`select count(*) as n_flagged
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and not is_zero_filled
    )`,va=`select count(*) as n_flagged
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and not is_zero_filled
    )`;u.poi_oa_suppressed_data&&(u.poi_oa_suppressed_data instanceof Error?pt.initialError=u.poi_oa_suppressed_data:pt.initialData=u.poi_oa_suppressed_data,u.poi_oa_suppressed_columns&&(pt.knownColumns=u.poi_oa_suppressed_columns));let Ha,gt=!1;const ka=Be.createReactive({callback:j=>{a(16,Ha=j)},execFn:Q},{id:"poi_oa_suppressed",...pt});ka(va,{noResolve:ve,...pt}),globalThis[Symbol.for("poi_oa_suppressed")]={get value(){return Ha}};let He={initialData:void 0,initialError:void 0},Yt=D`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
order by snapshot_year desc
limit 1`,Xt=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
order by snapshot_year desc
limit 1`;u.amenities_current_data&&(u.amenities_current_data instanceof Error?He.initialError=u.amenities_current_data:He.initialData=u.amenities_current_data,u.amenities_current_columns&&(He.knownColumns=u.amenities_current_columns));let Zt,ea=!1;const Mt=Be.createReactive({callback:j=>{a(17,Zt=j)},execFn:Q},{id:"amenities_current",...He});Mt(Xt,{noResolve:Yt,...He}),globalThis[Symbol.for("amenities_current")]={get value(){return Zt}};let yt={initialData:void 0,initialError:void 0},qe=D`-- One row per infrastructure fact: this area vs. its district (already summed by the mart's own
-- rollup -- extensive counts). Values pre-formatted as text, as on the Berlin page.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'district'
            and area_code = (select h2.parent_area_code
                from gentriduck_marts.mart_area_hierarchy as h1
                join gentriduck_marts.mart_area_hierarchy as h2
                    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1'
                    and h2.area_code = h1.parent_area_code
                where h1.city_code = 'HH' and h1.area_level = 'subarea_l2'
                    and h1.area_code = '${f.code}'
                limit 1)
            and snapshot_year = (select snapshot_year from latest)
    ),
    facts as (
        select 1 as sort_order, 'Schools' as indicator, a.n_schools as area_n, d.n_schools as district_n
        from area_row as a left join district_row as d on true
        union all
        select 2, 'Kindergartens', a.n_kindergartens, d.n_kindergartens
        from area_row as a left join district_row as d on true
        union all
        select 3, 'Doctors', a.n_doctors, d.n_doctors
        from area_row as a left join district_row as d on true
        union all
        select 4, 'Dentists', a.n_dentists, d.n_dentists
        from area_row as a left join district_row as d on true
        union all
        select 5, 'Pharmacies', a.n_pharmacies, d.n_pharmacies
        from area_row as a left join district_row as d on true
        union all
        select 6, 'Supermarkets', a.n_supermarkets, d.n_supermarkets
        from area_row as a left join district_row as d on true
        union all
        select 7, 'Playgrounds', a.n_playgrounds, d.n_playgrounds
        from area_row as a left join district_row as d on true
        union all
        select 8, 'Transit stops', a.n_transit_stops, d.n_transit_stops
        from area_row as a left join district_row as d on true
    )
select sort_order, indicator, cast(cast(area_n as bigint) as varchar) as area_value, cast(cast(district_n as bigint) as varchar) as district_value
from facts
order by sort_order`,ta=`-- One row per infrastructure fact: this area vs. its district (already summed by the mart's own
-- rollup -- extensive counts). Values pre-formatted as text, as on the Berlin page.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'district'
            and area_code = (select h2.parent_area_code
                from gentriduck_marts.mart_area_hierarchy as h1
                join gentriduck_marts.mart_area_hierarchy as h2
                    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1'
                    and h2.area_code = h1.parent_area_code
                where h1.city_code = 'HH' and h1.area_level = 'subarea_l2'
                    and h1.area_code = '${f.code}'
                limit 1)
            and snapshot_year = (select snapshot_year from latest)
    ),
    facts as (
        select 1 as sort_order, 'Schools' as indicator, a.n_schools as area_n, d.n_schools as district_n
        from area_row as a left join district_row as d on true
        union all
        select 2, 'Kindergartens', a.n_kindergartens, d.n_kindergartens
        from area_row as a left join district_row as d on true
        union all
        select 3, 'Doctors', a.n_doctors, d.n_doctors
        from area_row as a left join district_row as d on true
        union all
        select 4, 'Dentists', a.n_dentists, d.n_dentists
        from area_row as a left join district_row as d on true
        union all
        select 5, 'Pharmacies', a.n_pharmacies, d.n_pharmacies
        from area_row as a left join district_row as d on true
        union all
        select 6, 'Supermarkets', a.n_supermarkets, d.n_supermarkets
        from area_row as a left join district_row as d on true
        union all
        select 7, 'Playgrounds', a.n_playgrounds, d.n_playgrounds
        from area_row as a left join district_row as d on true
        union all
        select 8, 'Transit stops', a.n_transit_stops, d.n_transit_stops
        from area_row as a left join district_row as d on true
    )
select sort_order, indicator, cast(cast(area_n as bigint) as varchar) as area_value, cast(cast(district_n as bigint) as varchar) as district_value
from facts
order by sort_order`;u.amenities_table_data&&(u.amenities_table_data instanceof Error?yt.initialError=u.amenities_table_data:yt.initialData=u.amenities_table_data,u.amenities_table_columns&&(yt.knownColumns=u.amenities_table_columns));let bt,$a=!1;const Et=Be.createReactive({callback:j=>{a(18,bt=j)},execFn:Q},{id:"amenities_table",...yt});Et(ta,{noResolve:qe,...yt}),globalThis[Symbol.for("amenities_table")]={get value(){return bt}};let aa={initialData:void 0,initialError:void 0},wt=D`-- Name resolved directly in SQL (not via a JS-templated string literal) so a label containing an
-- OSM name (#307/#352) with a quote character can never break this query's own SQL syntax. The
-- coalesce-to-code is a no-op since #352 (every Gebiet has a label), kept as a guard.
select
    'subarea_l2:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'`,Oe=`-- Name resolved directly in SQL (not via a JS-templated string literal) so a label containing an
-- OSM name (#307/#352) with a quote character can never break this query's own SQL syntax. The
-- coalesce-to-code is a no-op since #352 (every Gebiet has a label), kept as a guard.
select
    'subarea_l2:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'`;u.minimap_areas_data&&(u.minimap_areas_data instanceof Error?aa.initialError=u.minimap_areas_data:aa.initialData=u.minimap_areas_data,u.minimap_areas_columns&&(aa.knownColumns=u.minimap_areas_columns));let Qa,Sa=!1;const vt=Be.createReactive({callback:j=>{a(19,Qa=j)},execFn:Q},{id:"minimap_areas",...aa});vt(Oe,{noResolve:wt,...aa}),globalThis[Symbol.for("minimap_areas")]={get value(){return Qa}};const Ja=-100;return i.$$set=j=>{"data"in j&&a(30,oa=j.data)},i.$$.update=()=>{var j;i.$$.dirty[0]&1073741824&&a(31,{data:u={},customFormattingSettings:jt,__db:Bt}=oa,u),i.$$.dirty[1]&1&&es.set(Object.keys(u).length>0),i.$$.dirty[3]&256&&a(32,f=Me.params),i.$$.dirty[1]&2&&a(34,At=D`-- Build-time-fixed route parameter, the same \`${f.code}\` interpolation mechanism every
-- templated page on this site uses (see e.g. pages/berlin/area/[code].md's \`area_info\` query) --
-- selected into a plain row so it can be referenced in markup as \`code_info[0].area_code\`.
select '${f.code}' as area_code`),i.$$.dirty[1]&2&&a(35,Ft=`-- Build-time-fixed route parameter, the same \`${f.code}\` interpolation mechanism every
-- templated page on this site uses (see e.g. pages/berlin/area/[code].md's \`area_info\` query) --
-- selected into a plain row so it can be referenced in markup as \`code_info[0].area_code\`.
select '${f.code}' as area_code`),i.$$.dirty[1]&60&&(At||!fa?At||(xt(Ft,{noResolve:At,...be}),a(36,fa=!0)):xt(Ft,{noResolve:At})),i.$$.dirty[1]&2&&a(38,K=D`select area_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`),i.$$.dirty[1]&2&&a(39,ge=`select area_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`),i.$$.dirty[1]&960&&(K||!Ze?K||(ha(ge,{noResolve:K,...Xe}),a(40,Ze=!0)):ha(ge,{noResolve:K})),i.$$.dirty[1]&2&&a(42,et=D`-- #307/#352: the Gebiet's display label. The source has no Gebiet names, so
-- dim_area_geometry.area_name for subarea_l2 is derived (int_hamburg_gebiet_names):
-- '<Stadtteil> · <OSM place name>' where an OSM neighbourhood/quarter point lies inside the
-- Gebiet, else '<Stadtteil> · Gebiet <code>'. Every Gebiet has one; the script fallback below
-- only covers a route with no geometry row at all.
-- #353 (#352 review follow-up): \`label_has_code\` is the ONE label-contains-code test used site-wide
-- (same expression as the code_note columns on /hamburg/maps, /hamburg/poi-map and the Gebiet
-- lists), replacing a JS \`areaName.includes(code)\` check that could also match a code appearing
-- inside an OSM name.
select area_name, strpos(area_name, 'Gebiet ' || area_code) > 0 as label_has_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`),i.$$.dirty[1]&2&&a(43,ze=`-- #307/#352: the Gebiet's display label. The source has no Gebiet names, so
-- dim_area_geometry.area_name for subarea_l2 is derived (int_hamburg_gebiet_names):
-- '<Stadtteil> · <OSM place name>' where an OSM neighbourhood/quarter point lies inside the
-- Gebiet, else '<Stadtteil> · Gebiet <code>'. Every Gebiet has one; the script fallback below
-- only covers a route with no geometry row at all.
-- #353 (#352 review follow-up): \`label_has_code\` is the ONE label-contains-code test used site-wide
-- (same expression as the code_note columns on /hamburg/maps, /hamburg/poi-map and the Gebiet
-- lists), replacing a JS \`areaName.includes(code)\` check that could also match a code appearing
-- inside an OSM name.
select area_name, strpos(area_name, 'Gebiet ' || area_code) > 0 as label_has_code
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
limit 1`),i.$$.dirty[1]&15360&&(et||!Tt?et||(pa(ze,{noResolve:et,...xe}),a(44,Tt=!0)):pa(ze,{noResolve:et})),i.$$.dirty[1]&2&&a(46,tt=D`-- #302 (I21-h): resolved parent Stadtteil, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l2_to_l1 CTE, the #374 code-prefix Stadtteil assignment -- see that
-- model's header for the method; this query re-derives nothing). Joined against dim_area_geometry for the
-- display name (structural lookup, not a statistic -- same framing as area_exists above).
-- #353: plus the Stadtteil's own parent district (hh_l1_to_district, source-provided), for the
-- breadcrumb/Up line and the district-total amenity column's label.
select
    h.parent_area_code as stadtteil_code,
    g.area_name as stadtteil_name,
    h2.parent_area_code as district_code,
    gd.area_name as district_name
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.parent_area_code
left join
    gentriduck_marts.mart_area_hierarchy as h2
    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1' and h2.area_code = h.parent_area_code
left join
    gentriduck_marts.dim_area_geometry as gd
    on gd.city_code = 'HH' and gd.area_level = 'district' and gd.area_code = h2.parent_area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = '${f.code}'
limit 1`),i.$$.dirty[1]&2&&a(47,Ve=`-- #302 (I21-h): resolved parent Stadtteil, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l2_to_l1 CTE, the #374 code-prefix Stadtteil assignment -- see that
-- model's header for the method; this query re-derives nothing). Joined against dim_area_geometry for the
-- display name (structural lookup, not a statistic -- same framing as area_exists above).
-- #353: plus the Stadtteil's own parent district (hh_l1_to_district, source-provided), for the
-- breadcrumb/Up line and the district-total amenity column's label.
select
    h.parent_area_code as stadtteil_code,
    g.area_name as stadtteil_name,
    h2.parent_area_code as district_code,
    gd.area_name as district_name
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.parent_area_code
left join
    gentriduck_marts.mart_area_hierarchy as h2
    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1' and h2.area_code = h.parent_area_code
left join
    gentriduck_marts.dim_area_geometry as gd
    on gd.city_code = 'HH' and gd.area_level = 'district' and gd.area_code = h2.parent_area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = '${f.code}'
limit 1`),i.$$.dirty[1]&245760&&(tt||!Pt?tt||(at(Ve,{noResolve:tt,...Ee}),a(48,Pt=!0)):at(Ve,{noResolve:tt})),i.$$.dirty[1]&2&&a(50,rt=D`-- #353: this Gebiet's current stage and status trend -- the exact row /hamburg/maps' \`areas_leaf\`
-- query colours this Gebiet by (live_data, subarea_l2, latest Hamburg period; H3/#237). Re-shown
-- here, not re-derived. #358: stage_label / status_trend are the dbt display columns.
select
    period_yyyymm,
    status_class as stage,
    status_trend,
    status_index,
    stage_label
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  and area_code = '${f.code}'
  and period_yyyymm = (
      select max(period_yyyymm)
      from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  )`),i.$$.dirty[1]&2&&a(51,Pe=`-- #353: this Gebiet's current stage and status trend -- the exact row /hamburg/maps' \`areas_leaf\`
-- query colours this Gebiet by (live_data, subarea_l2, latest Hamburg period; H3/#237). Re-shown
-- here, not re-derived. #358: stage_label / status_trend are the dbt display columns.
select
    period_yyyymm,
    status_class as stage,
    status_trend,
    status_index,
    stage_label
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  and area_code = '${f.code}'
  and period_yyyymm = (
      select max(period_yyyymm)
      from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
  )`),i.$$.dirty[1]&3932160&&(rt||!We?rt||(Pa(Pe,{noResolve:rt,...Ut}),a(52,We=!0)):Pa(Pe,{noResolve:rt})),i.$$.dirty[1]&2&&a(54,we=D`-- #317: real Hamburg trajectory data, via fct_gentrification_trajectory (Hamburg admitted #314,
-- H-C2/#159 cadence-normalized trajectory_window_years=6 window, area_vintage='current'). Same
-- shape as pages/berlin/area/[code].md's own trajectory_summary query, area_vintage/city_code
-- swapped -- no new computation, this ticket is display wiring only.
select
    n_editions,
    first_edition,
    last_edition,
    status_index_first,
    status_index_last,
    status_delta,
    trajectory_type,
    -- #376: display label, not the raw key (proposal L1).
    trajectory_label,
    -- #358: display label, not the raw key (spec §1).
    dominant_stage_label,
    trajectory_confidence
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'`),i.$$.dirty[1]&2&&a(55,ga=`-- #317: real Hamburg trajectory data, via fct_gentrification_trajectory (Hamburg admitted #314,
-- H-C2/#159 cadence-normalized trajectory_window_years=6 window, area_vintage='current'). Same
-- shape as pages/berlin/area/[code].md's own trajectory_summary query, area_vintage/city_code
-- swapped -- no new computation, this ticket is display wiring only.
select
    n_editions,
    first_edition,
    last_edition,
    status_index_first,
    status_index_last,
    status_delta,
    trajectory_type,
    -- #376: display label, not the raw key (proposal L1).
    trajectory_label,
    -- #358: display label, not the raw key (spec §1).
    dominant_stage_label,
    trajectory_confidence
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'`),i.$$.dirty[1]&62914560&&(we||!st?we||(Ua(ga,{noResolve:we,...it}),a(56,st=!0)):Ua(ga,{noResolve:we})),i.$$.dirty[1]&2&&a(58,Ue=D`-- Distribution of trajectory_type across this Gebiet's sibling Gebiete (same Stadtteil) -- the same
-- "N of M other areas ... show this pattern" comparison as the PLR page's district_trajectory_mix,
-- resolved via mart_area_hierarchy's already-published subarea_l2 -> subarea_l1 edge (#374 code prefix,
-- #302/I21-h), not re-derived here.
select t.trajectory_type, t.trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as h
    on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = t.area_code
where
    t.city_code = 'HH' and t.area_vintage = 'current'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' Gebiet has none).
    and t.n_editions >= 2
    and h.parent_area_code = (
        select parent_area_code
        from gentriduck_marts.mart_area_hierarchy
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
        limit 1
    )
group by all`),i.$$.dirty[1]&2&&a(59,nt=`-- Distribution of trajectory_type across this Gebiet's sibling Gebiete (same Stadtteil) -- the same
-- "N of M other areas ... show this pattern" comparison as the PLR page's district_trajectory_mix,
-- resolved via mart_area_hierarchy's already-published subarea_l2 -> subarea_l1 edge (#374 code prefix,
-- #302/I21-h), not re-derived here.
select t.trajectory_type, t.trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as h
    on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = t.area_code
where
    t.city_code = 'HH' and t.area_vintage = 'current'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' Gebiet has none).
    and t.n_editions >= 2
    and h.parent_area_code = (
        select parent_area_code
        from gentriduck_marts.mart_area_hierarchy
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
        limit 1
    )
group by all`),i.$$.dirty[1]&1006632960&&(Ue||!ya?Ue||(Qt(nt,{noResolve:Ue,...ot}),a(60,ya=!0)):Qt(nt,{noResolve:Ue})),i.$$.dirty[1]&1073741824|i.$$.dirty[2]&7&&(lt||!ba?lt||(_t(Ie,{noResolve:lt,...Te}),a(64,ba=!0)):_t(Ie,{noResolve:lt})),i.$$.dirty[1]&2&&a(66,ct=D`-- #353: same query as the Berlin PLR page's poi_trend, Hamburg's single 'current' vintage. The
-- per-Gebiet counts are the ones /hamburg/poi-map's density and tooltip figures are built from.
select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
group by all
order by snapshot_year`),i.$$.dirty[1]&2&&a(67,dt=`-- #353: same query as the Berlin PLR page's poi_trend, Hamburg's single 'current' vintage. The
-- per-Gebiet counts are the ones /hamburg/poi-map's density and tooltip figures are built from.
select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
group by all
order by snapshot_year`),i.$$.dirty[2]&120&&(ct||!Ce?ct||(Ge(dt,{noResolve:ct,...Jt}),a(68,Ce=!0)):Ge(dt,{noResolve:ct})),i.$$.dirty[1]&2&&a(70,Rt=D`-- Latest-year top category here vs. this Gebiet's Stadtteil vs. Hamburg -- textual context for the
-- stacked bar below, same shape as the Berlin PLR page's poi_mix_context (plain sums of counts;
-- the Stadtteil set is the mart_area_hierarchy subarea_l2 -> subarea_l1 edge, #374 code prefix).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    stadtteil_mix as (
        select f.poi_category_h, sum(f.poi_count) as poi_count
        from gentriduck_marts.fct_poi_development as f
        join
            gentriduck_marts.mart_area_hierarchy as h
            on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = f.area_code
        where
            f.city_code = 'HH' and f.area_vintage = 'current'
            and h.parent_area_code = (
                select parent_area_code
                from gentriduck_marts.mart_area_hierarchy
                where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
                limit 1
            )
            and f.snapshot_year = (select snapshot_year from area_latest)
        group by f.poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from stadtteil_mix order by poi_count desc limit 1) as stadtteil_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`),i.$$.dirty[1]&2&&a(71,mt=`-- Latest-year top category here vs. this Gebiet's Stadtteil vs. Hamburg -- textual context for the
-- stacked bar below, same shape as the Berlin PLR page's poi_mix_context (plain sums of counts;
-- the Stadtteil set is the mart_area_hierarchy subarea_l2 -> subarea_l1 edge, #374 code prefix).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    stadtteil_mix as (
        select f.poi_category_h, sum(f.poi_count) as poi_count
        from gentriduck_marts.fct_poi_development as f
        join
            gentriduck_marts.mart_area_hierarchy as h
            on h.city_code = 'HH' and h.area_level = 'subarea_l2' and h.area_code = f.area_code
        where
            f.city_code = 'HH' and f.area_vintage = 'current'
            and h.parent_area_code = (
                select parent_area_code
                from gentriduck_marts.mart_area_hierarchy
                where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
                limit 1
            )
            and f.snapshot_year = (select snapshot_year from area_latest)
        group by f.poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'HH' and area_vintage = 'current'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from stadtteil_mix order by poi_count desc limit 1) as stadtteil_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`),i.$$.dirty[2]&1920&&(Rt||!Wt?Rt||(ut(mt,{noResolve:Rt,...Qe}),a(72,Wt=!0)):ut(mt,{noResolve:Rt})),i.$$.dirty[1]&2&&a(74,ft=D`-- #353: the same mart rows /hamburg/poi-map colours its map by (HH, standard/faithful), this
-- Gebiet, latest snapshot_year with a value. Rows carrying the mart's minimum-base flag are
-- dropped here -- /hamburg/poi-map shows the same Gebiet-years as hatched "No data" -- and their
-- count is disclosed below via poi_oa_suppressed. #357: the mart's zero-filled rows (no POI of
-- the domain, oa_domain NULL) are excluded here and in poi_oa_suppressed, so both read the same
-- rows as before the zero-fill.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and not oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and oa_domain is not null
    )
order by oa_domain desc`),i.$$.dirty[1]&2&&a(75,Ne=`-- #353: the same mart rows /hamburg/poi-map colours its map by (HH, standard/faithful), this
-- Gebiet, latest snapshot_year with a value. Rows carrying the mart's minimum-base flag are
-- dropped here -- /hamburg/poi-map shows the same Gebiet-years as hatched "No data" -- and their
-- count is disclosed below via poi_oa_suppressed. #357: the mart's zero-filled rows (no POI of
-- the domain, oa_domain NULL) are excluded here and in poi_oa_suppressed, so both read the same
-- rows as before the zero-fill.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and not oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and oa_domain is not null
    )
order by oa_domain desc`),i.$$.dirty[2]&30720&&(ft||!wa?ft||(ht(Ne,{noResolve:ft,...Kt}),a(76,wa=!0)):ht(Ne,{noResolve:ft})),i.$$.dirty[1]&2&&a(78,ve=D`select count(*) as n_flagged
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and not is_zero_filled
    )`),i.$$.dirty[1]&2&&a(79,va=`select count(*) as n_flagged
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'HH'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${f.code}'
    and not is_zero_filled
    and oa_domain_min_base_flag
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'HH'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${f.code}'
            and not is_zero_filled
    )`),i.$$.dirty[2]&491520&&(ve||!gt?ve||(ka(va,{noResolve:ve,...pt}),a(80,gt=!0)):ka(va,{noResolve:ve})),i.$$.dirty[1]&2&&a(82,Yt=D`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
order by snapshot_year desc
limit 1`),i.$$.dirty[1]&2&&a(83,Xt=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
order by snapshot_year desc
limit 1`),i.$$.dirty[2]&7864320&&(Yt||!ea?Yt||(Mt(Xt,{noResolve:Yt,...He}),a(84,ea=!0)):Mt(Xt,{noResolve:Yt})),i.$$.dirty[1]&2&&a(86,qe=D`-- One row per infrastructure fact: this area vs. its district (already summed by the mart's own
-- rollup -- extensive counts). Values pre-formatted as text, as on the Berlin page.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'district'
            and area_code = (select h2.parent_area_code
                from gentriduck_marts.mart_area_hierarchy as h1
                join gentriduck_marts.mart_area_hierarchy as h2
                    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1'
                    and h2.area_code = h1.parent_area_code
                where h1.city_code = 'HH' and h1.area_level = 'subarea_l2'
                    and h1.area_code = '${f.code}'
                limit 1)
            and snapshot_year = (select snapshot_year from latest)
    ),
    facts as (
        select 1 as sort_order, 'Schools' as indicator, a.n_schools as area_n, d.n_schools as district_n
        from area_row as a left join district_row as d on true
        union all
        select 2, 'Kindergartens', a.n_kindergartens, d.n_kindergartens
        from area_row as a left join district_row as d on true
        union all
        select 3, 'Doctors', a.n_doctors, d.n_doctors
        from area_row as a left join district_row as d on true
        union all
        select 4, 'Dentists', a.n_dentists, d.n_dentists
        from area_row as a left join district_row as d on true
        union all
        select 5, 'Pharmacies', a.n_pharmacies, d.n_pharmacies
        from area_row as a left join district_row as d on true
        union all
        select 6, 'Supermarkets', a.n_supermarkets, d.n_supermarkets
        from area_row as a left join district_row as d on true
        union all
        select 7, 'Playgrounds', a.n_playgrounds, d.n_playgrounds
        from area_row as a left join district_row as d on true
        union all
        select 8, 'Transit stops', a.n_transit_stops, d.n_transit_stops
        from area_row as a left join district_row as d on true
    )
select sort_order, indicator, cast(cast(area_n as bigint) as varchar) as area_value, cast(cast(district_n as bigint) as varchar) as district_value
from facts
order by sort_order`),i.$$.dirty[1]&2&&a(87,ta=`-- One row per infrastructure fact: this area vs. its district (already summed by the mart's own
-- rollup -- extensive counts). Values pre-formatted as text, as on the Berlin page.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'HH' and area_level = 'district'
            and area_code = (select h2.parent_area_code
                from gentriduck_marts.mart_area_hierarchy as h1
                join gentriduck_marts.mart_area_hierarchy as h2
                    on h2.city_code = 'HH' and h2.area_level = 'subarea_l1'
                    and h2.area_code = h1.parent_area_code
                where h1.city_code = 'HH' and h1.area_level = 'subarea_l2'
                    and h1.area_code = '${f.code}'
                limit 1)
            and snapshot_year = (select snapshot_year from latest)
    ),
    facts as (
        select 1 as sort_order, 'Schools' as indicator, a.n_schools as area_n, d.n_schools as district_n
        from area_row as a left join district_row as d on true
        union all
        select 2, 'Kindergartens', a.n_kindergartens, d.n_kindergartens
        from area_row as a left join district_row as d on true
        union all
        select 3, 'Doctors', a.n_doctors, d.n_doctors
        from area_row as a left join district_row as d on true
        union all
        select 4, 'Dentists', a.n_dentists, d.n_dentists
        from area_row as a left join district_row as d on true
        union all
        select 5, 'Pharmacies', a.n_pharmacies, d.n_pharmacies
        from area_row as a left join district_row as d on true
        union all
        select 6, 'Supermarkets', a.n_supermarkets, d.n_supermarkets
        from area_row as a left join district_row as d on true
        union all
        select 7, 'Playgrounds', a.n_playgrounds, d.n_playgrounds
        from area_row as a left join district_row as d on true
        union all
        select 8, 'Transit stops', a.n_transit_stops, d.n_transit_stops
        from area_row as a left join district_row as d on true
    )
select sort_order, indicator, cast(cast(area_n as bigint) as varchar) as area_value, cast(cast(district_n as bigint) as varchar) as district_value
from facts
order by sort_order`),i.$$.dirty[2]&125829120&&(qe||!$a?qe||(Et(ta,{noResolve:qe,...yt}),a(88,$a=!0)):Et(ta,{noResolve:qe})),i.$$.dirty[1]&2&&a(90,wt=D`-- Name resolved directly in SQL (not via a JS-templated string literal) so a label containing an
-- OSM name (#307/#352) with a quote character can never break this query's own SQL syntax. The
-- coalesce-to-code is a no-op since #352 (every Gebiet has a label), kept as a guard.
select
    'subarea_l2:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'`),i.$$.dirty[1]&2&&a(91,Oe=`-- Name resolved directly in SQL (not via a JS-templated string literal) so a label containing an
-- OSM name (#307/#352) with a quote character can never break this query's own SQL syntax. The
-- coalesce-to-code is a no-op since #352 (every Gebiet has a label), kept as a guard.
select
    'subarea_l2:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2' and area_code = '${f.code}'`),i.$$.dirty[2]&2013265920&&(wt||!Sa?wt||(vt(Oe,{noResolve:wt,...aa}),a(92,Sa=!0)):vt(Oe,{noResolve:wt})),i.$$.dirty[0]&1&&a(14,t=Fe[0]?Fe[0].area_code:""),i.$$.dirty[0]&16384&&a(29,n=t==="106001"),i.$$.dirty[0]&2&&a(100,s=(j=Je==null?void 0:Je[0])!=null&&j.area_name?Je[0].area_name:null),i.$$.dirty[0]&16384|i.$$.dirty[3]&128&&a(11,d=s??`Statistisches Gebiet ${t}`),i.$$.dirty[0]&16386|i.$$.dirty[3]&128&&a(28,c="Chapter 3 — The Evidence · most granular"+(s&&!Je[0].label_has_code?` · Gebiet ${t}`:"")),i.$$.dirty[0]&2048&&a(27,h=[{label:"Hamburg",href:"/hamburg"},{label:"All Gebiete",href:"/hamburg/area"},{label:d}]),i.$$.dirty[3]&128&&a(26,S=s?`${s} — Gebiet profile · Hamburg`:null),i.$$.dirty[0]&4&&a(25,g=Ct==null?void 0:Ct[0]),i.$$.dirty[0]&64&&a(99,x=na==null?void 0:na[0]),i.$$.dirty[3]&64&&a(24,pe=x?`${x.n_osm_named} of ${x.n_gebiete} Gebiete`:"a minority of Gebiete"),i.$$.dirty[0]&8&&a(13,A=Gt==null?void 0:Gt[0]),i.$$.dirty[0]&8192&&a(96,U=A&&A.stage_label?`In Hamburg's latest Sozialmonitoring edition on this site (${String(A.period_yyyymm).slice(0,4)}), this Gebiet is classified in the stage <b>${A.stage_label}</b>. This is a Hamburg-coded stage: it is <b>not directly equivalent</b> to a Berlin stage of the same name (Hamburg measures Dynamik over 3 years, Berlin over 2, so the same name rests on a status trend measured over a different window; see <a href="/gentriduck/methodology">methodology §6</a>).`:"No current Sozialmonitoring stage is on record for this Gebiet in the latest Hamburg edition on this site."),i.$$.dirty[0]&16&&a(97,O=qt==null?void 0:qt[0]),i.$$.dirty[0]&32&&a(98,z=Array.isArray(Le)?Le:Array.from(Le??[])),i.$$.dirty[3]&48&&a(12,ye=(()=>{if(!O||O.n_editions==null)return null;if(O.n_editions<=1)return"Only one annual Sozialmonitoring reading is on record for this Gebiet within the 2019–2025 window, so its pace of change can't be assessed yet.";const B=O.status_delta!=null?Math.abs(Number(O.status_delta)):null,Ht={improving:"moved to a higher-status class",declining:"moved to a lower-status class","stable-established":"stayed at middle or high status","persistently-deprived":"stayed at low or very low status",mixed:"shown no clear direction"}[O.trajectory_type]??"shown an unclassified pattern",ra=!(O.trajectory_type==="improving"||O.trajectory_type==="declining")||B==null?"":B===1?", by one status class":`, by ${B} status classes`;let Ra=`Within the 2019–2025 window (editions ${O.first_edition}–${O.last_edition} on record), it has ${Ht}${ra} (trajectory confidence: ${O.trajectory_confidence}).`;const kt=z.reduce((ja,Lt)=>ja+Number(Lt.n||0),0),Va=z.find(ja=>ja.trajectory_label===O.trajectory_label);return kt-1>0&&Va&&(Ra+=` ${Number(Va.n)-1} of ${kt-1} other Gebiete in this Stadtteil with a usable trajectory show the same "${O.trajectory_label}" trajectory.`),Ra})()),i.$$.dirty[0]&4096|i.$$.dirty[3]&8&&a(23,P=[U,ye].filter(Boolean)),i.$$.dirty[0]&128&&a(95,E=Array.isArray(Ke)?Ke:Array.from(Ke??[])),i.$$.dirty[3]&4&&a(22,N=Array.from(E.reduce((B,Ht)=>(B.set(Ht.poi_category_h,(B.get(Ht.poi_category_h)||0)+Number(Ht.poi_count||0)),B),new Map)).sort((B,Ht)=>Ht[1]-B[1]).map(([B])=>B)),i.$$.dirty[0]&256&&a(21,ia=Vt==null?void 0:Vt[0]),i.$$.dirty[0]&512&&a(94,W=Array.isArray(la)?la:Array.from(la??[])),i.$$.dirty[3]&2&&a(10,I=W.map(B=>({domain:B.poi_domain_h,pct:(Number(B.oa_domain)-1)*100,lowBase:Number(B.poi_count||0)<jr,poiCount:B.poi_count}))),i.$$.dirty[0]&1024&&a(93,Ye=Math.max(100,...I.map(B=>B.pct))*1.1),i.$$.dirty[0]&3072|i.$$.dirty[3]&1&&a(20,sa={tooltip:{},radar:{indicator:I.map(B=>({name:B.lowBase?`${B.domain} †`:B.domain,max:Ye,min:Ja})),splitNumber:4,axisName:{fontSize:10}},series:[{type:"radar",data:[{value:I.map(B=>B.pct),name:d,areaStyle:{opacity:.15}},{value:I.map(()=>0),name:"Citywide baseline (0% = Hamburg average)",lineStyle:{type:"dashed",width:1},areaStyle:{opacity:0},symbol:"none"}]}]})},a(62,lt=D`-- #353 (#352 review follow-up): how many Gebiet labels carry an OSM place name, computed instead of
-- the hard-coded "41 of 943" -- same label_has_code test as name_info above.
select
    count(*) filter (where strpos(area_name, 'Gebiet ' || area_code) = 0) as n_osm_named,
    count(*) as n_gebiete
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2'`),a(63,Ie=`-- #353 (#352 review follow-up): how many Gebiet labels carry an OSM place name, computed instead of
-- the hard-coded "41 of 943" -- same label_has_code test as name_info above.
select
    count(*) filter (where strpos(area_name, 'Gebiet ' || area_code) = 0) as n_osm_named,
    count(*) as n_gebiete
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'subarea_l2'`),[Fe,Je,Ct,Gt,qt,Le,na,Ke,Vt,la,I,d,ye,A,t,zt,Ha,Zt,bt,Qa,sa,ia,N,P,pe,g,S,h,c,n,oa,u,f,be,At,Ft,fa,Xe,K,ge,Ze,xe,et,ze,Tt,Ee,tt,Ve,Pt,Ut,rt,Pe,We,it,we,ga,st,ot,Ue,nt,ya,Te,lt,Ie,ba,Jt,ct,dt,Ce,Qe,Rt,mt,Wt,Kt,ft,Ne,wa,pt,ve,va,gt,He,Yt,Xt,ea,yt,qe,ta,$a,aa,wt,Oe,Sa,Ye,W,E,U,O,z,x,s,Me]}class co extends Oi{constructor(r){super(),Di(this,r,Bs,Ds,Ci,{data:30},null,[-1,-1,-1,-1,-1])}}export{co as component};
