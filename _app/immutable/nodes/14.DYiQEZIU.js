import{s as zs,d as _,x as Ns,w as Ma,i as l,a as O,b as E,c as g,h as Ds,e as B,f as Rr,g as Qe,j as C,k as M,l as y,m as T,t as q,n as Yr,o as Ms,p as Hs,q as Fs,r as As,u as je,v as Is,H as Os}from"../chunks/scheduler.wXRIqz25.js";import{S as Ps,i as Us,d as k,t as f,a as m,c as V,m as R,b as x,e as j,g as G}from"../chunks/index.uz5rP6Z2.js";import{e as Xr}from"../chunks/each.nHEApTB1.js";import{A as Qs,P as Ws}from"../chunks/PageTitle.B5TEl8EZ.js";import{A as Ks}from"../chunks/AreaDrilldownMap.lxMJWjpo.js";import{F as Vs}from"../chunks/FooterNav.REYSnvqk.js";import{H as Gs}from"../chunks/Hero.C0o6T8tj.js";import{S as Js}from"../chunks/StageNumberLegend.DOZy85Oa.js";import{S as Zs}from"../chunks/StatusTrendLegend.CS5WnfS4.js";import{T as Ys}from"../chunks/TrajectoryLegend.CSrRD1j4.js";import{D as kr,C as ve}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{b as qs,w as Xs}from"../chunks/entry.D70xqLjQ.js";import{A as ct}from"../chunks/Alert.B8qUuXfp.js";import{e as ei,s as ai,Q as xe,p as ti,a as es,r as as,C as ri}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as F}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as si}from"../chunks/stores.B9edxtqY.js";import{Q as Ee}from"../chunks/QueryViewer.JI7xtbep.js";import{B as ii,E as ni}from"../chunks/BarChart.m9qzGDhR.js";import{B as mr}from"../chunks/BigValue.l9yri5qh.js";import{L as ts}from"../chunks/LineChart.B__o1hSA.js";import{p as oi}from"../chunks/profile.BW8tN6E9.js";function rs(s,t,r){const a=s.slice();return a[144]=t[r],a}function _i(s){var i;let t,r=(D.title??((i=D.og)==null?void 0:i.title))+"",a;return{c(){t=T("h1"),a=q(r),this.h()},l(o){t=B(o,"H1",{class:!0});var u=Qe(t);a=C(u,r),u.forEach(_),this.h()},h(){E(t,"class","title")},m(o,u){l(o,t,u),O(t,a)},p:je,d(o){o&&_(t)}}}function li(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:je,p:je,d:je}}function di(s){var u;let t,r,a,i,o;return document.title=t=D.title??((u=D.og)==null?void 0:u.title),{c(){r=y(),a=T("meta"),i=y(),o=T("meta"),this.h()},l(d){r=g(d),a=B(d,"META",{property:!0,content:!0}),i=g(d),o=B(d,"META",{name:!0,content:!0}),this.h()},h(){var d,h;E(a,"property","og:title"),E(a,"content",((d=D.og)==null?void 0:d.title)??D.title),E(o,"name","twitter:title"),E(o,"content",((h=D.og)==null?void 0:h.title)??D.title)},m(d,h){l(d,r,h),l(d,a,h),l(d,i,h),l(d,o,h)},p(d,h){var w;h&0&&t!==(t=D.title??((w=D.og)==null?void 0:w.title))&&(document.title=t)},d(d){d&&(_(r),_(a),_(i),_(o))}}}function ci(s){var o,u;let t,r,a=(D.description||((o=D.og)==null?void 0:o.description))&&mi(),i=((u=D.og)==null?void 0:u.image)&&ui();return{c(){a&&a.c(),t=y(),i&&i.c(),r=Rr()},l(d){a&&a.l(d),t=g(d),i&&i.l(d),r=Rr()},m(d,h){a&&a.m(d,h),l(d,t,h),i&&i.m(d,h),l(d,r,h)},p(d,h){var w,b;(D.description||(w=D.og)!=null&&w.description)&&a.p(d,h),(b=D.og)!=null&&b.image&&i.p(d,h)},d(d){d&&(_(t),_(r)),a&&a.d(d),i&&i.d(d)}}}function mi(s){let t,r,a,i,o;return{c(){t=T("meta"),r=y(),a=T("meta"),i=y(),o=T("meta"),this.h()},l(u){t=B(u,"META",{name:!0,content:!0}),r=g(u),a=B(u,"META",{property:!0,content:!0}),i=g(u),o=B(u,"META",{name:!0,content:!0}),this.h()},h(){var u,d,h;E(t,"name","description"),E(t,"content",D.description??((u=D.og)==null?void 0:u.description)),E(a,"property","og:description"),E(a,"content",((d=D.og)==null?void 0:d.description)??D.description),E(o,"name","twitter:description"),E(o,"content",((h=D.og)==null?void 0:h.description)??D.description)},m(u,d){l(u,t,d),l(u,r,d),l(u,a,d),l(u,i,d),l(u,o,d)},p:je,d(u){u&&(_(t),_(r),_(a),_(i),_(o))}}}function ui(s){let t,r,a;return{c(){t=T("meta"),r=y(),a=T("meta"),this.h()},l(i){t=B(i,"META",{property:!0,content:!0}),r=g(i),a=B(i,"META",{name:!0,content:!0}),this.h()},h(){var i,o;E(t,"property","og:image"),E(t,"content",es((i=D.og)==null?void 0:i.image)),E(a,"name","twitter:image"),E(a,"content",es((o=D.og)==null?void 0:o.image))},m(i,o){l(i,t,o),l(i,r,o),l(i,a,o)},p:je,d(i){i&&(_(t),_(r),_(a))}}}function ss(s){let t,r;return t=new Ee({props:{queryID:"area_info",queryResult:s[0]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&1&&(o.queryResult=a[0]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function is(s){let t,r;return t=new Ee({props:{queryID:"district_info",queryResult:s[1]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&2&&(o.queryResult=a[1]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ns(s){let t,r;return t=new Ee({props:{queryID:"context_current",queryResult:s[2]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&4&&(o.queryResult=a[2]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function fi(s){let t,r="Bezirksregion profile";return{c(){t=T("a"),t.textContent=r,this.h()},l(a){t=B(a,"A",{href:!0,"data-svelte-h":!0}),M(t)!=="svelte-9htoed"&&(t.textContent=r),this.h()},h(){E(t,"href","/gentriduck/berlin/area/bezirk")},m(a,i){l(a,t,i)},p:je,d(a){a&&_(t)}}}function pi(s){let t,r,a;return{c(){t=T("a"),r=q("Bezirksregion profile"),this.h()},l(i){t=B(i,"A",{href:!0});var o=Qe(t);r=C(o,"Bezirksregion profile"),o.forEach(_),this.h()},h(){E(t,"href",a="/gentriduck/berlin/area/bzr/"+s[0][0].bzr_code)},m(i,o){l(i,t,o),O(t,r)},p(i,o){o[0]&1&&a!==(a="/gentriduck/berlin/area/bzr/"+i[0][0].bzr_code)&&E(t,"href",a)},d(i){i&&_(t)}}}function os(s){let t,r,a=s[144]+"";return{c(){t=T("p"),r=new Os(!1),this.h()},l(i){t=B(i,"P",{});var o=Qe(t);r=Is(o,!1),o.forEach(_),this.h()},h(){r.a=null},m(i,o){l(i,t,o),r.m(a,t)},p(i,o){o[0]&16777216&&a!==(a=i[144]+"")&&r.p(a)},d(i){i&&_(t)}}}function hi(s){let t,r="How to read the charts:",a,i,o="1 = least deprived",u,d,h="4 = most deprived",w,b,v="falling",z,$,P="less",W,H,we="methodology & data sources",J;return{c(){t=T("b"),t.textContent=r,a=q(" official status runs "),i=T("b"),i.textContent=o,u=q(` to
  `),d=T("b"),d.textContent=h,w=q(", so a "),b=T("b"),b.textContent=v,z=q(" status line means the area became "),$=T("b"),$.textContent=P,W=q(` deprived
  (its status rose) — which is also the signature of gentrification, not automatically good news for
  existing residents. See the `),H=T("a"),H.textContent=we,J=q(` page for a full
  walkthrough. Figures are on Berlin's current (2021+) boundaries and the live social-monitoring
  editions (2021–2025).`),this.h()},l(N){t=B(N,"B",{"data-svelte-h":!0}),M(t)!=="svelte-js88l3"&&(t.textContent=r),a=C(N," official status runs "),i=B(N,"B",{"data-svelte-h":!0}),M(i)!=="svelte-1bcgix4"&&(i.textContent=o),u=C(N,` to
  `),d=B(N,"B",{"data-svelte-h":!0}),M(d)!=="svelte-1cr3k8t"&&(d.textContent=h),w=C(N,", so a "),b=B(N,"B",{"data-svelte-h":!0}),M(b)!=="svelte-164rnor"&&(b.textContent=v),z=C(N," status line means the area became "),$=B(N,"B",{"data-svelte-h":!0}),M($)!=="svelte-u149sn"&&($.textContent=P),W=C(N,` deprived
  (its status rose) — which is also the signature of gentrification, not automatically good news for
  existing residents. See the `),H=B(N,"A",{href:!0,"data-svelte-h":!0}),M(H)!=="svelte-3zcnok"&&(H.textContent=we),J=C(N,` page for a full
  walkthrough. Figures are on Berlin's current (2021+) boundaries and the live social-monitoring
  editions (2021–2025).`),this.h()},h(){E(H,"href","/gentriduck/methodology")},m(N,A){l(N,t,A),l(N,a,A),l(N,i,A),l(N,u,A),l(N,d,A),l(N,w,A),l(N,b,A),l(N,z,A),l(N,$,A),l(N,W,A),l(N,H,A),l(N,J,A)},p:je,d(N){N&&(_(t),_(a),_(i),_(u),_(d),_(w),_(b),_(z),_($),_(W),_(H),_(J))}}}function _s(s){let t,r;return t=new Ee({props:{queryID:"area_trend",queryResult:s[13]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&8192&&(o.queryResult=a[13]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ls(s){let t,r;return t=new Ee({props:{queryID:"trajectory_summary",queryResult:s[3]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&8&&(o.queryResult=a[3]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ds(s){let t,r;return t=new Ee({props:{queryID:"district_trajectory_mix",queryResult:s[4]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&16&&(o.queryResult=a[4]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function gi(s){let t,r;return t=new ct({props:{status:"info",$$slots:{default:[vi]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function yi(s){let t,r;return t=new ct({props:{status:"info",$$slots:{default:[bi]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function wi(s){let t,r,a,i;return t=new mr({props:{data:s[2],value:"stage_label",title:"Current stage"}}),a=new mr({props:{data:s[2],value:"status_trend",title:"Status trend"}}),{c(){j(t.$$.fragment),r=y(),j(a.$$.fragment)},l(o){x(t.$$.fragment,o),r=g(o),x(a.$$.fragment,o)},m(o,u){R(t,o,u),l(o,r,u),R(a,o,u),i=!0},p(o,u){const d={};u[0]&4&&(d.data=o[2]),t.$set(d);const h={};u[0]&4&&(h.data=o[2]),a.$set(h)},i(o){i||(m(t.$$.fragment,o),m(a.$$.fragment,o),i=!0)},o(o){f(t.$$.fragment,o),f(a.$$.fragment,o),i=!1},d(o){o&&_(r),k(t,o),k(a,o)}}}function vi(s){let t;return{c(){t=q(`No stage on record: Berlin's latest social-monitoring edition gives this planning area no status
  classification, so no current stage applies here.`)},l(r){t=C(r,`No stage on record: Berlin's latest social-monitoring edition gives this planning area no status
  classification, so no current stage applies here.`)},m(r,a){l(r,t,a)},d(r){r&&_(t)}}}function bi(s){let t;return{c(){t=q(`This is an uninhabited planning area in Berlin's official population register (e.g. a park,
  development site, or similar) — no current stage applies here.`)},l(r){t=C(r,`This is an uninhabited planning area in Berlin's official population register (e.g. a park,
  development site, or similar) — no current stage applies here.`)},m(r,a){l(r,t,a)},d(r){r&&_(t)}}}function cs(s){let t,r;return t=new Ee({props:{queryID:"poi_trend",queryResult:s[5]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&32&&(o.queryResult=a[5]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ms(s){let t,r;return t=new Ee({props:{queryID:"poi_mix_context",queryResult:s[6]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&64&&(o.queryResult=a[6]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function us(s){let t,r,a=s[22].snapshot_year+"",i,o,u,d=s[22].area_top_category+"",h,w,b,v,z,$=(s[22].district_top_category??"—")+"",P,W,H,we=(s[22].city_top_category??"—")+"",J,N;return{c(){t=T("p"),r=q("The most common kind of mapped place here in "),i=q(a),o=q(" is "),u=T("b"),h=q(d),w=q(`;
across `),b=q(s[10]),v=q(" it's "),z=T("b"),P=q($),W=q(`, and across Berlin as a whole
it's `),H=T("b"),J=q(we),N=q(".")},l(A){t=B(A,"P",{});var I=Qe(t);r=C(I,"The most common kind of mapped place here in "),i=C(I,a),o=C(I," is "),u=B(I,"B",{});var vt=Qe(u);h=C(vt,d),vt.forEach(_),w=C(I,`;
across `),b=C(I,s[10]),v=C(I," it's "),z=B(I,"B",{});var Ha=Qe(z);P=C(Ha,$),Ha.forEach(_),W=C(I,`, and across Berlin as a whole
it's `),H=B(I,"B",{});var Me=Qe(H);J=C(Me,we),Me.forEach(_),N=C(I,"."),I.forEach(_)},m(A,I){l(A,t,I),O(t,r),O(t,i),O(t,o),O(t,u),O(u,h),O(t,w),O(t,b),O(t,v),O(t,z),O(z,P),O(t,W),O(t,H),O(H,J),O(t,N)},p(A,I){I[0]&4194304&&a!==(a=A[22].snapshot_year+"")&&Ma(i,a),I[0]&4194304&&d!==(d=A[22].area_top_category+"")&&Ma(h,d),I[0]&1024&&Ma(b,A[10]),I[0]&4194304&&$!==($=(A[22].district_top_category??"—")+"")&&Ma(P,$),I[0]&4194304&&we!==(we=(A[22].city_top_category??"—")+"")&&Ma(J,we)},d(A){A&&_(t)}}}function fs(s){let t,r;return t=new Ee({props:{queryID:"poi_oa_radar",queryResult:s[7]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&128&&(o.queryResult=a[7]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ps(s){let t,r;return t=new Ee({props:{queryID:"poi_oa_radar_district",queryResult:s[8]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&256&&(o.queryResult=a[8]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function $i(s){let t,r;return t=new ct({props:{status:"warning",$$slots:{default:[Ri]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ki(s){let t,r;return t=new ni({props:{config:s[21],data:s[7],height:"360px",downloadableData:!0,downloadableImage:!0}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&2097152&&(o.config=a[21]),i[0]&128&&(o.data=a[7]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Ri(s){let t;return{c(){t=q(`No Offering Advantage data for this area (e.g. an uninhabited planning area, or no POIs mapped
  for any domain here yet).`)},l(r){t=C(r,`No Offering Advantage data for this area (e.g. an uninhabited planning area, or no POIs mapped
  for any domain here yet).`)},m(r,a){l(r,t,a)},d(r){r&&_(t)}}}function hs(s){let t,r;return t=new ct({props:{status:"warning",$$slots:{default:[xi]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&512|i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function xi(s){let t,r,a="†",i,o,u,d=s[9].filter(Bs).map(Ts).join(", ")+"",h,w;return{c(){t=q("Domains marked "),r=T("b"),r.textContent=a,i=q(" are based on very few mapped places here (fewer than "),o=q(qr),u=q(`) —
  treat their percentage cautiously, since a single new or closed business can swing a small base
  sharply. Counts: `),h=q(d),w=q(".")},l(b){t=C(b,"Domains marked "),r=B(b,"B",{"data-svelte-h":!0}),M(r)!=="svelte-yahvc0"&&(r.textContent=a),i=C(b," are based on very few mapped places here (fewer than "),o=C(b,qr),u=C(b,`) —
  treat their percentage cautiously, since a single new or closed business can swing a small base
  sharply. Counts: `),h=C(b,d),w=C(b,".")},m(b,v){l(b,t,v),l(b,r,v),l(b,i,v),l(b,o,v),l(b,u,v),l(b,h,v),l(b,w,v)},p(b,v){v[0]&512&&d!==(d=b[9].filter(Bs).map(Ts).join(", ")+"")&&Ma(h,d)},d(b){b&&(_(t),_(r),_(i),_(o),_(u),_(h),_(w))}}}function gs(s){let t,r;return t=new Ee({props:{queryID:"dominance_area",queryResult:s[14]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&16384&&(o.queryResult=a[14]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ji(s){let t,r;return t=new ct({props:{status:"warning",$$slots:{default:[Bi]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Ei(s){let t,r;return t=new kr({props:{data:s[14].filter(Ss),rows:"4",emptySet:"warn",emptyMessage:"No within-group dominance data for this area.",$$slots:{default:[Ti]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&16384&&(o.data=a[14].filter(Ss)),i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Bi(s){let t;return{c(){t=q(`No within-group dominance data for this area (e.g. an uninhabited planning
area, or too few mapped places in every curated group here).`)},l(r){t=C(r,`No within-group dominance data for this area (e.g. an uninhabited planning
area, or too few mapped places in every curated group here).`)},m(r,a){l(r,t,a)},d(r){r&&_(t)}}}function Ti(s){let t,r,a,i,o,u,d,h,w,b,v,z;return t=new ve({props:{id:"group_label",title:"Business group"}}),a=new ve({props:{id:"hhi",title:"HHI (higher = more concentrated)",fmt:"num2"}}),o=new ve({props:{id:"top_share",title:"Top-share",fmt:"pct1"}}),d=new ve({props:{id:"top_child_label",title:"Leading type"}}),w=new ve({props:{id:"n_children",title:"Types in this group here"}}),v=new ve({props:{id:"group_stock_local",title:"Group's total POI count here",fmt:"num0"}}),{c(){j(t.$$.fragment),r=y(),j(a.$$.fragment),i=y(),j(o.$$.fragment),u=y(),j(d.$$.fragment),h=y(),j(w.$$.fragment),b=y(),j(v.$$.fragment)},l($){x(t.$$.fragment,$),r=g($),x(a.$$.fragment,$),i=g($),x(o.$$.fragment,$),u=g($),x(d.$$.fragment,$),h=g($),x(w.$$.fragment,$),b=g($),x(v.$$.fragment,$)},m($,P){R(t,$,P),l($,r,P),R(a,$,P),l($,i,P),R(o,$,P),l($,u,P),R(d,$,P),l($,h,P),R(w,$,P),l($,b,P),R(v,$,P),z=!0},p:je,i($){z||(m(t.$$.fragment,$),m(a.$$.fragment,$),m(o.$$.fragment,$),m(d.$$.fragment,$),m(w.$$.fragment,$),m(v.$$.fragment,$),z=!0)},o($){f(t.$$.fragment,$),f(a.$$.fragment,$),f(o.$$.fragment,$),f(d.$$.fragment,$),f(w.$$.fragment,$),f(v.$$.fragment,$),z=!1},d($){$&&(_(r),_(i),_(u),_(h),_(b)),k(t,$),k(a,$),k(o,$),k(d,$),k(w,$),k(v,$)}}}function ys(s){let t,r;return t=new ct({props:{status:"info",$$slots:{default:[Si]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&16384|i[4]&8388608&&(o.$$scope={dirty:i,ctx:a}),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Si(s){let t=s[14].filter(Cs).length+"",r,a,i=s[14].length+"",o,u;return{c(){r=q(t),a=q(" of "),o=q(i),u=q(` business group(s)
  here are too thinly observed to characterize their mix confidently (fewer mapped places than this
  group's own minimum-base rule) — omitted from the table above, never shown as "commercially dead."`)},l(d){r=C(d,t),a=C(d," of "),o=C(d,i),u=C(d,` business group(s)
  here are too thinly observed to characterize their mix confidently (fewer mapped places than this
  group's own minimum-base rule) — omitted from the table above, never shown as "commercially dead."`)},m(d,h){l(d,r,h),l(d,a,h),l(d,o,h),l(d,u,h)},p(d,h){h[0]&16384&&t!==(t=d[14].filter(Cs).length+"")&&Ma(r,t),h[0]&16384&&i!==(i=d[14].length+"")&&Ma(o,i)},d(d){d&&(_(r),_(a),_(o),_(u))}}}function ws(s){let t,r;return t=new Ee({props:{queryID:"demographics_current",queryResult:s[15]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&32768&&(o.queryResult=a[15]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function vs(s){let t,r;return t=new Ee({props:{queryID:"demographics_table",queryResult:s[16]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&65536&&(o.queryResult=a[16]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Ci(s){let t;return{c(){t=q("No population-register data is available for this area yet.")},l(r){t=C(r,"No population-register data is available for this area yet.")},m(r,a){l(r,t,a)},p:je,d(r){r&&_(t)}}}function qi(s){let t,r,a=s[15][0].reference_year+"",i,o,u,d=(s[15][0].residents_total!=null?Math.round(s[15][0].residents_total).toLocaleString():"—")+"",h,w;return{c(){t=q("As of the "),r=T("b"),i=q(a),o=q(` EWR register (population statistics), this area has
`),u=T("b"),h=q(d),w=q(` registered
residents. The table below is purely descriptive — dated and sourced from Berlin's official
population register (EWR) — and always shown alongside its full demographic context, never as an
isolated figure.`)},l(b){t=C(b,"As of the "),r=B(b,"B",{});var v=Qe(r);i=C(v,a),v.forEach(_),o=C(b,` EWR register (population statistics), this area has
`),u=B(b,"B",{});var z=Qe(u);h=C(z,d),z.forEach(_),w=C(b,` registered
residents. The table below is purely descriptive — dated and sourced from Berlin's official
population register (EWR) — and always shown alongside its full demographic context, never as an
isolated figure.`)},m(b,v){l(b,t,v),l(b,r,v),O(r,i),l(b,o,v),l(b,u,v),O(u,h),l(b,w,v)},p(b,v){v[0]&32768&&a!==(a=b[15][0].reference_year+"")&&Ma(i,a),v[0]&32768&&d!==(d=(b[15][0].residents_total!=null?Math.round(b[15][0].residents_total).toLocaleString():"—")+"")&&Ma(h,d)},d(b){b&&(_(t),_(r),_(o),_(u),_(w))}}}function bs(s){let t,r;return t=new ct({props:{status:"warning",$$slots:{default:[Li]},$$scope:{ctx:s}}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Li(s){let t,r,a="approximate",i;return{c(){t=q(`One or more figures below are based on a small or privacy-suppressed population cell for this
  area (per Berlin's EWR disclosure rules) — treat the values in this table as `),r=T("b"),r.textContent=a,i=q(`,
  not exact counts.`)},l(o){t=C(o,`One or more figures below are based on a small or privacy-suppressed population cell for this
  area (per Berlin's EWR disclosure rules) — treat the values in this table as `),r=B(o,"B",{"data-svelte-h":!0}),M(r)!=="svelte-1ajqvq2"&&(r.textContent=a),i=C(o,`,
  not exact counts.`)},m(o,u){l(o,t,u),l(o,r,u),l(o,i,u)},p:je,d(o){o&&(_(t),_(r),_(i))}}}function zi(s){let t,r,a,i,o,u,d,h;return t=new ve({props:{id:"indicator",title:"Indicator"}}),a=new ve({props:{id:"area_value",title:"This area"}}),o=new ve({props:{id:"district_value",title:"District average"}}),d=new ve({props:{id:"city_value",title:"Berlin average"}}),{c(){j(t.$$.fragment),r=y(),j(a.$$.fragment),i=y(),j(o.$$.fragment),u=y(),j(d.$$.fragment)},l(w){x(t.$$.fragment,w),r=g(w),x(a.$$.fragment,w),i=g(w),x(o.$$.fragment,w),u=g(w),x(d.$$.fragment,w)},m(w,b){R(t,w,b),l(w,r,b),R(a,w,b),l(w,i,b),R(o,w,b),l(w,u,b),R(d,w,b),h=!0},p:je,i(w){h||(m(t.$$.fragment,w),m(a.$$.fragment,w),m(o.$$.fragment,w),m(d.$$.fragment,w),h=!0)},o(w){f(t.$$.fragment,w),f(a.$$.fragment,w),f(o.$$.fragment,w),f(d.$$.fragment,w),h=!1},d(w){w&&(_(r),_(i),_(u)),k(t,w),k(a,w),k(o,w),k(d,w)}}}function $s(s){let t,r;return t=new Ee({props:{queryID:"amenities_current",queryResult:s[17]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&131072&&(o.queryResult=a[17]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function ks(s){let t,r;return t=new Ee({props:{queryID:"amenities_table",queryResult:s[18]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&262144&&(o.queryResult=a[18]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Ni(s){let t;return{c(){t=q("No amenity data is available for this area yet.")},l(r){t=C(r,"No amenity data is available for this area yet.")},m(r,a){l(r,t,a)},p:je,d(r){r&&_(t)}}}function Di(s){let t,r,a=s[17][0].snapshot_year+"",i,o;return{c(){t=q("Based on OpenStreetMap tagging as of "),r=T("b"),i=q(a),o=q(`, this area has the
everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},l(u){t=C(u,"Based on OpenStreetMap tagging as of "),r=B(u,"B",{});var d=Qe(r);i=C(d,a),d.forEach(_),o=C(u,`, this area has the
everyday-infrastructure counts below, shown alongside its district (Bezirk) total for context.`)},m(u,d){l(u,t,d),l(u,r,d),O(r,i),l(u,o,d)},p(u,d){d[0]&131072&&a!==(a=u[17][0].snapshot_year+"")&&Ma(i,a)},d(u){u&&(_(t),_(r),_(o))}}}function Mi(s){let t,r,a,i,o,u;return t=new ve({props:{id:"indicator",title:"Infrastructure"}}),a=new ve({props:{id:"area_value",title:"This area"}}),o=new ve({props:{id:"district_value",title:"District total"}}),{c(){j(t.$$.fragment),r=y(),j(a.$$.fragment),i=y(),j(o.$$.fragment)},l(d){x(t.$$.fragment,d),r=g(d),x(a.$$.fragment,d),i=g(d),x(o.$$.fragment,d)},m(d,h){R(t,d,h),l(d,r,h),R(a,d,h),l(d,i,h),R(o,d,h),u=!0},p:je,i(d){u||(m(t.$$.fragment,d),m(a.$$.fragment,d),m(o.$$.fragment,d),u=!0)},o(d){f(t.$$.fragment,d),f(a.$$.fragment,d),f(o.$$.fragment,d),u=!1},d(d){d&&(_(r),_(i)),k(t,d),k(a,d),k(o,d)}}}function Hi(s){let t,r,a="0",i,o,u="open-data",d;return{c(){t=q("These figures come from OpenStreetMap tagging, not an official registry. A "),r=T("b"),r.textContent=a,i=q(` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),o=T("a"),o.textContent=u,d=q(` page for
  more on this project's data-completeness caveats generally.`),this.h()},l(h){t=C(h,"These figures come from OpenStreetMap tagging, not an official registry. A "),r=B(h,"B",{"data-svelte-h":!0}),M(r)!=="svelte-12bhsds"&&(r.textContent=a),i=C(h,` may mean
  "none here" or "not yet mapped" — better-mapped areas (typically denser, more central) will show
  more complete counts than less-mapped ones. See the `),o=B(h,"A",{href:!0,"data-svelte-h":!0}),M(o)!=="svelte-1jijq3i"&&(o.textContent=u),d=C(h,` page for
  more on this project's data-completeness caveats generally.`),this.h()},h(){E(o,"href","/gentriduck/open-data")},m(h,w){l(h,t,w),l(h,r,w),l(h,i,w),l(h,o,w),l(h,d,w)},p:je,d(h){h&&(_(t),_(r),_(i),_(o),_(d))}}}function Fi(s){let t,r,a="methodology page",i;return{c(){t=q(`These are official reference values (Bodenrichtwert land value and Mietspiegel-derived estimated
  rent), not observed transaction prices — see the
  `),r=T("a"),r.textContent=a,i=q(" for what they measure and their caveats."),this.h()},l(o){t=C(o,`These are official reference values (Bodenrichtwert land value and Mietspiegel-derived estimated
  rent), not observed transaction prices — see the
  `),r=B(o,"A",{href:!0,"data-svelte-h":!0}),M(r)!=="svelte-1l2pw3"&&(r.textContent=a),i=C(o," for what they measure and their caveats."),this.h()},h(){E(r,"href","/gentriduck/methodology")},m(o,u){l(o,t,u),l(o,r,u),l(o,i,u)},p:je,d(o){o&&(_(t),_(r),_(i))}}}function Rs(s){let t,r;return t=new Ee({props:{queryID:"price_rent",queryResult:s[19]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&524288&&(o.queryResult=a[19]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Ai(s){let t,r,a,i,o,u,d,h,w,b;return t=new ve({props:{id:"snapshot_year",title:"Year"}}),a=new ve({props:{id:"brw_weighted_avg_eur_m2",title:"Land value, EUR/m² (Bodenrichtwert)"}}),o=new ve({props:{id:"est_rent_mid",title:"Estimated rent, typical (EUR/m²)"}}),d=new ve({props:{id:"est_rent_low",title:"Estimated rent, low (EUR/m²)"}}),w=new ve({props:{id:"est_rent_high",title:"Estimated rent, high (EUR/m²)"}}),{c(){j(t.$$.fragment),r=y(),j(a.$$.fragment),i=y(),j(o.$$.fragment),u=y(),j(d.$$.fragment),h=y(),j(w.$$.fragment)},l(v){x(t.$$.fragment,v),r=g(v),x(a.$$.fragment,v),i=g(v),x(o.$$.fragment,v),u=g(v),x(d.$$.fragment,v),h=g(v),x(w.$$.fragment,v)},m(v,z){R(t,v,z),l(v,r,z),R(a,v,z),l(v,i,z),R(o,v,z),l(v,u,z),R(d,v,z),l(v,h,z),R(w,v,z),b=!0},p:je,i(v){b||(m(t.$$.fragment,v),m(a.$$.fragment,v),m(o.$$.fragment,v),m(d.$$.fragment,v),m(w.$$.fragment,v),b=!0)},o(v){f(t.$$.fragment,v),f(a.$$.fragment,v),f(o.$$.fragment,v),f(d.$$.fragment,v),f(w.$$.fragment,v),b=!1},d(v){v&&(_(r),_(i),_(u),_(h)),k(t,v),k(a,v),k(o,v),k(d,v),k(w,v)}}}function xs(s){let t,r;return t=new Ee({props:{queryID:"minimap_areas",queryResult:s[20]}}),{c(){j(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,i){R(t,a,i),r=!0},p(a,i){const o={};i[0]&1048576&&(o.queryResult=a[20]),t.$set(o)},i(a){r||(m(t.$$.fragment,a),r=!0)},o(a){f(t.$$.fragment,a),r=!1},d(a){k(t,a)}}}function Ii(s){var Ur;let t,r,a,i,o,u,d,h,w,b,v,z,$,P,W,H,we,J,N="district browse",A,I,vt="all districts",Ha,Me,Be,mt=(s[0][0]?s[0][0].area_name:"This area")+"",bt,Zt,ut,Ya,We,p='<a href="#social-status--trajectory">Social status &amp; trajectory</a>',Qt,Fa,Wt,$t,U,c,Te,Xa=`District and city lines are the simple average across all Planungsräume in the same Bezirk /
across Berlin at each edition — context, not a target.`,et,be,at,Se,Z,Ke,Ve,Aa,da,kt,Ce,ca,sa,Ia,Oa,Rt,He,ma,Ge,Yt=`A <em class="markdown">Status class rose</em> trajectory does not by itself mean the change was good for existing
residents; rising status can reflect displacement as easily as incumbent social mobility. More
on the <a href="/gentriduck/methodology#status-trajectory-not-a-stage" class="markdown">methodology page</a>.`,xt,ia,tt='<a href="#commercial-mix--offering-advantage">Commercial mix &amp; Offering Advantage</a>',ua,Fe,ft='<a href="#how-its-commercial-mix-has-developed">How its commercial mix has developed</a>',jt,fa,rt=`Shops, cafés and other businesses tend to <em class="markdown">follow</em> — not lead — social change (see
<a href="/gentriduck/methodology" class="markdown">methodology</a> for the theory). This shows how the mix of mapped places here has
evolved.`,pa,ha,na,ga,Et,Je,$e,Bt='<a href="#offering-advantage-profile">Offering Advantage profile</a>',Pa,ya,Xt=`<strong class="markdown">Offering Advantage (OA)</strong> compares each POI domain&#39;s share of this area&#39;s mapped places (shops,
cafés, and other points of interest) to that domain&#39;s share across Berlin as a whole — a
compositional read on the local place <em class="markdown">mix</em>, not a count, and not a value judgment: being
over-represented in a domain doesn&#39;t mean an area is &quot;better&quot; or &quot;worse,&quot; only that its commercial
mix is more specialised in that direction than the city as a whole. The chart below shows each
domain as a <strong class="markdown">percentage above or below Berlin&#39;s citywide average share</strong> for that domain — e.g.
&quot;+30%&quot; means this domain makes up about 30% more of the local mix here than it does citywide on
average; a <strong class="markdown">negative</strong> percentage means the opposite, under-representation, shown the same way.
OA is one input among several into the governed index (see <a href="/gentriduck/methodology" class="markdown">methodology</a>), never a
standalone gentrification score on its own — and vacancy (if shown) marks the <em class="markdown">opposite</em> pole from
the others, a pre-reinvestment signal. A higher Offering Advantage value is not, on its own, a sign
of more gentrification. See the
<a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a> to explore this across all of Berlin.`,wa,Ze,va,ge,qe,st,Ua=s[9].some(Es),Ye,Ae,ba='<a href="#within-group-dominance">Within-group dominance</a>',Tt,$a,it=`<strong class="markdown">Within-group dominance</strong> asks a different question from Offering Advantage: within a curated
group of businesses, is one type dominating, or is the mix diverse? (&quot;Are fast-food places crowding
out sit-down restaurants within gastronomy?&quot;) The figures below are <strong class="markdown">sign-blind</strong> — a high
concentration reading says only that this area&#39;s mix is concentrated in the named leading type,
never whether that is an up-market or down-market shift; read it alongside the status/trajectory
section above, never in isolation. See the <a href="/gentriduck/methodology-oa-modes" class="markdown">Offering Advantage decoder</a> §5
for the full methodology, ethics note, and why cuisine-typed dominance never appears on any public
page (this table included).`,ka,Ra,Qa,Le,ze,Xe,Wa=s[14].some(js),xa,oa,er='<a href="#people--structure">People &amp; structure</a>',St,ea,aa,_a,Ct,nt,ja,Ea,Ie,qt=`† <b>Migration-background share</b> uses a Mikrozensus definition that changed around 2017 —
figures from before 2017 are present in the underlying data but are <b>not directly comparable</b>
to 2017-and-later figures. This page shows only the current-vintage snapshot above; do not compare
this row across years without checking the vintage.`,Lt,Ka,ar=`Both the foreign-national and migration-background shares above are shown only as plain rows in
this table, alongside the area's full age and residence-duration profile — this page never ranks
or sorts areas by either figure, and makes no claim about whether a change in either is good or bad
for the neighbourhood.`,Ba,ke,zt='<a href="#amenities--everyday-infrastructure">Amenities &amp; everyday infrastructure</a>',Nt,ot,_t,Oe,Ta,ta,Dt,Sa,Mt,Pe,lt=`This block is a plain inventory, not a recommendation — it never ranks or scores this area against
others, and makes no claim about whether it is a good or bad place to live.`,dt,la,tr='<a href="#land-value--estimated-rent">Land value &amp; estimated rent</a>',Ht,Ne,Ca,qa,La,Ft,za,pt,Va,ur='<a href="#where-this-area-sits">Where this area sits</a>',rr,S,ra,L,Q,Kt=`This is Berlin's finest published small-area grain (Planungsraum) — there is no further level to
drill into. See the Bezirksregion link above ("Up:") to zoom back out.`,ht,Ue,At='<a href="#honest-caveats">Honest caveats</a>',Vt,Na,fr=`<li class="markdown"><strong class="markdown">A falling status line means the area became <em class="markdown">less</em> deprived</strong> (its status rose) — which is
also the signature of gentrification, not automatically good news for existing residents.</li> <li class="markdown"><strong class="markdown">The portrait&#39;s stage, comparison, and pace sentences are display-layer wording over already-
published mart figures</strong> — no new indicator, weight, or normalization is introduced by this page.</li> <li class="markdown"><strong class="markdown">Offering Advantage is descriptive, not causal, and multi-signed</strong> — over- or under-representation
in a domain is a mix/specialization signal, never a standalone claim about gentrification, and
domains do not all point the same direction (vacancy is the opposite pole from amenity domains).</li> <li class="markdown"><strong class="markdown">Very small POI bases produce noisy percentages</strong> — domains flagged † above are based on fewer
than 5 mapped places in this area and should be read cautiously.</li> <li class="markdown"><strong class="markdown">Land value and estimated rent are official reference values, not observed transaction prices.</strong></li> <li class="markdown">Figures are on Berlin&#39;s <strong class="markdown">current (2021+) boundaries</strong> and the live social-monitoring editions
(2021–2025) only — this page does not show the pre-2021 <code class="markdown">standard</code> variant.</li> <li class="markdown">See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources §6</a> for the full list of project-wide limitations
(ecological fallacy, no displacement measurement, OSM completeness bias, and more).</li>`,pr,gt,Lr='<a href="#further-reading">Further reading</a>',hr,It,zr=`See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources</a> for what the index means, the
<a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a> for this area&#39;s commercial-mix signal citywide
(including a &quot;citywide context&quot; section for these same signals across all of Berlin),
<a href="/gentriduck/berlin/area-detail" class="markdown">browse by district</a> for other neighbourhoods, or the
<a href="/gentriduck/berlin/time-series" class="markdown">time-series view</a> for how the whole city has moved.`,gr,or,yr,Gt,_r,yt=typeof D<"u"&&(D.title||((Ur=D.og)==null?void 0:Ur.title))&&D.hide_title!==!0&&_i();function Ls(e,n){var K;return typeof D<"u"&&(D.title||(K=D.og)!=null&&K.title)?di:li}let lr=Ls()(s),wt=typeof D=="object"&&ci(),Y=s[0]&&ss(s),X=s[1]&&is(s),ee=s[2]&&ns(s);w=new Qs({props:{crumbs:s[26]}}),v=new Ws({props:{title:s[25]}}),$=new Gs({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence · most granular",title:s[0][0]?s[0][0].area_name:"Neighbourhood",lede:"Status trajectory, commercial-mix development, Offering Advantage, and land value/rent for one Berlin Planungsraum."}});function Nr(e,n){var K;return(K=e[0][0])!=null&&K.bzr_code?pi:fi}let wr=Nr(s),Ga=wr(s),sr=Xr(s[24]),Re=[];for(let e=0;e<sr.length;e+=1)Re[e]=os(rs(s,sr,e));Fa=new ct({props:{status:"info",$$slots:{default:[hi]},$$scope:{ctx:s}}});let ae=s[13]&&_s(s);U=new ts({props:{data:s[13],x:"snapshot_year",y:["This area","District average","Berlin average"],title:"Social status over time, "+(s[0][0]?s[0][0].area_name:"this area")+" (1 = least deprived … 4 = most deprived)",yAxisTitle:"Status class",yMin:"1",yMax:"4",emptySet:"warn",emptyMessage:"No time series for this area."}});let te=s[3]&&ls(s),re=s[4]&&ds(s);const Dr=[wi,yi,gi],Ot=[];function Mr(e,n){return e[11]?0:e[12]?1:2}Se=Mr(s),Z=Ot[Se]=Dr[Se](s),Ve=new mr({props:{data:s[3],value:"trajectory_label",title:"Status trajectory, 2021–2025",emptySet:"warn"}}),da=new mr({props:{data:s[3],value:"dominant_stage_label",title:"Most common stage",emptySet:"warn"}}),Ce=new mr({props:{data:s[3],value:"trajectory_confidence",title:"Trajectory confidence",emptySet:"warn"}}),sa=new Js({}),Oa=new Zs({}),He=new Ys({});let se=s[5]&&cs(s),ie=s[6]&&ms(s);ga=new ii({props:{data:s[5],x:"snapshot_year",y:"poi_count",series:"poi_category_h",seriesOrder:s[23],title:"Mapped places by category, "+(s[0][0]?s[0][0].area_name:"this area")+" (largest segment first)",yAxisTitle:"Number of mapped places",emptySet:"warn"}});let De=s[22]&&s[22].area_top_category&&us(s),ne=s[7]&&fs(s),oe=s[8]&&ps(s);const Hr=[ki,$i],Pt=[];function Fr(e,n){return e[9].length>0?0:1}ge=Fr(s),qe=Pt[ge]=Hr[ge](s);let _e=Ua&&hs(s),le=s[14]&&gs(s);const Ar=[Ei,ji],Ut=[];function Ir(e,n){return n[0]&16384&&(Qa=null),Qa==null&&(Qa=e[14].filter(Pi).length>0),Qa?0:1}Le=Ir(s,[-1,-1,-1,-1,-1]),ze=Ut[Le]=Ar[Le](s);let de=Wa&&ys(s),ce=s[15]&&ws(s),me=s[16]&&vs(s);function Or(e,n){return e[15][0]?qi:Ci}let vr=Or(s),Ja=vr(s),ye=s[15][0]&&s[15][0].any_indicator_suppressed&&bs(s);ja=new kr({props:{data:s[16],rows:"12",emptySet:"warn",emptyMessage:"No population-register data for this area.",$$slots:{default:[zi]},$$scope:{ctx:s}}});let ue=s[17]&&$s(s),fe=s[18]&&ks(s);function Pr(e,n){var K;return(K=e[17][0])!=null&&K.snapshot_year?Di:Ni}let br=Pr(s),Za=br(s);ta=new kr({props:{data:s[18],rows:"8",emptySet:"warn",emptyMessage:"No amenity data for this area.",$$slots:{default:[Mi]},$$scope:{ctx:s}}}),Sa=new ct({props:{status:"info",$$slots:{default:[Hi]},$$scope:{ctx:s}}}),Ne=new ct({props:{status:"info",$$slots:{default:[Fi]},$$scope:{ctx:s}}});let pe=s[19]&&Rs(s);La=new ts({props:{data:s[19],x:"snapshot_year",y:["est_rent_low","est_rent_mid","est_rent_high","District average (typical)","Berlin average (typical)"],title:"Estimated rent range (EUR/m²), "+(s[0][0]?s[0][0].area_name:"this area"),yAxisTitle:"EUR/m²",emptySet:"warn",emptyMessage:"No price/rent estimate for this area."}}),za=new kr({props:{data:s[19],rows:"10",emptySet:"warn",emptyMessage:"No price/rent estimate for this area.",$$slots:{default:[Ai]},$$scope:{ctx:s}}});let he=s[20]&&xs(s);return ra=new Ks({props:{data:s[20],geoJsonUrl:`${qs}/geo/bzr_plr_drilldown.geojson`,title:s[0][0]?s[0][0].area_name:"This area"}}),Gt=new Vs({}),{c(){yt&&yt.c(),t=y(),lr.c(),r=T("meta"),a=T("meta"),wt&&wt.c(),i=Rr(),o=y(),Y&&Y.c(),u=y(),X&&X.c(),d=y(),ee&&ee.c(),h=y(),j(w.$$.fragment),b=y(),j(v.$$.fragment),z=y(),j($.$$.fragment),P=y(),W=T("p"),H=q("Up: "),Ga.c(),we=q(" · "),J=T("a"),J.textContent=N,A=q(" · "),I=T("a"),I.textContent=vt,Ha=y(),Me=T("h2"),Be=T("a"),bt=q(mt),Zt=q(" at a glance"),ut=y();for(let e=0;e<Re.length;e+=1)Re[e].c();Ya=y(),We=T("h2"),We.innerHTML=p,Qt=y(),j(Fa.$$.fragment),Wt=y(),ae&&ae.c(),$t=y(),j(U.$$.fragment),c=y(),Te=T("p"),Te.textContent=Xa,et=y(),te&&te.c(),be=y(),re&&re.c(),at=y(),Z.c(),Ke=y(),j(Ve.$$.fragment),Aa=y(),j(da.$$.fragment),kt=y(),j(Ce.$$.fragment),ca=y(),j(sa.$$.fragment),Ia=y(),j(Oa.$$.fragment),Rt=y(),j(He.$$.fragment),ma=y(),Ge=T("p"),Ge.innerHTML=Yt,xt=y(),ia=T("h2"),ia.innerHTML=tt,ua=y(),Fe=T("h3"),Fe.innerHTML=ft,jt=y(),fa=T("p"),fa.innerHTML=rt,pa=y(),se&&se.c(),ha=y(),ie&&ie.c(),na=y(),j(ga.$$.fragment),Et=y(),De&&De.c(),Je=y(),$e=T("h3"),$e.innerHTML=Bt,Pa=y(),ya=T("p"),ya.innerHTML=Xt,wa=y(),ne&&ne.c(),Ze=y(),oe&&oe.c(),va=y(),qe.c(),st=y(),_e&&_e.c(),Ye=y(),Ae=T("h2"),Ae.innerHTML=ba,Tt=y(),$a=T("p"),$a.innerHTML=it,ka=y(),le&&le.c(),Ra=y(),ze.c(),Xe=y(),de&&de.c(),xa=y(),oa=T("h2"),oa.innerHTML=er,St=y(),ce&&ce.c(),ea=y(),me&&me.c(),aa=y(),_a=T("p"),Ja.c(),Ct=y(),ye&&ye.c(),nt=y(),j(ja.$$.fragment),Ea=y(),Ie=T("p"),Ie.innerHTML=qt,Lt=y(),Ka=T("p"),Ka.textContent=ar,Ba=y(),ke=T("h2"),ke.innerHTML=zt,Nt=y(),ue&&ue.c(),ot=y(),fe&&fe.c(),_t=y(),Oe=T("p"),Za.c(),Ta=y(),j(ta.$$.fragment),Dt=y(),j(Sa.$$.fragment),Mt=y(),Pe=T("p"),Pe.textContent=lt,dt=y(),la=T("h2"),la.innerHTML=tr,Ht=y(),j(Ne.$$.fragment),Ca=y(),pe&&pe.c(),qa=y(),j(La.$$.fragment),Ft=y(),j(za.$$.fragment),pt=y(),Va=T("h2"),Va.innerHTML=ur,rr=y(),he&&he.c(),S=y(),j(ra.$$.fragment),L=y(),Q=T("p"),Q.textContent=Kt,ht=y(),Ue=T("h2"),Ue.innerHTML=At,Vt=y(),Na=T("ul"),Na.innerHTML=fr,pr=y(),gt=T("h2"),gt.innerHTML=Lr,hr=y(),It=T("p"),It.innerHTML=zr,gr=y(),or=T("hr"),yr=y(),j(Gt.$$.fragment),this.h()},l(e){yt&&yt.l(e),t=g(e);const n=Ds("svelte-2igo1p",document.head);lr.l(n),r=B(n,"META",{name:!0,content:!0}),a=B(n,"META",{name:!0,content:!0}),wt&&wt.l(n),i=Rr(),n.forEach(_),o=g(e),Y&&Y.l(e),u=g(e),X&&X.l(e),d=g(e),ee&&ee.l(e),h=g(e),x(w.$$.fragment,e),b=g(e),x(v.$$.fragment,e),z=g(e),x($.$$.fragment,e),P=g(e),W=B(e,"P",{});var K=Qe(W);H=C(K,"Up: "),Ga.l(K),we=C(K," · "),J=B(K,"A",{href:!0,"data-svelte-h":!0}),M(J)!=="svelte-1i43n98"&&(J.textContent=N),A=C(K," · "),I=B(K,"A",{href:!0,"data-svelte-h":!0}),M(I)!=="svelte-6j2qr0"&&(I.textContent=vt),K.forEach(_),Ha=g(e),Me=B(e,"H2",{class:!0,id:!0});var dr=Qe(Me);Be=B(dr,"A",{href:!0});var ir=Qe(Be);bt=C(ir,mt),Zt=C(ir," at a glance"),ir.forEach(_),dr.forEach(_),ut=g(e);for(let Jt=0;Jt<Re.length;Jt+=1)Re[Jt].l(e);Ya=g(e),We=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(We)!=="svelte-14f17uo"&&(We.innerHTML=p),Qt=g(e),x(Fa.$$.fragment,e),Wt=g(e),ae&&ae.l(e),$t=g(e),x(U.$$.fragment,e),c=g(e),Te=B(e,"P",{class:!0,"data-svelte-h":!0}),M(Te)!=="svelte-11i1u0l"&&(Te.textContent=Xa),et=g(e),te&&te.l(e),be=g(e),re&&re.l(e),at=g(e),Z.l(e),Ke=g(e),x(Ve.$$.fragment,e),Aa=g(e),x(da.$$.fragment,e),kt=g(e),x(Ce.$$.fragment,e),ca=g(e),x(sa.$$.fragment,e),Ia=g(e),x(Oa.$$.fragment,e),Rt=g(e),x(He.$$.fragment,e),ma=g(e),Ge=B(e,"P",{class:!0,"data-svelte-h":!0}),M(Ge)!=="svelte-1om3efr"&&(Ge.innerHTML=Yt),xt=g(e),ia=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(ia)!=="svelte-1i9w9pn"&&(ia.innerHTML=tt),ua=g(e),Fe=B(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),M(Fe)!=="svelte-yatnem"&&(Fe.innerHTML=ft),jt=g(e),fa=B(e,"P",{class:!0,"data-svelte-h":!0}),M(fa)!=="svelte-1s6me3w"&&(fa.innerHTML=rt),pa=g(e),se&&se.l(e),ha=g(e),ie&&ie.l(e),na=g(e),x(ga.$$.fragment,e),Et=g(e),De&&De.l(e),Je=g(e),$e=B(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),M($e)!=="svelte-1uvjo0a"&&($e.innerHTML=Bt),Pa=g(e),ya=B(e,"P",{class:!0,"data-svelte-h":!0}),M(ya)!=="svelte-1j0xj8j"&&(ya.innerHTML=Xt),wa=g(e),ne&&ne.l(e),Ze=g(e),oe&&oe.l(e),va=g(e),qe.l(e),st=g(e),_e&&_e.l(e),Ye=g(e),Ae=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(Ae)!=="svelte-4kb45v"&&(Ae.innerHTML=ba),Tt=g(e),$a=B(e,"P",{class:!0,"data-svelte-h":!0}),M($a)!=="svelte-fdg2k9"&&($a.innerHTML=it),ka=g(e),le&&le.l(e),Ra=g(e),ze.l(e),Xe=g(e),de&&de.l(e),xa=g(e),oa=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(oa)!=="svelte-1mdzqzc"&&(oa.innerHTML=er),St=g(e),ce&&ce.l(e),ea=g(e),me&&me.l(e),aa=g(e),_a=B(e,"P",{});var cr=Qe(_a);Ja.l(cr),cr.forEach(_),Ct=g(e),ye&&ye.l(e),nt=g(e),x(ja.$$.fragment,e),Ea=g(e),Ie=B(e,"P",{"data-svelte-h":!0}),M(Ie)!=="svelte-1bydfby"&&(Ie.innerHTML=qt),Lt=g(e),Ka=B(e,"P",{"data-svelte-h":!0}),M(Ka)!=="svelte-1yv6nzw"&&(Ka.textContent=ar),Ba=g(e),ke=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(ke)!=="svelte-12k6lqd"&&(ke.innerHTML=zt),Nt=g(e),ue&&ue.l(e),ot=g(e),fe&&fe.l(e),_t=g(e),Oe=B(e,"P",{});var nr=Qe(Oe);Za.l(nr),nr.forEach(_),Ta=g(e),x(ta.$$.fragment,e),Dt=g(e),x(Sa.$$.fragment,e),Mt=g(e),Pe=B(e,"P",{"data-svelte-h":!0}),M(Pe)!=="svelte-ja6pm6"&&(Pe.textContent=lt),dt=g(e),la=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(la)!=="svelte-13a10dj"&&(la.innerHTML=tr),Ht=g(e),x(Ne.$$.fragment,e),Ca=g(e),pe&&pe.l(e),qa=g(e),x(La.$$.fragment,e),Ft=g(e),x(za.$$.fragment,e),pt=g(e),Va=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(Va)!=="svelte-60cjj9"&&(Va.innerHTML=ur),rr=g(e),he&&he.l(e),S=g(e),x(ra.$$.fragment,e),L=g(e),Q=B(e,"P",{class:!0,"data-svelte-h":!0}),M(Q)!=="svelte-kz3w0c"&&(Q.textContent=Kt),ht=g(e),Ue=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(Ue)!=="svelte-ad0syq"&&(Ue.innerHTML=At),Vt=g(e),Na=B(e,"UL",{class:!0,"data-svelte-h":!0}),M(Na)!=="svelte-hyrhc3"&&(Na.innerHTML=fr),pr=g(e),gt=B(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),M(gt)!=="svelte-oimjns"&&(gt.innerHTML=Lr),hr=g(e),It=B(e,"P",{class:!0,"data-svelte-h":!0}),M(It)!=="svelte-k1wi1g"&&(It.innerHTML=zr),gr=g(e),or=B(e,"HR",{class:!0}),yr=g(e),x(Gt.$$.fragment,e),this.h()},h(){E(r,"name","twitter:card"),E(r,"content","summary_large_image"),E(a,"name","twitter:site"),E(a,"content","@evidence_dev"),E(J,"href","/gentriduck/berlin/area-detail"),E(I,"href","/gentriduck/berlin/area/bezirk"),E(Be,"href","#area_info0--area_info0area_name--this-area-at-a-glance"),E(Me,"class","markdown"),E(Me,"id","area_info0--area_info0area_name--this-area-at-a-glance"),E(We,"class","markdown"),E(We,"id","social-status--trajectory"),E(Te,"class","markdown"),E(Ge,"class","markdown"),E(ia,"class","markdown"),E(ia,"id","commercial-mix--offering-advantage"),E(Fe,"class","markdown"),E(Fe,"id","how-its-commercial-mix-has-developed"),E(fa,"class","markdown"),E($e,"class","markdown"),E($e,"id","offering-advantage-profile"),E(ya,"class","markdown"),E(Ae,"class","markdown"),E(Ae,"id","within-group-dominance"),E($a,"class","markdown"),E(oa,"class","markdown"),E(oa,"id","people--structure"),E(ke,"class","markdown"),E(ke,"id","amenities--everyday-infrastructure"),E(la,"class","markdown"),E(la,"id","land-value--estimated-rent"),E(Va,"class","markdown"),E(Va,"id","where-this-area-sits"),E(Q,"class","markdown"),E(Ue,"class","markdown"),E(Ue,"id","honest-caveats"),E(Na,"class","markdown"),E(gt,"class","markdown"),E(gt,"id","further-reading"),E(It,"class","markdown"),E(or,"class","markdown")},m(e,n){yt&&yt.m(e,n),l(e,t,n),lr.m(document.head,null),O(document.head,r),O(document.head,a),wt&&wt.m(document.head,null),O(document.head,i),l(e,o,n),Y&&Y.m(e,n),l(e,u,n),X&&X.m(e,n),l(e,d,n),ee&&ee.m(e,n),l(e,h,n),R(w,e,n),l(e,b,n),R(v,e,n),l(e,z,n),R($,e,n),l(e,P,n),l(e,W,n),O(W,H),Ga.m(W,null),O(W,we),O(W,J),O(W,A),O(W,I),l(e,Ha,n),l(e,Me,n),O(Me,Be),O(Be,bt),O(Be,Zt),l(e,ut,n);for(let K=0;K<Re.length;K+=1)Re[K]&&Re[K].m(e,n);l(e,Ya,n),l(e,We,n),l(e,Qt,n),R(Fa,e,n),l(e,Wt,n),ae&&ae.m(e,n),l(e,$t,n),R(U,e,n),l(e,c,n),l(e,Te,n),l(e,et,n),te&&te.m(e,n),l(e,be,n),re&&re.m(e,n),l(e,at,n),Ot[Se].m(e,n),l(e,Ke,n),R(Ve,e,n),l(e,Aa,n),R(da,e,n),l(e,kt,n),R(Ce,e,n),l(e,ca,n),R(sa,e,n),l(e,Ia,n),R(Oa,e,n),l(e,Rt,n),R(He,e,n),l(e,ma,n),l(e,Ge,n),l(e,xt,n),l(e,ia,n),l(e,ua,n),l(e,Fe,n),l(e,jt,n),l(e,fa,n),l(e,pa,n),se&&se.m(e,n),l(e,ha,n),ie&&ie.m(e,n),l(e,na,n),R(ga,e,n),l(e,Et,n),De&&De.m(e,n),l(e,Je,n),l(e,$e,n),l(e,Pa,n),l(e,ya,n),l(e,wa,n),ne&&ne.m(e,n),l(e,Ze,n),oe&&oe.m(e,n),l(e,va,n),Pt[ge].m(e,n),l(e,st,n),_e&&_e.m(e,n),l(e,Ye,n),l(e,Ae,n),l(e,Tt,n),l(e,$a,n),l(e,ka,n),le&&le.m(e,n),l(e,Ra,n),Ut[Le].m(e,n),l(e,Xe,n),de&&de.m(e,n),l(e,xa,n),l(e,oa,n),l(e,St,n),ce&&ce.m(e,n),l(e,ea,n),me&&me.m(e,n),l(e,aa,n),l(e,_a,n),Ja.m(_a,null),l(e,Ct,n),ye&&ye.m(e,n),l(e,nt,n),R(ja,e,n),l(e,Ea,n),l(e,Ie,n),l(e,Lt,n),l(e,Ka,n),l(e,Ba,n),l(e,ke,n),l(e,Nt,n),ue&&ue.m(e,n),l(e,ot,n),fe&&fe.m(e,n),l(e,_t,n),l(e,Oe,n),Za.m(Oe,null),l(e,Ta,n),R(ta,e,n),l(e,Dt,n),R(Sa,e,n),l(e,Mt,n),l(e,Pe,n),l(e,dt,n),l(e,la,n),l(e,Ht,n),R(Ne,e,n),l(e,Ca,n),pe&&pe.m(e,n),l(e,qa,n),R(La,e,n),l(e,Ft,n),R(za,e,n),l(e,pt,n),l(e,Va,n),l(e,rr,n),he&&he.m(e,n),l(e,S,n),R(ra,e,n),l(e,L,n),l(e,Q,n),l(e,ht,n),l(e,Ue,n),l(e,Vt,n),l(e,Na,n),l(e,pr,n),l(e,gt,n),l(e,hr,n),l(e,It,n),l(e,gr,n),l(e,or,n),l(e,yr,n),R(Gt,e,n),_r=!0},p(e,n){var Jr;typeof D<"u"&&(D.title||(Jr=D.og)!=null&&Jr.title)&&D.hide_title!==!0&&yt.p(e,n),lr.p(e,n),typeof D=="object"&&wt.p(e,n),e[0]?Y?(Y.p(e,n),n[0]&1&&m(Y,1)):(Y=ss(e),Y.c(),m(Y,1),Y.m(u.parentNode,u)):Y&&(G(),f(Y,1,1,()=>{Y=null}),V()),e[1]?X?(X.p(e,n),n[0]&2&&m(X,1)):(X=is(e),X.c(),m(X,1),X.m(d.parentNode,d)):X&&(G(),f(X,1,1,()=>{X=null}),V()),e[2]?ee?(ee.p(e,n),n[0]&4&&m(ee,1)):(ee=ns(e),ee.c(),m(ee,1),ee.m(h.parentNode,h)):ee&&(G(),f(ee,1,1,()=>{ee=null}),V());const K={};n[0]&67108864&&(K.crumbs=e[26]),w.$set(K);const dr={};n[0]&33554432&&(dr.title=e[25]),v.$set(dr);const ir={};if(n[0]&1&&(ir.title=e[0][0]?e[0][0].area_name:"Neighbourhood"),$.$set(ir),wr===(wr=Nr(e))&&Ga?Ga.p(e,n):(Ga.d(1),Ga=wr(e),Ga&&(Ga.c(),Ga.m(W,we))),(!_r||n[0]&1)&&mt!==(mt=(e[0][0]?e[0][0].area_name:"This area")+"")&&Ma(bt,mt),n[0]&16777216){sr=Xr(e[24]);let Da;for(Da=0;Da<sr.length;Da+=1){const Zr=rs(e,sr,Da);Re[Da]?Re[Da].p(Zr,n):(Re[Da]=os(Zr),Re[Da].c(),Re[Da].m(Ya.parentNode,Ya))}for(;Da<Re.length;Da+=1)Re[Da].d(1);Re.length=sr.length}const cr={};n[4]&8388608&&(cr.$$scope={dirty:n,ctx:e}),Fa.$set(cr),e[13]?ae?(ae.p(e,n),n[0]&8192&&m(ae,1)):(ae=_s(e),ae.c(),m(ae,1),ae.m($t.parentNode,$t)):ae&&(G(),f(ae,1,1,()=>{ae=null}),V());const nr={};n[0]&8192&&(nr.data=e[13]),n[0]&1&&(nr.title="Social status over time, "+(e[0][0]?e[0][0].area_name:"this area")+" (1 = least deprived … 4 = most deprived)"),U.$set(nr),e[3]?te?(te.p(e,n),n[0]&8&&m(te,1)):(te=ls(e),te.c(),m(te,1),te.m(be.parentNode,be)):te&&(G(),f(te,1,1,()=>{te=null}),V()),e[4]?re?(re.p(e,n),n[0]&16&&m(re,1)):(re=ds(e),re.c(),m(re,1),re.m(at.parentNode,at)):re&&(G(),f(re,1,1,()=>{re=null}),V());let Jt=Se;Se=Mr(e),Se===Jt?Ot[Se].p(e,n):(G(),f(Ot[Jt],1,1,()=>{Ot[Jt]=null}),V(),Z=Ot[Se],Z?Z.p(e,n):(Z=Ot[Se]=Dr[Se](e),Z.c()),m(Z,1),Z.m(Ke.parentNode,Ke));const Qr={};n[0]&8&&(Qr.data=e[3]),Ve.$set(Qr);const Wr={};n[0]&8&&(Wr.data=e[3]),da.$set(Wr);const Kr={};n[0]&8&&(Kr.data=e[3]),Ce.$set(Kr),e[5]?se?(se.p(e,n),n[0]&32&&m(se,1)):(se=cs(e),se.c(),m(se,1),se.m(ha.parentNode,ha)):se&&(G(),f(se,1,1,()=>{se=null}),V()),e[6]?ie?(ie.p(e,n),n[0]&64&&m(ie,1)):(ie=ms(e),ie.c(),m(ie,1),ie.m(na.parentNode,na)):ie&&(G(),f(ie,1,1,()=>{ie=null}),V());const $r={};n[0]&32&&($r.data=e[5]),n[0]&8388608&&($r.seriesOrder=e[23]),n[0]&1&&($r.title="Mapped places by category, "+(e[0][0]?e[0][0].area_name:"this area")+" (largest segment first)"),ga.$set($r),e[22]&&e[22].area_top_category?De?De.p(e,n):(De=us(e),De.c(),De.m(Je.parentNode,Je)):De&&(De.d(1),De=null),e[7]?ne?(ne.p(e,n),n[0]&128&&m(ne,1)):(ne=fs(e),ne.c(),m(ne,1),ne.m(Ze.parentNode,Ze)):ne&&(G(),f(ne,1,1,()=>{ne=null}),V()),e[8]?oe?(oe.p(e,n),n[0]&256&&m(oe,1)):(oe=ps(e),oe.c(),m(oe,1),oe.m(va.parentNode,va)):oe&&(G(),f(oe,1,1,()=>{oe=null}),V());let xr=ge;ge=Fr(e),ge===xr?Pt[ge].p(e,n):(G(),f(Pt[xr],1,1,()=>{Pt[xr]=null}),V(),qe=Pt[ge],qe?qe.p(e,n):(qe=Pt[ge]=Hr[ge](e),qe.c()),m(qe,1),qe.m(st.parentNode,st)),n[0]&512&&(Ua=e[9].some(Es)),Ua?_e?(_e.p(e,n),n[0]&512&&m(_e,1)):(_e=hs(e),_e.c(),m(_e,1),_e.m(Ye.parentNode,Ye)):_e&&(G(),f(_e,1,1,()=>{_e=null}),V()),e[14]?le?(le.p(e,n),n[0]&16384&&m(le,1)):(le=gs(e),le.c(),m(le,1),le.m(Ra.parentNode,Ra)):le&&(G(),f(le,1,1,()=>{le=null}),V());let jr=Le;Le=Ir(e,n),Le===jr?Ut[Le].p(e,n):(G(),f(Ut[jr],1,1,()=>{Ut[jr]=null}),V(),ze=Ut[Le],ze?ze.p(e,n):(ze=Ut[Le]=Ar[Le](e),ze.c()),m(ze,1),ze.m(Xe.parentNode,Xe)),n[0]&16384&&(Wa=e[14].some(js)),Wa?de?(de.p(e,n),n[0]&16384&&m(de,1)):(de=ys(e),de.c(),m(de,1),de.m(xa.parentNode,xa)):de&&(G(),f(de,1,1,()=>{de=null}),V()),e[15]?ce?(ce.p(e,n),n[0]&32768&&m(ce,1)):(ce=ws(e),ce.c(),m(ce,1),ce.m(ea.parentNode,ea)):ce&&(G(),f(ce,1,1,()=>{ce=null}),V()),e[16]?me?(me.p(e,n),n[0]&65536&&m(me,1)):(me=vs(e),me.c(),m(me,1),me.m(aa.parentNode,aa)):me&&(G(),f(me,1,1,()=>{me=null}),V()),vr===(vr=Or(e))&&Ja?Ja.p(e,n):(Ja.d(1),Ja=vr(e),Ja&&(Ja.c(),Ja.m(_a,null))),e[15][0]&&e[15][0].any_indicator_suppressed?ye?n[0]&32768&&m(ye,1):(ye=bs(e),ye.c(),m(ye,1),ye.m(nt.parentNode,nt)):ye&&(G(),f(ye,1,1,()=>{ye=null}),V());const Er={};n[0]&65536&&(Er.data=e[16]),n[4]&8388608&&(Er.$$scope={dirty:n,ctx:e}),ja.$set(Er),e[17]?ue?(ue.p(e,n),n[0]&131072&&m(ue,1)):(ue=$s(e),ue.c(),m(ue,1),ue.m(ot.parentNode,ot)):ue&&(G(),f(ue,1,1,()=>{ue=null}),V()),e[18]?fe?(fe.p(e,n),n[0]&262144&&m(fe,1)):(fe=ks(e),fe.c(),m(fe,1),fe.m(_t.parentNode,_t)):fe&&(G(),f(fe,1,1,()=>{fe=null}),V()),br===(br=Pr(e))&&Za?Za.p(e,n):(Za.d(1),Za=br(e),Za&&(Za.c(),Za.m(Oe,null)));const Br={};n[0]&262144&&(Br.data=e[18]),n[4]&8388608&&(Br.$$scope={dirty:n,ctx:e}),ta.$set(Br);const Vr={};n[4]&8388608&&(Vr.$$scope={dirty:n,ctx:e}),Sa.$set(Vr);const Gr={};n[4]&8388608&&(Gr.$$scope={dirty:n,ctx:e}),Ne.$set(Gr),e[19]?pe?(pe.p(e,n),n[0]&524288&&m(pe,1)):(pe=Rs(e),pe.c(),m(pe,1),pe.m(qa.parentNode,qa)):pe&&(G(),f(pe,1,1,()=>{pe=null}),V());const Tr={};n[0]&524288&&(Tr.data=e[19]),n[0]&1&&(Tr.title="Estimated rent range (EUR/m²), "+(e[0][0]?e[0][0].area_name:"this area")),La.$set(Tr);const Sr={};n[0]&524288&&(Sr.data=e[19]),n[4]&8388608&&(Sr.$$scope={dirty:n,ctx:e}),za.$set(Sr),e[20]?he?(he.p(e,n),n[0]&1048576&&m(he,1)):(he=xs(e),he.c(),m(he,1),he.m(S.parentNode,S)):he&&(G(),f(he,1,1,()=>{he=null}),V());const Cr={};n[0]&1048576&&(Cr.data=e[20]),n[0]&1&&(Cr.title=e[0][0]?e[0][0].area_name:"This area"),ra.$set(Cr)},i(e){_r||(m(Y),m(X),m(ee),m(w.$$.fragment,e),m(v.$$.fragment,e),m($.$$.fragment,e),m(Fa.$$.fragment,e),m(ae),m(U.$$.fragment,e),m(te),m(re),m(Z),m(Ve.$$.fragment,e),m(da.$$.fragment,e),m(Ce.$$.fragment,e),m(sa.$$.fragment,e),m(Oa.$$.fragment,e),m(He.$$.fragment,e),m(se),m(ie),m(ga.$$.fragment,e),m(ne),m(oe),m(qe),m(_e),m(le),m(ze),m(de),m(ce),m(me),m(ye),m(ja.$$.fragment,e),m(ue),m(fe),m(ta.$$.fragment,e),m(Sa.$$.fragment,e),m(Ne.$$.fragment,e),m(pe),m(La.$$.fragment,e),m(za.$$.fragment,e),m(he),m(ra.$$.fragment,e),m(Gt.$$.fragment,e),_r=!0)},o(e){f(Y),f(X),f(ee),f(w.$$.fragment,e),f(v.$$.fragment,e),f($.$$.fragment,e),f(Fa.$$.fragment,e),f(ae),f(U.$$.fragment,e),f(te),f(re),f(Z),f(Ve.$$.fragment,e),f(da.$$.fragment,e),f(Ce.$$.fragment,e),f(sa.$$.fragment,e),f(Oa.$$.fragment,e),f(He.$$.fragment,e),f(se),f(ie),f(ga.$$.fragment,e),f(ne),f(oe),f(qe),f(_e),f(le),f(ze),f(de),f(ce),f(me),f(ye),f(ja.$$.fragment,e),f(ue),f(fe),f(ta.$$.fragment,e),f(Sa.$$.fragment,e),f(Ne.$$.fragment,e),f(pe),f(La.$$.fragment,e),f(za.$$.fragment,e),f(he),f(ra.$$.fragment,e),f(Gt.$$.fragment,e),_r=!1},d(e){e&&(_(t),_(o),_(u),_(d),_(h),_(b),_(z),_(P),_(W),_(Ha),_(Me),_(ut),_(Ya),_(We),_(Qt),_(Wt),_($t),_(c),_(Te),_(et),_(be),_(at),_(Ke),_(Aa),_(kt),_(ca),_(Ia),_(Rt),_(ma),_(Ge),_(xt),_(ia),_(ua),_(Fe),_(jt),_(fa),_(pa),_(ha),_(na),_(Et),_(Je),_($e),_(Pa),_(ya),_(wa),_(Ze),_(va),_(st),_(Ye),_(Ae),_(Tt),_($a),_(ka),_(Ra),_(Xe),_(xa),_(oa),_(St),_(ea),_(aa),_(_a),_(Ct),_(nt),_(Ea),_(Ie),_(Lt),_(Ka),_(Ba),_(ke),_(Nt),_(ot),_(_t),_(Oe),_(Ta),_(Dt),_(Mt),_(Pe),_(dt),_(la),_(Ht),_(Ca),_(qa),_(Ft),_(pt),_(Va),_(rr),_(S),_(L),_(Q),_(ht),_(Ue),_(Vt),_(Na),_(pr),_(gt),_(hr),_(It),_(gr),_(or),_(yr)),yt&&yt.d(e),lr.d(e),_(r),_(a),wt&&wt.d(e),_(i),Y&&Y.d(e),X&&X.d(e),ee&&ee.d(e),k(w,e),k(v,e),k($,e),Ga.d(),Ns(Re,e),k(Fa,e),ae&&ae.d(e),k(U,e),te&&te.d(e),re&&re.d(e),Ot[Se].d(e),k(Ve,e),k(da,e),k(Ce,e),k(sa,e),k(Oa,e),k(He,e),se&&se.d(e),ie&&ie.d(e),k(ga,e),De&&De.d(e),ne&&ne.d(e),oe&&oe.d(e),Pt[ge].d(e),_e&&_e.d(e),le&&le.d(e),Ut[Le].d(e),de&&de.d(e),ce&&ce.d(e),me&&me.d(e),Ja.d(),ye&&ye.d(e),k(ja,e),ue&&ue.d(e),fe&&fe.d(e),Za.d(),k(ta,e),k(Sa,e),k(Ne,e),pe&&pe.d(e),k(La,e),k(za,e),he&&he.d(e),k(ra,e),k(Gt,e)}}}const D={},Oi=5,qr=5,js=s=>s.is_thin_base,Pi=s=>!s.is_thin_base,Es=s=>s.lowBase,Bs=s=>s.lowBase,Ts=s=>`${s.domain} (${s.poiCount??0})`,Ss=s=>!s.is_thin_base,Cs=s=>s.is_thin_base;function Ui(s,t,r){let a,i,o,u,d,h,w,b,v,z,$,P,W,H,we,J,N,A,I,vt,Ha,Me,Be,mt,bt,Zt,ut,Ya;Yr(s,si,S=>r(114,ut=S)),Yr(s,as,S=>r(119,Ya=S));let{data:We}=t,{data:p={},customFormattingSettings:Qt,__db:Fa,inputs:Wt}=We;Ms(as,Ya="40c65ae01ec9f4363d3b5188faa4d064",Ya);let $t=ei(Xs(Wt));Hs($t.subscribe(S=>Wt=S)),Fs(ri,{getCustomFormats:()=>Qt.customFormats||[]});const U=(S,ra)=>oi(Fa.query,S,{query_name:ra});ai(U);let c=ut.params;As(()=>!0);let Te={initialData:void 0,initialError:void 0},Xa=F`select area_name, city_code, substr(area_code, 1, 6) as bzr_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and area_code = '${c.code}'
order by period_yyyymm desc
limit 1`,et=`select area_name, city_code, substr(area_code, 1, 6) as bzr_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and area_code = '${c.code}'
order by period_yyyymm desc
limit 1`;p.area_info_data&&(p.area_info_data instanceof Error?Te.initialError=p.area_info_data:Te.initialData=p.area_info_data,p.area_info_columns&&(Te.knownColumns=p.area_info_columns));let be,at=!1;const Se=xe.createReactive({callback:S=>{r(0,be=S)},execFn:U},{id:"area_info",...Te});Se(et,{noResolve:Xa,...Te}),globalThis[Symbol.for("area_info")]={get value(){return be}};let Z={initialData:void 0,initialError:void 0},Ke=F`-- Fixed 12-entry Bezirk-code -> name lookup, mirroring the labels already hardcoded in
-- /berlin/area-detail's <Dropdown> (presentation only, not a new dim table/mart column).
select
    substr('${c.code}', 1, 2) as bezirk_code,
    case substr('${c.code}', 1, 2)
        when '01' then 'Mitte'
        when '02' then 'Friedrichshain-Kreuzberg'
        when '03' then 'Pankow'
        when '04' then 'Charlottenburg-Wilmersdorf'
        when '05' then 'Spandau'
        when '06' then 'Steglitz-Zehlendorf'
        when '07' then 'Tempelhof-Schöneberg'
        when '08' then 'Neukölln'
        when '09' then 'Treptow-Köpenick'
        when '10' then 'Marzahn-Hellersdorf'
        when '11' then 'Lichtenberg'
        when '12' then 'Reinickendorf'
        else 'its district'
    end as bezirk_name`,Ve=`-- Fixed 12-entry Bezirk-code -> name lookup, mirroring the labels already hardcoded in
-- /berlin/area-detail's <Dropdown> (presentation only, not a new dim table/mart column).
select
    substr('${c.code}', 1, 2) as bezirk_code,
    case substr('${c.code}', 1, 2)
        when '01' then 'Mitte'
        when '02' then 'Friedrichshain-Kreuzberg'
        when '03' then 'Pankow'
        when '04' then 'Charlottenburg-Wilmersdorf'
        when '05' then 'Spandau'
        when '06' then 'Steglitz-Zehlendorf'
        when '07' then 'Tempelhof-Schöneberg'
        when '08' then 'Neukölln'
        when '09' then 'Treptow-Köpenick'
        when '10' then 'Marzahn-Hellersdorf'
        when '11' then 'Lichtenberg'
        when '12' then 'Reinickendorf'
        else 'its district'
    end as bezirk_name`;p.district_info_data&&(p.district_info_data instanceof Error?Z.initialError=p.district_info_data:Z.initialData=p.district_info_data,p.district_info_columns&&(Z.knownColumns=p.district_info_columns));let Aa,da=!1;const kt=xe.createReactive({callback:S=>{r(1,Aa=S)},execFn:U},{id:"district_info",...Z});kt(Ve,{noResolve:Ke,...Z}),globalThis[Symbol.for("district_info")]={get value(){return Aa}};let Ce={initialData:void 0,initialError:void 0},ca=F`-- Current (latest published period) stage/status trend for this area, plus the simple district and
-- citywide averages at that same period -- for the portrait's "compared to district/city" claim
-- and the status chart's context lines' current-value anchor. Unweighted means, same style as the
-- citywide averages already used on /berlin/poi-map's "Citywide context" section.
with
    latest_period as (
        select max(period_yyyymm) as period_yyyymm
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    ),
    district_now as (
        select
            avg(status_index) as district_avg_status_index,
            avg(dynamism_index) as district_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    ),
    city_now as (
        select
            avg(status_index) as city_avg_status_index,
            avg(dynamism_index) as city_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
    )
select
    gi.status_class as stage,
    -- #358: display label + official status trend from dbt (spec §1-§2); population drives the
    -- C2 "uninhabited only where population = 0" wording below.
    gi.stage_label,
    gi.status_trend,
    gi.population,
    gi.status_index,
    gi.dynamism_index,
    d.district_avg_status_index,
    d.district_avg_dynamism_index,
    c.city_avg_status_index,
    c.city_avg_dynamism_index
from gentriduck_marts.gentrification_index as gi
cross join district_now as d
cross join city_now as c
where
    gi.variant = 'live_data' and gi.area_level = 'plr' and gi.city_code = 'BER'
    and gi.area_code = '${c.code}'
    and gi.period_yyyymm = (select period_yyyymm from latest_period)`,sa=`-- Current (latest published period) stage/status trend for this area, plus the simple district and
-- citywide averages at that same period -- for the portrait's "compared to district/city" claim
-- and the status chart's context lines' current-value anchor. Unweighted means, same style as the
-- citywide averages already used on /berlin/poi-map's "Citywide context" section.
with
    latest_period as (
        select max(period_yyyymm) as period_yyyymm
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    ),
    district_now as (
        select
            avg(status_index) as district_avg_status_index,
            avg(dynamism_index) as district_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    ),
    city_now as (
        select
            avg(status_index) as city_avg_status_index,
            avg(dynamism_index) as city_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
    )
select
    gi.status_class as stage,
    -- #358: display label + official status trend from dbt (spec §1-§2); population drives the
    -- C2 "uninhabited only where population = 0" wording below.
    gi.stage_label,
    gi.status_trend,
    gi.population,
    gi.status_index,
    gi.dynamism_index,
    d.district_avg_status_index,
    d.district_avg_dynamism_index,
    c.city_avg_status_index,
    c.city_avg_dynamism_index
from gentriduck_marts.gentrification_index as gi
cross join district_now as d
cross join city_now as c
where
    gi.variant = 'live_data' and gi.area_level = 'plr' and gi.city_code = 'BER'
    and gi.area_code = '${c.code}'
    and gi.period_yyyymm = (select period_yyyymm from latest_period)`;p.context_current_data&&(p.context_current_data instanceof Error?Ce.initialError=p.context_current_data:Ce.initialData=p.context_current_data,p.context_current_columns&&(Ce.knownColumns=p.context_current_columns));let Ia,Oa=!1;const Rt=xe.createReactive({callback:S=>{r(2,Ia=S)},execFn:U},{id:"context_current",...Ce});Rt(sa,{noResolve:ca,...Ce}),globalThis[Symbol.for("context_current")]={get value(){return Ia}};let He={initialData:void 0,initialError:void 0},ma=F`with
    district_year as (
        select snapshot_year, avg(status_index) as district_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_year as (
        select snapshot_year, avg(status_index) as city_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
        group by snapshot_year
    )
select
    a.snapshot_year,
    a.status_index as "This area",
    d.district_avg_status_index as "District average",
    c.city_avg_status_index as "Berlin average",
    a.typology_stage
from gentriduck_marts.fct_gentrification_change as a
left join district_year as d on d.snapshot_year = a.snapshot_year
left join city_year as c on c.snapshot_year = a.snapshot_year
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
order by a.snapshot_year`,Ge=`with
    district_year as (
        select snapshot_year, avg(status_index) as district_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_year as (
        select snapshot_year, avg(status_index) as city_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
        group by snapshot_year
    )
select
    a.snapshot_year,
    a.status_index as "This area",
    d.district_avg_status_index as "District average",
    c.city_avg_status_index as "Berlin average",
    a.typology_stage
from gentriduck_marts.fct_gentrification_change as a
left join district_year as d on d.snapshot_year = a.snapshot_year
left join city_year as c on c.snapshot_year = a.snapshot_year
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
order by a.snapshot_year`;p.area_trend_data&&(p.area_trend_data instanceof Error?He.initialError=p.area_trend_data:He.initialData=p.area_trend_data,p.area_trend_columns&&(He.knownColumns=p.area_trend_columns));let Yt,xt=!1;const ia=xe.createReactive({callback:S=>{r(13,Yt=S)},execFn:U},{id:"area_trend",...He});ia(Ge,{noResolve:ma,...He}),globalThis[Symbol.for("area_trend")]={get value(){return Yt}};let tt={initialData:void 0,initialError:void 0},ua=F`select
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
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'`,Fe=`select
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
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'`;p.trajectory_summary_data&&(p.trajectory_summary_data instanceof Error?tt.initialError=p.trajectory_summary_data:tt.initialData=p.trajectory_summary_data,p.trajectory_summary_columns&&(tt.knownColumns=p.trajectory_summary_columns));let ft,jt=!1;const fa=xe.createReactive({callback:S=>{r(3,ft=S)},execFn:U},{id:"trajectory_summary",...tt});fa(Fe,{noResolve:ua,...tt}),globalThis[Symbol.for("trajectory_summary")]={get value(){return ft}};let rt={initialData:void 0,initialError:void 0},pa=F`select trajectory_type, trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory
where
    city_code = 'BER' and area_vintage = 'lor_2021'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' area has none).
    and n_editions >= 2
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
group by trajectory_type, trajectory_label`,ha=`select trajectory_type, trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory
where
    city_code = 'BER' and area_vintage = 'lor_2021'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' area has none).
    and n_editions >= 2
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
group by trajectory_type, trajectory_label`;p.district_trajectory_mix_data&&(p.district_trajectory_mix_data instanceof Error?rt.initialError=p.district_trajectory_mix_data:rt.initialData=p.district_trajectory_mix_data,p.district_trajectory_mix_columns&&(rt.knownColumns=p.district_trajectory_mix_columns));let na,ga=!1;const Et=xe.createReactive({callback:S=>{r(4,na=S)},execFn:U},{id:"district_trajectory_mix",...rt});Et(ha,{noResolve:pa,...rt}),globalThis[Symbol.for("district_trajectory_mix")]={get value(){return na}};let Je={initialData:void 0,initialError:void 0},$e=F`select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
group by all
order by snapshot_year`,Bt=`select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
group by all
order by snapshot_year`;p.poi_trend_data&&(p.poi_trend_data instanceof Error?Je.initialError=p.poi_trend_data:Je.initialData=p.poi_trend_data,p.poi_trend_columns&&(Je.knownColumns=p.poi_trend_columns));let Pa,ya=!1;const Xt=xe.createReactive({callback:S=>{r(5,Pa=S)},execFn:U},{id:"poi_trend",...Je});Xt(Bt,{noResolve:$e,...Je}),globalThis[Symbol.for("poi_trend")]={get value(){return Pa}};let wa={initialData:void 0,initialError:void 0},Ze=F`-- Latest-year top category here vs. this area's district vs. citywide -- textual context for the
-- stacked bar below (a second stacked bar over the same categories was judged harder to read, not
-- more informative, for a segment-count comparison).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    district_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from district_mix order by poi_count desc limit 1) as district_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`,va=`-- Latest-year top category here vs. this area's district vs. citywide -- textual context for the
-- stacked bar below (a second stacked bar over the same categories was judged harder to read, not
-- more informative, for a segment-count comparison).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    district_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from district_mix order by poi_count desc limit 1) as district_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`;p.poi_mix_context_data&&(p.poi_mix_context_data instanceof Error?wa.initialError=p.poi_mix_context_data:wa.initialData=p.poi_mix_context_data,p.poi_mix_context_columns&&(wa.knownColumns=p.poi_mix_context_columns));let ge,qe=!1;const st=xe.createReactive({callback:S=>{r(6,ge=S)},execFn:U},{id:"poi_mix_context",...wa});st(va,{noResolve:Ze,...wa}),globalThis[Symbol.for("poi_mix_context")]={get value(){return ge}};let Ua={initialData:void 0,initialError:void 0},Ye=F`-- #357: the mart now zero-fills domains with no POI (is_zero_filled, oa_domain NULL); the radar
-- keeps only domains with an OA value, as before.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${c.code}'
    and not is_zero_filled
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
order by oa_domain desc`,Ae=`-- #357: the mart now zero-fills domains with no POI (is_zero_filled, oa_domain NULL); the radar
-- keeps only domains with an OA value, as before.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${c.code}'
    and not is_zero_filled
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
order by oa_domain desc`;p.poi_oa_radar_data&&(p.poi_oa_radar_data instanceof Error?Ua.initialError=p.poi_oa_radar_data:Ua.initialData=p.poi_oa_radar_data,p.poi_oa_radar_columns&&(Ua.knownColumns=p.poi_oa_radar_columns));let ba,Tt=!1;const $a=xe.createReactive({callback:S=>{r(7,ba=S)},execFn:U},{id:"poi_oa_radar",...Ua});$a(Ae,{noResolve:Ye,...Ua}),globalThis[Symbol.for("poi_oa_radar")]={get value(){return ba}};let it={initialData:void 0,initialError:void 0},ka=F`-- Same domain-grain mart, averaged (unweighted) across every PLR in this area's Bezirk at the same
-- snapshot_year, for the radar's district-context series. #357: zero-filled rows (oa_domain NULL)
-- excluded explicitly; avg() would skip their NULL anyway, so the average is unchanged.
select poi_domain_h, avg(oa_domain) as district_avg_oa_domain
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and not is_zero_filled
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
group by poi_domain_h`,Ra=`-- Same domain-grain mart, averaged (unweighted) across every PLR in this area's Bezirk at the same
-- snapshot_year, for the radar's district-context series. #357: zero-filled rows (oa_domain NULL)
-- excluded explicitly; avg() would skip their NULL anyway, so the average is unchanged.
select poi_domain_h, avg(oa_domain) as district_avg_oa_domain
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and not is_zero_filled
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
group by poi_domain_h`;p.poi_oa_radar_district_data&&(p.poi_oa_radar_district_data instanceof Error?it.initialError=p.poi_oa_radar_district_data:it.initialData=p.poi_oa_radar_district_data,p.poi_oa_radar_district_columns&&(it.knownColumns=p.poi_oa_radar_district_columns));let Qa,Le=!1;const ze=xe.createReactive({callback:S=>{r(8,Qa=S)},execFn:U},{id:"poi_oa_radar_district",...it});ze(Ra,{noResolve:ka,...it}),globalThis[Symbol.for("poi_oa_radar_district")]={get value(){return Qa}};let Xe={initialData:void 0,initialError:void 0},Wa=F`select
    dominance_group,
    case dominance_group
        when 'gastronomy_category' then 'Gastronomy (Café / Restaurant / Fast Food)'
        when 'retail_category' then 'Retail (12 categories)'
        when 'entertainment_category' then 'Entertainment (Bar / Nightlife / Culture / Leisure)'
        when 'wellness_curated' then 'Wellness / fitness (curated cross-domain group)'
        else dominance_group
    end as group_label,
    hhi,
    top_share,
    case when is_top_tied then 'Tied (no single leading type)' else top_child end as top_child_label,
    top_child_offering_tier,
    n_children,
    group_stock_local,
    is_thin_base
from gentriduck_marts.mart_poi_dominance
where
    city_code = 'BER'
    -- Defence-in-depth restatement of the source-layer filter (mart_poi_dominance.sql already
    -- filters is_public_safe = true and city_code = 'BER') -- same pattern as the
    -- /methodology-oa-modes original this section relocates from.
    and is_public_safe = true
    -- area_vintage/weight_variant pinned to avoid returning up to 4 rows per business group
    -- (mart_poi_dominance's own grain includes both) -- same current-boundary, unweighted
    -- convention used everywhere else on this site; see pages/berlin/area/bezirk/[code].md's
    -- header comment for the #298 finding this fixes (the pre-relocation /methodology-oa-modes
    -- widget did not filter either, and silently mixed vintages/weightings into one ranking).
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and area_code = '${c.code}'
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_dominance
        where
            city_code = 'BER' and is_public_safe = true and area_code = '${c.code}'
            and area_vintage = 'lor_2021' and weight_variant = 'standard'
    )
order by hhi desc`,xa=`select
    dominance_group,
    case dominance_group
        when 'gastronomy_category' then 'Gastronomy (Café / Restaurant / Fast Food)'
        when 'retail_category' then 'Retail (12 categories)'
        when 'entertainment_category' then 'Entertainment (Bar / Nightlife / Culture / Leisure)'
        when 'wellness_curated' then 'Wellness / fitness (curated cross-domain group)'
        else dominance_group
    end as group_label,
    hhi,
    top_share,
    case when is_top_tied then 'Tied (no single leading type)' else top_child end as top_child_label,
    top_child_offering_tier,
    n_children,
    group_stock_local,
    is_thin_base
from gentriduck_marts.mart_poi_dominance
where
    city_code = 'BER'
    -- Defence-in-depth restatement of the source-layer filter (mart_poi_dominance.sql already
    -- filters is_public_safe = true and city_code = 'BER') -- same pattern as the
    -- /methodology-oa-modes original this section relocates from.
    and is_public_safe = true
    -- area_vintage/weight_variant pinned to avoid returning up to 4 rows per business group
    -- (mart_poi_dominance's own grain includes both) -- same current-boundary, unweighted
    -- convention used everywhere else on this site; see pages/berlin/area/bezirk/[code].md's
    -- header comment for the #298 finding this fixes (the pre-relocation /methodology-oa-modes
    -- widget did not filter either, and silently mixed vintages/weightings into one ranking).
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and area_code = '${c.code}'
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_dominance
        where
            city_code = 'BER' and is_public_safe = true and area_code = '${c.code}'
            and area_vintage = 'lor_2021' and weight_variant = 'standard'
    )
order by hhi desc`;p.dominance_area_data&&(p.dominance_area_data instanceof Error?Xe.initialError=p.dominance_area_data:Xe.initialData=p.dominance_area_data,p.dominance_area_columns&&(Xe.knownColumns=p.dominance_area_columns));let oa,er=!1;const St=xe.createReactive({callback:S=>{r(14,oa=S)},execFn:U},{id:"dominance_area",...Xe});St(xa,{noResolve:Wa,...Xe}),globalThis[Symbol.for("dominance_area")]={get value(){return oa}};let ea={initialData:void 0,initialError:void 0},aa=F`select
    reference_year,
    reference_date,
    residents_total,
    mean_age_years,
    any_indicator_suppressed
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by reference_year desc
limit 1`,_a=`select
    reference_year,
    reference_date,
    residents_total,
    mean_age_years,
    any_indicator_suppressed
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by reference_year desc
limit 1`;p.demographics_current_data&&(p.demographics_current_data instanceof Error?ea.initialError=p.demographics_current_data:ea.initialData=p.demographics_current_data,p.demographics_current_columns&&(ea.knownColumns=p.demographics_current_columns));let Ct,nt=!1;const ja=xe.createReactive({callback:S=>{r(15,Ct=S)},execFn:U},{id:"demographics_current",...ea});ja(_a,{noResolve:aa,...ea}),globalThis[Symbol.for("demographics_current")]={get value(){return Ct}};let Ea={initialData:void 0,initialError:void 0},Ie=F`-- One row per indicator: this area vs. its district (Bezirk, already population-weighted by the
-- mart's own rollup) vs. Berlin as a whole (same sum-then-recompute rule, applied here one level
-- further -- display layer only, see header comment). Values pre-formatted as text in SQL (mixed
-- units -- counts, years, shares -- in one comparison column) rather than via a per-column Evidence
-- \`fmt\`, since a single DataTable column can't carry three different numeric formats.
with
    latest as (
        select max(reference_year) as reference_year
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and reference_year = (select reference_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
            and reference_year = (select reference_year from latest)
    ),
    city_row as (
        select
            reference_year,
            sum(residents_total) as residents_total,
            sum(residents_male_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_male_share,
            sum(residents_female_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_female_share,
            sum(age_under18_share * residents_total)
            / nullif(sum(residents_total), 0) as age_under18_share,
            sum(age_18_27_share * residents_total)
            / nullif(sum(residents_total), 0) as age_18_27_share,
            sum(age_27_45_share * residents_total)
            / nullif(sum(residents_total), 0) as age_27_45_share,
            sum(age_45_65_share * residents_total)
            / nullif(sum(residents_total), 0) as age_45_65_share,
            sum(age_65plus_share * residents_total)
            / nullif(sum(residents_total), 0) as age_65plus_share,
            sum(mean_age_years * residents_total)
            / nullif(sum(residents_total), 0) as mean_age_years,
            sum(foreigners_share * residents_total)
            / nullif(sum(residents_total), 0) as foreigners_share,
            sum(migration_background_share * residents_total)
            / nullif(sum(residents_total), 0) as migration_background_share,
            sum(residence_duration_5y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_5y_share,
            sum(residence_duration_10y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_10y_share
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'bezirk'
            and reference_year = (select reference_year from latest)
        group by reference_year
    )
select 1 as sort_order, 'Residents (Einwohner)' as indicator, cast(a.residents_total as varchar) as area_value,
    cast(round(d.residents_total) as varchar) as district_value, cast(round(c.residents_total) as varchar) as city_value
from area_row as a cross join district_row as d cross join city_row as c
union all
select 2, 'Mean age', round(a.mean_age_years, 1) || ' yrs', round(d.mean_age_years, 1) || ' yrs', round(c.mean_age_years, 1) || ' yrs'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 3, 'Female share', round(a.residents_female_share * 100, 1) || '%', round(d.residents_female_share * 100, 1) || '%', round(c.residents_female_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 4, 'Under 18', round(a.age_under18_share * 100, 1) || '%', round(d.age_under18_share * 100, 1) || '%', round(c.age_under18_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 5, '18 to under 27', round(a.age_18_27_share * 100, 1) || '%', round(d.age_18_27_share * 100, 1) || '%', round(c.age_18_27_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 6, '27 to under 45', round(a.age_27_45_share * 100, 1) || '%', round(d.age_27_45_share * 100, 1) || '%', round(c.age_27_45_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 7, '45 to under 65', round(a.age_45_65_share * 100, 1) || '%', round(d.age_45_65_share * 100, 1) || '%', round(c.age_45_65_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 8, '65 and over', round(a.age_65plus_share * 100, 1) || '%', round(d.age_65plus_share * 100, 1) || '%', round(c.age_65plus_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 9, 'Resident 5+ years at address', round(a.residence_duration_5y_share * 100, 1) || '%', round(d.residence_duration_5y_share * 100, 1) || '%', round(c.residence_duration_5y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 10, 'Resident 10+ years at address', round(a.residence_duration_10y_share * 100, 1) || '%', round(d.residence_duration_10y_share * 100, 1) || '%', round(c.residence_duration_10y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 11, 'Foreign-national share', round(a.foreigners_share * 100, 1) || '%', round(d.foreigners_share * 100, 1) || '%', round(c.foreigners_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 12, 'Migration-background share †', round(a.migration_background_share * 100, 1) || '%', round(d.migration_background_share * 100, 1) || '%', round(c.migration_background_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
order by sort_order`,qt=`-- One row per indicator: this area vs. its district (Bezirk, already population-weighted by the
-- mart's own rollup) vs. Berlin as a whole (same sum-then-recompute rule, applied here one level
-- further -- display layer only, see header comment). Values pre-formatted as text in SQL (mixed
-- units -- counts, years, shares -- in one comparison column) rather than via a per-column Evidence
-- \`fmt\`, since a single DataTable column can't carry three different numeric formats.
with
    latest as (
        select max(reference_year) as reference_year
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and reference_year = (select reference_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
            and reference_year = (select reference_year from latest)
    ),
    city_row as (
        select
            reference_year,
            sum(residents_total) as residents_total,
            sum(residents_male_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_male_share,
            sum(residents_female_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_female_share,
            sum(age_under18_share * residents_total)
            / nullif(sum(residents_total), 0) as age_under18_share,
            sum(age_18_27_share * residents_total)
            / nullif(sum(residents_total), 0) as age_18_27_share,
            sum(age_27_45_share * residents_total)
            / nullif(sum(residents_total), 0) as age_27_45_share,
            sum(age_45_65_share * residents_total)
            / nullif(sum(residents_total), 0) as age_45_65_share,
            sum(age_65plus_share * residents_total)
            / nullif(sum(residents_total), 0) as age_65plus_share,
            sum(mean_age_years * residents_total)
            / nullif(sum(residents_total), 0) as mean_age_years,
            sum(foreigners_share * residents_total)
            / nullif(sum(residents_total), 0) as foreigners_share,
            sum(migration_background_share * residents_total)
            / nullif(sum(residents_total), 0) as migration_background_share,
            sum(residence_duration_5y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_5y_share,
            sum(residence_duration_10y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_10y_share
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'bezirk'
            and reference_year = (select reference_year from latest)
        group by reference_year
    )
select 1 as sort_order, 'Residents (Einwohner)' as indicator, cast(a.residents_total as varchar) as area_value,
    cast(round(d.residents_total) as varchar) as district_value, cast(round(c.residents_total) as varchar) as city_value
from area_row as a cross join district_row as d cross join city_row as c
union all
select 2, 'Mean age', round(a.mean_age_years, 1) || ' yrs', round(d.mean_age_years, 1) || ' yrs', round(c.mean_age_years, 1) || ' yrs'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 3, 'Female share', round(a.residents_female_share * 100, 1) || '%', round(d.residents_female_share * 100, 1) || '%', round(c.residents_female_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 4, 'Under 18', round(a.age_under18_share * 100, 1) || '%', round(d.age_under18_share * 100, 1) || '%', round(c.age_under18_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 5, '18 to under 27', round(a.age_18_27_share * 100, 1) || '%', round(d.age_18_27_share * 100, 1) || '%', round(c.age_18_27_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 6, '27 to under 45', round(a.age_27_45_share * 100, 1) || '%', round(d.age_27_45_share * 100, 1) || '%', round(c.age_27_45_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 7, '45 to under 65', round(a.age_45_65_share * 100, 1) || '%', round(d.age_45_65_share * 100, 1) || '%', round(c.age_45_65_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 8, '65 and over', round(a.age_65plus_share * 100, 1) || '%', round(d.age_65plus_share * 100, 1) || '%', round(c.age_65plus_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 9, 'Resident 5+ years at address', round(a.residence_duration_5y_share * 100, 1) || '%', round(d.residence_duration_5y_share * 100, 1) || '%', round(c.residence_duration_5y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 10, 'Resident 10+ years at address', round(a.residence_duration_10y_share * 100, 1) || '%', round(d.residence_duration_10y_share * 100, 1) || '%', round(c.residence_duration_10y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 11, 'Foreign-national share', round(a.foreigners_share * 100, 1) || '%', round(d.foreigners_share * 100, 1) || '%', round(c.foreigners_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 12, 'Migration-background share †', round(a.migration_background_share * 100, 1) || '%', round(d.migration_background_share * 100, 1) || '%', round(c.migration_background_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
order by sort_order`;p.demographics_table_data&&(p.demographics_table_data instanceof Error?Ea.initialError=p.demographics_table_data:Ea.initialData=p.demographics_table_data,p.demographics_table_columns&&(Ea.knownColumns=p.demographics_table_columns));let Lt,Ka=!1;const ar=xe.createReactive({callback:S=>{r(16,Lt=S)},execFn:U},{id:"demographics_table",...Ea});ar(qt,{noResolve:Ie,...Ea}),globalThis[Symbol.for("demographics_table")]={get value(){return Lt}};let Ba={initialData:void 0,initialError:void 0},ke=F`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by snapshot_year desc
limit 1`,zt=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by snapshot_year desc
limit 1`;p.amenities_current_data&&(p.amenities_current_data instanceof Error?Ba.initialError=p.amenities_current_data:Ba.initialData=p.amenities_current_data,p.amenities_current_columns&&(Ba.knownColumns=p.amenities_current_columns));let Nt,ot=!1;const _t=xe.createReactive({callback:S=>{r(17,Nt=S)},execFn:U},{id:"amenities_current",...Ba});_t(zt,{noResolve:ke,...Ba}),globalThis[Symbol.for("amenities_current")]={get value(){return Nt}};let Oe={initialData:void 0,initialError:void 0},Ta=F`-- One row per infrastructure fact: this area vs. its district (Bezirk, already summed by the
-- mart's own rollup -- extensive counts, no share-weighting needed). Values pre-formatted as text
-- in SQL since some rows are plain integers and the gastro row is a percentage-bearing sentence.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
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
order by sort_order`,ta=`-- One row per infrastructure fact: this area vs. its district (Bezirk, already summed by the
-- mart's own rollup -- extensive counts, no share-weighting needed). Values pre-formatted as text
-- in SQL since some rows are plain integers and the gastro row is a percentage-bearing sentence.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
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
order by sort_order`;p.amenities_table_data&&(p.amenities_table_data instanceof Error?Oe.initialError=p.amenities_table_data:Oe.initialData=p.amenities_table_data,p.amenities_table_columns&&(Oe.knownColumns=p.amenities_table_columns));let Dt,Sa=!1;const Mt=xe.createReactive({callback:S=>{r(18,Dt=S)},execFn:U},{id:"amenities_table",...Oe});Mt(ta,{noResolve:Ta,...Oe}),globalThis[Symbol.for("amenities_table")]={get value(){return Dt}};let Pe={initialData:void 0,initialError:void 0},lt=F`with
    district_rent as (
        select snapshot_year, avg(est_rent_mid) as district_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER' and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_rent as (
        select snapshot_year, avg(est_rent_mid) as city_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER'
        group by snapshot_year
    )
select
    p.snapshot_year,
    p.brw_weighted_avg_eur_m2,
    p.est_rent_mid,
    p.est_rent_low,
    p.est_rent_high,
    d.district_avg_est_rent_mid as "District average (typical)",
    c.city_avg_est_rent_mid as "Berlin average (typical)"
from gentriduck_marts.mart_price_rent_dimension as p
left join district_rent as d on d.snapshot_year = p.snapshot_year
left join city_rent as c on c.snapshot_year = p.snapshot_year
where p.city_code = 'BER' and p.area_code = '${c.code}'
order by p.snapshot_year`,dt=`with
    district_rent as (
        select snapshot_year, avg(est_rent_mid) as district_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER' and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_rent as (
        select snapshot_year, avg(est_rent_mid) as city_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER'
        group by snapshot_year
    )
select
    p.snapshot_year,
    p.brw_weighted_avg_eur_m2,
    p.est_rent_mid,
    p.est_rent_low,
    p.est_rent_high,
    d.district_avg_est_rent_mid as "District average (typical)",
    c.city_avg_est_rent_mid as "Berlin average (typical)"
from gentriduck_marts.mart_price_rent_dimension as p
left join district_rent as d on d.snapshot_year = p.snapshot_year
left join city_rent as c on c.snapshot_year = p.snapshot_year
where p.city_code = 'BER' and p.area_code = '${c.code}'
order by p.snapshot_year`;p.price_rent_data&&(p.price_rent_data instanceof Error?Pe.initialError=p.price_rent_data:Pe.initialData=p.price_rent_data,p.price_rent_columns&&(Pe.knownColumns=p.price_rent_columns));let la,tr=!1;const Ht=xe.createReactive({callback:S=>{r(19,la=S)},execFn:U},{id:"price_rent",...Pe});Ht(dt,{noResolve:lt,...Pe}),globalThis[Symbol.for("price_rent")]={get value(){return la}};let Ne={initialData:void 0,initialError:void 0},Ca=F`-- Name resolved directly in SQL (not a JS-templated string literal) so a source-derived name
-- containing a quote character can never break this query's own SQL syntax.
select
    'plr:' || '${c.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${c.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code = '${c.code}'`,qa=`-- Name resolved directly in SQL (not a JS-templated string literal) so a source-derived name
-- containing a quote character can never break this query's own SQL syntax.
select
    'plr:' || '${c.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${c.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code = '${c.code}'`;p.minimap_areas_data&&(p.minimap_areas_data instanceof Error?Ne.initialError=p.minimap_areas_data:Ne.initialData=p.minimap_areas_data,p.minimap_areas_columns&&(Ne.knownColumns=p.minimap_areas_columns));let La,Ft=!1;const za=xe.createReactive({callback:S=>{r(20,La=S)},execFn:U},{id:"minimap_areas",...Ne});za(qa,{noResolve:Ca,...Ne}),globalThis[Symbol.for("minimap_areas")]={get value(){return La}};const pt=()=>be!=null&&be[0]?be[0].area_name:"This area",Va={"stable-established":"classified **6 · Stable / established** — consistently low deprivation, with no sign of an active gentrification-type process","pre-gentrification":"classified **1 · Pre-gentrification** — still comparatively deprived, and not yet showing the upward status movement that would signal an active process","pioneer-signal":"showing a **3 · Pioneer signal** — an early, small-scale upward shift in status, the kind of movement that sometimes precedes wider gentrification","active-gentrification":"in **4 · Active gentrification**: a middle-status area whose official status is still improving, the core of the upgrading process this site tracks","consolidation-pressure":"in **5 · Consolidation**: status is already comparatively high and still improving, consistent with a later stage of the cycle","improving-vulnerable":"in the deliberately ambiguous **2 · Improving from very low status (ambiguous)** — status is improving even though the area remains comparatively deprived; the site reports this combination without resolving it (see methodology)"},ur=S=>S.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\[([^\]]+)\]\((\/[^)]*)\)/g,(ra,L,Q)=>'<a href="'+qs+Q+'">'+L+"</a>"),rr=-100;return s.$$set=S=>{"data"in S&&r(27,We=S.data)},s.$$.update=()=>{var S,ra;s.$$.dirty[0]&134217728&&r(28,{data:p={},customFormattingSettings:Qt,__db:Fa}=We,p),s.$$.dirty[0]&268435456&&ti.set(Object.keys(p).length>0),s.$$.dirty[3]&2097152&&r(29,c=ut.params),s.$$.dirty[0]&536870912&&r(31,Xa=F`select area_name, city_code, substr(area_code, 1, 6) as bzr_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and area_code = '${c.code}'
order by period_yyyymm desc
limit 1`),s.$$.dirty[0]&536870912&&r(32,et=`select area_name, city_code, substr(area_code, 1, 6) as bzr_code
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and area_code = '${c.code}'
order by period_yyyymm desc
limit 1`),s.$$.dirty[0]&1073741824|s.$$.dirty[1]&7&&(Xa||!at?Xa||(Se(et,{noResolve:Xa,...Te}),r(33,at=!0)):Se(et,{noResolve:Xa})),s.$$.dirty[0]&536870912&&r(35,Ke=F`-- Fixed 12-entry Bezirk-code -> name lookup, mirroring the labels already hardcoded in
-- /berlin/area-detail's <Dropdown> (presentation only, not a new dim table/mart column).
select
    substr('${c.code}', 1, 2) as bezirk_code,
    case substr('${c.code}', 1, 2)
        when '01' then 'Mitte'
        when '02' then 'Friedrichshain-Kreuzberg'
        when '03' then 'Pankow'
        when '04' then 'Charlottenburg-Wilmersdorf'
        when '05' then 'Spandau'
        when '06' then 'Steglitz-Zehlendorf'
        when '07' then 'Tempelhof-Schöneberg'
        when '08' then 'Neukölln'
        when '09' then 'Treptow-Köpenick'
        when '10' then 'Marzahn-Hellersdorf'
        when '11' then 'Lichtenberg'
        when '12' then 'Reinickendorf'
        else 'its district'
    end as bezirk_name`),s.$$.dirty[0]&536870912&&r(36,Ve=`-- Fixed 12-entry Bezirk-code -> name lookup, mirroring the labels already hardcoded in
-- /berlin/area-detail's <Dropdown> (presentation only, not a new dim table/mart column).
select
    substr('${c.code}', 1, 2) as bezirk_code,
    case substr('${c.code}', 1, 2)
        when '01' then 'Mitte'
        when '02' then 'Friedrichshain-Kreuzberg'
        when '03' then 'Pankow'
        when '04' then 'Charlottenburg-Wilmersdorf'
        when '05' then 'Spandau'
        when '06' then 'Steglitz-Zehlendorf'
        when '07' then 'Tempelhof-Schöneberg'
        when '08' then 'Neukölln'
        when '09' then 'Treptow-Köpenick'
        when '10' then 'Marzahn-Hellersdorf'
        when '11' then 'Lichtenberg'
        when '12' then 'Reinickendorf'
        else 'its district'
    end as bezirk_name`),s.$$.dirty[1]&120&&(Ke||!da?Ke||(kt(Ve,{noResolve:Ke,...Z}),r(37,da=!0)):kt(Ve,{noResolve:Ke})),s.$$.dirty[0]&536870912&&r(39,ca=F`-- Current (latest published period) stage/status trend for this area, plus the simple district and
-- citywide averages at that same period -- for the portrait's "compared to district/city" claim
-- and the status chart's context lines' current-value anchor. Unweighted means, same style as the
-- citywide averages already used on /berlin/poi-map's "Citywide context" section.
with
    latest_period as (
        select max(period_yyyymm) as period_yyyymm
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    ),
    district_now as (
        select
            avg(status_index) as district_avg_status_index,
            avg(dynamism_index) as district_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    ),
    city_now as (
        select
            avg(status_index) as city_avg_status_index,
            avg(dynamism_index) as city_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
    )
select
    gi.status_class as stage,
    -- #358: display label + official status trend from dbt (spec §1-§2); population drives the
    -- C2 "uninhabited only where population = 0" wording below.
    gi.stage_label,
    gi.status_trend,
    gi.population,
    gi.status_index,
    gi.dynamism_index,
    d.district_avg_status_index,
    d.district_avg_dynamism_index,
    c.city_avg_status_index,
    c.city_avg_dynamism_index
from gentriduck_marts.gentrification_index as gi
cross join district_now as d
cross join city_now as c
where
    gi.variant = 'live_data' and gi.area_level = 'plr' and gi.city_code = 'BER'
    and gi.area_code = '${c.code}'
    and gi.period_yyyymm = (select period_yyyymm from latest_period)`),s.$$.dirty[0]&536870912&&r(40,sa=`-- Current (latest published period) stage/status trend for this area, plus the simple district and
-- citywide averages at that same period -- for the portrait's "compared to district/city" claim
-- and the status chart's context lines' current-value anchor. Unweighted means, same style as the
-- citywide averages already used on /berlin/poi-map's "Citywide context" section.
with
    latest_period as (
        select max(period_yyyymm) as period_yyyymm
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'plr'
    ),
    district_now as (
        select
            avg(status_index) as district_avg_status_index,
            avg(dynamism_index) as district_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    ),
    city_now as (
        select
            avg(status_index) as city_avg_status_index,
            avg(dynamism_index) as city_avg_dynamism_index
        from gentriduck_marts.gentrification_index
        where
            variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
            and period_yyyymm = (select period_yyyymm from latest_period)
            and status_index is not null
    )
select
    gi.status_class as stage,
    -- #358: display label + official status trend from dbt (spec §1-§2); population drives the
    -- C2 "uninhabited only where population = 0" wording below.
    gi.stage_label,
    gi.status_trend,
    gi.population,
    gi.status_index,
    gi.dynamism_index,
    d.district_avg_status_index,
    d.district_avg_dynamism_index,
    c.city_avg_status_index,
    c.city_avg_dynamism_index
from gentriduck_marts.gentrification_index as gi
cross join district_now as d
cross join city_now as c
where
    gi.variant = 'live_data' and gi.area_level = 'plr' and gi.city_code = 'BER'
    and gi.area_code = '${c.code}'
    and gi.period_yyyymm = (select period_yyyymm from latest_period)`),s.$$.dirty[1]&1920&&(ca||!Oa?ca||(Rt(sa,{noResolve:ca,...Ce}),r(41,Oa=!0)):Rt(sa,{noResolve:ca})),s.$$.dirty[0]&536870912&&r(43,ma=F`with
    district_year as (
        select snapshot_year, avg(status_index) as district_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_year as (
        select snapshot_year, avg(status_index) as city_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
        group by snapshot_year
    )
select
    a.snapshot_year,
    a.status_index as "This area",
    d.district_avg_status_index as "District average",
    c.city_avg_status_index as "Berlin average",
    a.typology_stage
from gentriduck_marts.fct_gentrification_change as a
left join district_year as d on d.snapshot_year = a.snapshot_year
left join city_year as c on c.snapshot_year = a.snapshot_year
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
order by a.snapshot_year`),s.$$.dirty[0]&536870912&&r(44,Ge=`with
    district_year as (
        select snapshot_year, avg(status_index) as district_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_year as (
        select snapshot_year, avg(status_index) as city_avg_status_index
        from gentriduck_marts.fct_gentrification_change
        where city_code = 'BER' and area_vintage = 'lor_2021' and status_index is not null
        group by snapshot_year
    )
select
    a.snapshot_year,
    a.status_index as "This area",
    d.district_avg_status_index as "District average",
    c.city_avg_status_index as "Berlin average",
    a.typology_stage
from gentriduck_marts.fct_gentrification_change as a
left join district_year as d on d.snapshot_year = a.snapshot_year
left join city_year as c on c.snapshot_year = a.snapshot_year
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
order by a.snapshot_year`),s.$$.dirty[1]&30720&&(ma||!xt?ma||(ia(Ge,{noResolve:ma,...He}),r(45,xt=!0)):ia(Ge,{noResolve:ma})),s.$$.dirty[0]&536870912&&r(47,ua=F`select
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
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'`),s.$$.dirty[0]&536870912&&r(48,Fe=`select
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
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'`),s.$$.dirty[1]&491520&&(ua||!jt?ua||(fa(Fe,{noResolve:ua,...tt}),r(49,jt=!0)):fa(Fe,{noResolve:ua})),s.$$.dirty[0]&536870912&&r(51,pa=F`select trajectory_type, trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory
where
    city_code = 'BER' and area_vintage = 'lor_2021'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' area has none).
    and n_editions >= 2
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
group by trajectory_type, trajectory_label`),s.$$.dirty[0]&536870912&&r(52,ha=`select trajectory_type, trajectory_label, count(*) as n
from gentriduck_marts.fct_gentrification_trajectory
where
    city_code = 'BER' and area_vintage = 'lor_2021'
    -- #376 review: "usable trajectory" = at least 2 readings (a 'Too few readings' area has none).
    and n_editions >= 2
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
group by trajectory_type, trajectory_label`),s.$$.dirty[1]&7864320&&(pa||!ga?pa||(Et(ha,{noResolve:pa,...rt}),r(53,ga=!0)):Et(ha,{noResolve:pa})),s.$$.dirty[0]&536870912&&r(55,$e=F`select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
group by all
order by snapshot_year`),s.$$.dirty[0]&536870912&&r(56,Bt=`select
    snapshot_year,
    poi_category_h,
    sum(poi_count) as poi_count
from gentriduck_marts.fct_poi_development
where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
group by all
order by snapshot_year`),s.$$.dirty[1]&125829120&&($e||!ya?$e||(Xt(Bt,{noResolve:$e,...Je}),r(57,ya=!0)):Xt(Bt,{noResolve:$e})),s.$$.dirty[0]&536870912&&r(59,Ze=F`-- Latest-year top category here vs. this area's district vs. citywide -- textual context for the
-- stacked bar below (a second stacked bar over the same categories was judged harder to read, not
-- more informative, for a segment-count comparison).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    district_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from district_mix order by poi_count desc limit 1) as district_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`),s.$$.dirty[0]&536870912&&r(60,va=`-- Latest-year top category here vs. this area's district vs. citywide -- textual context for the
-- stacked bar below (a second stacked bar over the same categories was judged harder to read, not
-- more informative, for a segment-count comparison).
with
    area_latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.fct_poi_development
        where city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
    ),
    area_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    district_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    ),
    city_mix as (
        select poi_category_h, sum(poi_count) as poi_count
        from gentriduck_marts.fct_poi_development
        where
            city_code = 'BER' and area_vintage = 'lor_2021'
            and snapshot_year = (select snapshot_year from area_latest)
        group by poi_category_h
    )
select
    (select snapshot_year from area_latest) as snapshot_year,
    (select poi_category_h from area_mix order by poi_count desc limit 1) as area_top_category,
    (select poi_category_h from district_mix order by poi_count desc limit 1) as district_top_category,
    (select poi_category_h from city_mix order by poi_count desc limit 1) as city_top_category`),s.$$.dirty[1]&2013265920&&(Ze||!qe?Ze||(st(va,{noResolve:Ze,...wa}),r(61,qe=!0)):st(va,{noResolve:Ze})),s.$$.dirty[0]&536870912&&r(63,Ye=F`-- #357: the mart now zero-fills domains with no POI (is_zero_filled, oa_domain NULL); the radar
-- keeps only domains with an OA value, as before.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${c.code}'
    and not is_zero_filled
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
order by oa_domain desc`),s.$$.dirty[0]&536870912&&r(64,Ae=`-- #357: the mart now zero-fills domains with no POI (is_zero_filled, oa_domain NULL); the radar
-- keeps only domains with an OA value, as before.
select
    poi_domain_h,
    oa_domain,
    poi_count
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and area_code = '${c.code}'
    and not is_zero_filled
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
order by oa_domain desc`),s.$$.dirty[2]&15&&(Ye||!Tt?Ye||($a(Ae,{noResolve:Ye,...Ua}),r(65,Tt=!0)):$a(Ae,{noResolve:Ye})),s.$$.dirty[0]&536870912&&r(67,ka=F`-- Same domain-grain mart, averaged (unweighted) across every PLR in this area's Bezirk at the same
-- snapshot_year, for the radar's district-context series. #357: zero-filled rows (oa_domain NULL)
-- excluded explicitly; avg() would skip their NULL anyway, so the average is unchanged.
select poi_domain_h, avg(oa_domain) as district_avg_oa_domain
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and not is_zero_filled
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
group by poi_domain_h`),s.$$.dirty[0]&536870912&&r(68,Ra=`-- Same domain-grain mart, averaged (unweighted) across every PLR in this area's Bezirk at the same
-- snapshot_year, for the radar's district-context series. #357: zero-filled rows (oa_domain NULL)
-- excluded explicitly; avg() would skip their NULL anyway, so the average is unchanged.
select poi_domain_h, avg(oa_domain) as district_avg_oa_domain
from gentriduck_marts.mart_poi_offering_advantage_map
where
    city_code = 'BER'
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and methodology_variant = 'faithful'
    and not is_zero_filled
    and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_offering_advantage_map
        where
            city_code = 'BER'
            and area_vintage = 'lor_2021'
            and weight_variant = 'standard'
            and methodology_variant = 'faithful'
            and area_code = '${c.code}'
            and oa_domain is not null
    )
group by poi_domain_h`),s.$$.dirty[2]&240&&(ka||!Le?ka||(ze(Ra,{noResolve:ka,...it}),r(69,Le=!0)):ze(Ra,{noResolve:ka})),s.$$.dirty[0]&536870912&&r(71,Wa=F`select
    dominance_group,
    case dominance_group
        when 'gastronomy_category' then 'Gastronomy (Café / Restaurant / Fast Food)'
        when 'retail_category' then 'Retail (12 categories)'
        when 'entertainment_category' then 'Entertainment (Bar / Nightlife / Culture / Leisure)'
        when 'wellness_curated' then 'Wellness / fitness (curated cross-domain group)'
        else dominance_group
    end as group_label,
    hhi,
    top_share,
    case when is_top_tied then 'Tied (no single leading type)' else top_child end as top_child_label,
    top_child_offering_tier,
    n_children,
    group_stock_local,
    is_thin_base
from gentriduck_marts.mart_poi_dominance
where
    city_code = 'BER'
    -- Defence-in-depth restatement of the source-layer filter (mart_poi_dominance.sql already
    -- filters is_public_safe = true and city_code = 'BER') -- same pattern as the
    -- /methodology-oa-modes original this section relocates from.
    and is_public_safe = true
    -- area_vintage/weight_variant pinned to avoid returning up to 4 rows per business group
    -- (mart_poi_dominance's own grain includes both) -- same current-boundary, unweighted
    -- convention used everywhere else on this site; see pages/berlin/area/bezirk/[code].md's
    -- header comment for the #298 finding this fixes (the pre-relocation /methodology-oa-modes
    -- widget did not filter either, and silently mixed vintages/weightings into one ranking).
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and area_code = '${c.code}'
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_dominance
        where
            city_code = 'BER' and is_public_safe = true and area_code = '${c.code}'
            and area_vintage = 'lor_2021' and weight_variant = 'standard'
    )
order by hhi desc`),s.$$.dirty[0]&536870912&&r(72,xa=`select
    dominance_group,
    case dominance_group
        when 'gastronomy_category' then 'Gastronomy (Café / Restaurant / Fast Food)'
        when 'retail_category' then 'Retail (12 categories)'
        when 'entertainment_category' then 'Entertainment (Bar / Nightlife / Culture / Leisure)'
        when 'wellness_curated' then 'Wellness / fitness (curated cross-domain group)'
        else dominance_group
    end as group_label,
    hhi,
    top_share,
    case when is_top_tied then 'Tied (no single leading type)' else top_child end as top_child_label,
    top_child_offering_tier,
    n_children,
    group_stock_local,
    is_thin_base
from gentriduck_marts.mart_poi_dominance
where
    city_code = 'BER'
    -- Defence-in-depth restatement of the source-layer filter (mart_poi_dominance.sql already
    -- filters is_public_safe = true and city_code = 'BER') -- same pattern as the
    -- /methodology-oa-modes original this section relocates from.
    and is_public_safe = true
    -- area_vintage/weight_variant pinned to avoid returning up to 4 rows per business group
    -- (mart_poi_dominance's own grain includes both) -- same current-boundary, unweighted
    -- convention used everywhere else on this site; see pages/berlin/area/bezirk/[code].md's
    -- header comment for the #298 finding this fixes (the pre-relocation /methodology-oa-modes
    -- widget did not filter either, and silently mixed vintages/weightings into one ranking).
    and area_vintage = 'lor_2021'
    and weight_variant = 'standard'
    and area_code = '${c.code}'
    and snapshot_year = (
        select max(snapshot_year)
        from gentriduck_marts.mart_poi_dominance
        where
            city_code = 'BER' and is_public_safe = true and area_code = '${c.code}'
            and area_vintage = 'lor_2021' and weight_variant = 'standard'
    )
order by hhi desc`),s.$$.dirty[2]&3840&&(Wa||!er?Wa||(St(xa,{noResolve:Wa,...Xe}),r(73,er=!0)):St(xa,{noResolve:Wa})),s.$$.dirty[0]&536870912&&r(75,aa=F`select
    reference_year,
    reference_date,
    residents_total,
    mean_age_years,
    any_indicator_suppressed
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by reference_year desc
limit 1`),s.$$.dirty[0]&536870912&&r(76,_a=`select
    reference_year,
    reference_date,
    residents_total,
    mean_age_years,
    any_indicator_suppressed
from gentriduck_marts.mart_area_demographics
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by reference_year desc
limit 1`),s.$$.dirty[2]&61440&&(aa||!nt?aa||(ja(_a,{noResolve:aa,...ea}),r(77,nt=!0)):ja(_a,{noResolve:aa})),s.$$.dirty[0]&536870912&&r(79,Ie=F`-- One row per indicator: this area vs. its district (Bezirk, already population-weighted by the
-- mart's own rollup) vs. Berlin as a whole (same sum-then-recompute rule, applied here one level
-- further -- display layer only, see header comment). Values pre-formatted as text in SQL (mixed
-- units -- counts, years, shares -- in one comparison column) rather than via a per-column Evidence
-- \`fmt\`, since a single DataTable column can't carry three different numeric formats.
with
    latest as (
        select max(reference_year) as reference_year
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and reference_year = (select reference_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
            and reference_year = (select reference_year from latest)
    ),
    city_row as (
        select
            reference_year,
            sum(residents_total) as residents_total,
            sum(residents_male_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_male_share,
            sum(residents_female_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_female_share,
            sum(age_under18_share * residents_total)
            / nullif(sum(residents_total), 0) as age_under18_share,
            sum(age_18_27_share * residents_total)
            / nullif(sum(residents_total), 0) as age_18_27_share,
            sum(age_27_45_share * residents_total)
            / nullif(sum(residents_total), 0) as age_27_45_share,
            sum(age_45_65_share * residents_total)
            / nullif(sum(residents_total), 0) as age_45_65_share,
            sum(age_65plus_share * residents_total)
            / nullif(sum(residents_total), 0) as age_65plus_share,
            sum(mean_age_years * residents_total)
            / nullif(sum(residents_total), 0) as mean_age_years,
            sum(foreigners_share * residents_total)
            / nullif(sum(residents_total), 0) as foreigners_share,
            sum(migration_background_share * residents_total)
            / nullif(sum(residents_total), 0) as migration_background_share,
            sum(residence_duration_5y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_5y_share,
            sum(residence_duration_10y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_10y_share
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'bezirk'
            and reference_year = (select reference_year from latest)
        group by reference_year
    )
select 1 as sort_order, 'Residents (Einwohner)' as indicator, cast(a.residents_total as varchar) as area_value,
    cast(round(d.residents_total) as varchar) as district_value, cast(round(c.residents_total) as varchar) as city_value
from area_row as a cross join district_row as d cross join city_row as c
union all
select 2, 'Mean age', round(a.mean_age_years, 1) || ' yrs', round(d.mean_age_years, 1) || ' yrs', round(c.mean_age_years, 1) || ' yrs'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 3, 'Female share', round(a.residents_female_share * 100, 1) || '%', round(d.residents_female_share * 100, 1) || '%', round(c.residents_female_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 4, 'Under 18', round(a.age_under18_share * 100, 1) || '%', round(d.age_under18_share * 100, 1) || '%', round(c.age_under18_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 5, '18 to under 27', round(a.age_18_27_share * 100, 1) || '%', round(d.age_18_27_share * 100, 1) || '%', round(c.age_18_27_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 6, '27 to under 45', round(a.age_27_45_share * 100, 1) || '%', round(d.age_27_45_share * 100, 1) || '%', round(c.age_27_45_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 7, '45 to under 65', round(a.age_45_65_share * 100, 1) || '%', round(d.age_45_65_share * 100, 1) || '%', round(c.age_45_65_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 8, '65 and over', round(a.age_65plus_share * 100, 1) || '%', round(d.age_65plus_share * 100, 1) || '%', round(c.age_65plus_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 9, 'Resident 5+ years at address', round(a.residence_duration_5y_share * 100, 1) || '%', round(d.residence_duration_5y_share * 100, 1) || '%', round(c.residence_duration_5y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 10, 'Resident 10+ years at address', round(a.residence_duration_10y_share * 100, 1) || '%', round(d.residence_duration_10y_share * 100, 1) || '%', round(c.residence_duration_10y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 11, 'Foreign-national share', round(a.foreigners_share * 100, 1) || '%', round(d.foreigners_share * 100, 1) || '%', round(c.foreigners_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 12, 'Migration-background share †', round(a.migration_background_share * 100, 1) || '%', round(d.migration_background_share * 100, 1) || '%', round(c.migration_background_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
order by sort_order`),s.$$.dirty[0]&536870912&&r(80,qt=`-- One row per indicator: this area vs. its district (Bezirk, already population-weighted by the
-- mart's own rollup) vs. Berlin as a whole (same sum-then-recompute rule, applied here one level
-- further -- display layer only, see header comment). Values pre-formatted as text in SQL (mixed
-- units -- counts, years, shares -- in one comparison column) rather than via a per-column Evidence
-- \`fmt\`, since a single DataTable column can't carry three different numeric formats.
with
    latest as (
        select max(reference_year) as reference_year
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and reference_year = (select reference_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_demographics
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
            and reference_year = (select reference_year from latest)
    ),
    city_row as (
        select
            reference_year,
            sum(residents_total) as residents_total,
            sum(residents_male_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_male_share,
            sum(residents_female_share * residents_total)
            / nullif(sum(residents_total), 0) as residents_female_share,
            sum(age_under18_share * residents_total)
            / nullif(sum(residents_total), 0) as age_under18_share,
            sum(age_18_27_share * residents_total)
            / nullif(sum(residents_total), 0) as age_18_27_share,
            sum(age_27_45_share * residents_total)
            / nullif(sum(residents_total), 0) as age_27_45_share,
            sum(age_45_65_share * residents_total)
            / nullif(sum(residents_total), 0) as age_45_65_share,
            sum(age_65plus_share * residents_total)
            / nullif(sum(residents_total), 0) as age_65plus_share,
            sum(mean_age_years * residents_total)
            / nullif(sum(residents_total), 0) as mean_age_years,
            sum(foreigners_share * residents_total)
            / nullif(sum(residents_total), 0) as foreigners_share,
            sum(migration_background_share * residents_total)
            / nullif(sum(residents_total), 0) as migration_background_share,
            sum(residence_duration_5y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_5y_share,
            sum(residence_duration_10y_share * residents_total)
            / nullif(sum(residents_total), 0) as residence_duration_10y_share
        from gentriduck_marts.mart_area_demographics
        where city_code = 'BER' and area_level = 'bezirk'
            and reference_year = (select reference_year from latest)
        group by reference_year
    )
select 1 as sort_order, 'Residents (Einwohner)' as indicator, cast(a.residents_total as varchar) as area_value,
    cast(round(d.residents_total) as varchar) as district_value, cast(round(c.residents_total) as varchar) as city_value
from area_row as a cross join district_row as d cross join city_row as c
union all
select 2, 'Mean age', round(a.mean_age_years, 1) || ' yrs', round(d.mean_age_years, 1) || ' yrs', round(c.mean_age_years, 1) || ' yrs'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 3, 'Female share', round(a.residents_female_share * 100, 1) || '%', round(d.residents_female_share * 100, 1) || '%', round(c.residents_female_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 4, 'Under 18', round(a.age_under18_share * 100, 1) || '%', round(d.age_under18_share * 100, 1) || '%', round(c.age_under18_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 5, '18 to under 27', round(a.age_18_27_share * 100, 1) || '%', round(d.age_18_27_share * 100, 1) || '%', round(c.age_18_27_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 6, '27 to under 45', round(a.age_27_45_share * 100, 1) || '%', round(d.age_27_45_share * 100, 1) || '%', round(c.age_27_45_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 7, '45 to under 65', round(a.age_45_65_share * 100, 1) || '%', round(d.age_45_65_share * 100, 1) || '%', round(c.age_45_65_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 8, '65 and over', round(a.age_65plus_share * 100, 1) || '%', round(d.age_65plus_share * 100, 1) || '%', round(c.age_65plus_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 9, 'Resident 5+ years at address', round(a.residence_duration_5y_share * 100, 1) || '%', round(d.residence_duration_5y_share * 100, 1) || '%', round(c.residence_duration_5y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 10, 'Resident 10+ years at address', round(a.residence_duration_10y_share * 100, 1) || '%', round(d.residence_duration_10y_share * 100, 1) || '%', round(c.residence_duration_10y_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 11, 'Foreign-national share', round(a.foreigners_share * 100, 1) || '%', round(d.foreigners_share * 100, 1) || '%', round(c.foreigners_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
union all
select 12, 'Migration-background share †', round(a.migration_background_share * 100, 1) || '%', round(d.migration_background_share * 100, 1) || '%', round(c.migration_background_share * 100, 1) || '%'
from area_row as a cross join district_row as d cross join city_row as c
order by sort_order`),s.$$.dirty[2]&983040&&(Ie||!Ka?Ie||(ar(qt,{noResolve:Ie,...Ea}),r(81,Ka=!0)):ar(qt,{noResolve:Ie})),s.$$.dirty[0]&536870912&&r(83,ke=F`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by snapshot_year desc
limit 1`),s.$$.dirty[0]&536870912&&r(84,zt=`select
    snapshot_year,
    n_schools, n_kindergartens, n_doctors, n_dentists, n_pharmacies, n_supermarkets,
    n_playgrounds, n_transit_stops,
    gastro_poi_count
from gentriduck_marts.mart_area_amenities
where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
order by snapshot_year desc
limit 1`),s.$$.dirty[2]&15728640&&(ke||!ot?ke||(_t(zt,{noResolve:ke,...Ba}),r(85,ot=!0)):_t(zt,{noResolve:ke})),s.$$.dirty[0]&536870912&&r(87,Ta=F`-- One row per infrastructure fact: this area vs. its district (Bezirk, already summed by the
-- mart's own rollup -- extensive counts, no share-weighting needed). Values pre-formatted as text
-- in SQL since some rows are plain integers and the gastro row is a percentage-bearing sentence.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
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
order by sort_order`),s.$$.dirty[0]&536870912&&r(88,ta=`-- One row per infrastructure fact: this area vs. its district (Bezirk, already summed by the
-- mart's own rollup -- extensive counts, no share-weighting needed). Values pre-formatted as text
-- in SQL since some rows are plain integers and the gastro row is a percentage-bearing sentence.
with
    latest as (
        select max(snapshot_year) as snapshot_year
        from gentriduck_marts.mart_area_amenities
        where city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
    ),
    area_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'plr' and area_code = '${c.code}'
            and snapshot_year = (select snapshot_year from latest)
    ),
    district_row as (
        select *
        from gentriduck_marts.mart_area_amenities
        where
            city_code = 'BER' and area_level = 'bezirk'
            and area_code = substr('${c.code}', 1, 2)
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
order by sort_order`),s.$$.dirty[2]&251658240&&(Ta||!Sa?Ta||(Mt(ta,{noResolve:Ta,...Oe}),r(89,Sa=!0)):Mt(ta,{noResolve:Ta})),s.$$.dirty[0]&536870912&&r(91,lt=F`with
    district_rent as (
        select snapshot_year, avg(est_rent_mid) as district_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER' and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_rent as (
        select snapshot_year, avg(est_rent_mid) as city_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER'
        group by snapshot_year
    )
select
    p.snapshot_year,
    p.brw_weighted_avg_eur_m2,
    p.est_rent_mid,
    p.est_rent_low,
    p.est_rent_high,
    d.district_avg_est_rent_mid as "District average (typical)",
    c.city_avg_est_rent_mid as "Berlin average (typical)"
from gentriduck_marts.mart_price_rent_dimension as p
left join district_rent as d on d.snapshot_year = p.snapshot_year
left join city_rent as c on c.snapshot_year = p.snapshot_year
where p.city_code = 'BER' and p.area_code = '${c.code}'
order by p.snapshot_year`),s.$$.dirty[0]&536870912&&r(92,dt=`with
    district_rent as (
        select snapshot_year, avg(est_rent_mid) as district_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER' and substr(area_code, 1, 2) = substr('${c.code}', 1, 2)
        group by snapshot_year
    ),
    city_rent as (
        select snapshot_year, avg(est_rent_mid) as city_avg_est_rent_mid
        from gentriduck_marts.mart_price_rent_dimension
        where city_code = 'BER'
        group by snapshot_year
    )
select
    p.snapshot_year,
    p.brw_weighted_avg_eur_m2,
    p.est_rent_mid,
    p.est_rent_low,
    p.est_rent_high,
    d.district_avg_est_rent_mid as "District average (typical)",
    c.city_avg_est_rent_mid as "Berlin average (typical)"
from gentriduck_marts.mart_price_rent_dimension as p
left join district_rent as d on d.snapshot_year = p.snapshot_year
left join city_rent as c on c.snapshot_year = p.snapshot_year
where p.city_code = 'BER' and p.area_code = '${c.code}'
order by p.snapshot_year`),s.$$.dirty[2]&1879048192|s.$$.dirty[3]&1&&(lt||!tr?lt||(Ht(dt,{noResolve:lt,...Pe}),r(93,tr=!0)):Ht(dt,{noResolve:lt})),s.$$.dirty[0]&536870912&&r(95,Ca=F`-- Name resolved directly in SQL (not a JS-templated string literal) so a source-derived name
-- containing a quote character can never break this query's own SQL syntax.
select
    'plr:' || '${c.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${c.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code = '${c.code}'`),s.$$.dirty[0]&536870912&&r(96,qa=`-- Name resolved directly in SQL (not a JS-templated string literal) so a source-derived name
-- containing a quote character can never break this query's own SQL syntax.
select
    'plr:' || '${c.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${c.code}') as area_name,
    'This area' as role,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'BER' and area_level = 'plr' and area_vintage = 'lor_2021'
  and area_code = '${c.code}'`),s.$$.dirty[3]&30&&(Ca||!Ft?Ca||(za(qa,{noResolve:Ca,...Ne}),r(97,Ft=!0)):za(qa,{noResolve:Ca})),s.$$.dirty[0]&2&&r(10,a=((S=Aa==null?void 0:Aa[0])==null?void 0:S.bezirk_name)??"its district"),s.$$.dirty[0]&1&&r(113,i=((ra=be==null?void 0:be[0])==null?void 0:ra.area_name)??null),s.$$.dirty[3]&1048576&&r(26,o=[{label:"Berlin",href:"/berlin"},{label:"All neighbourhoods",href:"/berlin/area"},{label:i??"Neighbourhood"}]),s.$$.dirty[3]&1048576&&r(25,u=i?`${i} — neighbourhood profile · Berlin`:null),s.$$.dirty[0]&4&&r(112,d=Ia==null?void 0:Ia[0]),s.$$.dirty[3]&524288&&r(11,h=d&&d.status_index!==null&&d.status_index!==void 0),s.$$.dirty[3]&524288&&r(12,w=(d==null?void 0:d.population)!=null&&Number(d.population)===0),s.$$.dirty[0]&6144|s.$$.dirty[3]&524288&&r(106,b=h?`${pt()} is currently ${Va[d.stage]??`classified **${d.stage_label??"No stage on record"}**`} ([what this does and doesn't mean](/methodology)).`:w?`${pt()} is classified as **uninhabited** in Berlin's official population register (no resident population) — the social-status figures on this page do not apply here.`:`${pt()} has **no stage on record**: Berlin's latest social-monitoring edition gives it no status classification, so the social-status figures on this page do not apply here.`),s.$$.dirty[0]&3072|s.$$.dirty[3]&524288&&r(105,v=(()=>{if(!h||d.district_avg_status_index==null||d.city_avg_status_index==null)return"";const L=Number(d.status_index),Q=Number(d.district_avg_status_index),Kt=Number(d.city_avg_status_index),ht=(Ue,At)=>Ue<At-.1?"less deprived than":Ue>At+.1?"more deprived than":"about the same as";return`Its social status is currently ${ht(L,Q)} the ${a} average, and ${ht(L,Kt)} Berlin as a whole.`})()),s.$$.dirty[0]&128&&r(110,z=Array.isArray(ba)?ba:Array.from(ba??[])),s.$$.dirty[3]&131072&&r(111,$=z.filter(L=>Number(L.poi_count||0)>=Oi)),s.$$.dirty[3]&262144&&r(109,P=[...$].sort((L,Q)=>Number(Q.oa_domain)-Number(L.oa_domain)).filter(L=>Number(L.oa_domain)>=1.15).slice(0,2)),s.$$.dirty[3]&196608&&r(104,W=(()=>{if(z.length===0)return"Too few mapped places (shops, cafés, and other points of interest) are recorded here yet to describe a commercial mix.";if(P.length===0)return"Its commercial mix — the shops, cafés, and other mapped places here — doesn't lean strongly toward any particular kind, compared to Berlin as a whole.";const L=P.map(Kt=>Kt.poi_domain_h);return`Its commercial mix leans toward ${L.length===1?L[0]:`${L[0]} and ${L[1]}`} — both make up a larger share of the local mix here than they do citywide (see the Offering Advantage profile below).`})()),s.$$.dirty[0]&8&&r(107,H=ft==null?void 0:ft[0]),s.$$.dirty[0]&16&&r(108,we=Array.isArray(na)?na:Array.from(na??[])),s.$$.dirty[0]&1024|s.$$.dirty[3]&49152&&r(103,J=(()=>{if(!H||H.n_editions==null)return"No multi-edition trajectory is available yet for this area.";if(H.n_editions<=1)return"Only one social-status reading is on record for this area so far, so its pace of change can't be assessed yet.";const L=H.status_delta!=null?Math.abs(Number(H.status_delta)):null,Q={improving:"moved to a higher-status class",declining:"moved to a lower-status class","stable-established":"stayed at middle or high status","persistently-deprived":"stayed at low or very low status",mixed:"shown no clear direction"}[H.trajectory_type]??"shown an unclassified pattern",ht=!(H.trajectory_type==="improving"||H.trajectory_type==="declining")||L==null?"":L===1?", by one status class":`, by ${L} status classes`;let Ue=`Across the ${H.first_edition}–${H.last_edition} editions on record, it has ${Q}${ht} (trajectory confidence: ${H.trajectory_confidence}).`;const At=we.reduce((Na,fr)=>Na+Number(fr.n||0),0),Vt=we.find(Na=>Na.trajectory_label===H.trajectory_label);return At-1>0&&Vt&&(Ue+=` ${Number(Vt.n)-1} of ${At-1} other areas in ${a} with a usable trajectory show the same "${H.trajectory_label}" trajectory.`),Ue})()),s.$$.dirty[3]&15360&&r(24,N=[b,v,W,J].filter(Boolean).map(ur)),s.$$.dirty[0]&32&&r(102,A=Array.isArray(Pa)?Pa:Array.from(Pa??[])),s.$$.dirty[3]&512&&r(23,I=Array.from(A.reduce((L,Q)=>(L.set(Q.poi_category_h,(L.get(Q.poi_category_h)||0)+Number(Q.poi_count||0)),L),new Map)).sort((L,Q)=>Q[1]-L[1]).map(([L])=>L)),s.$$.dirty[0]&64&&r(22,vt=ge==null?void 0:ge[0]),s.$$.dirty[0]&128&&r(101,Ha=Array.isArray(ba)?ba:Array.from(ba??[])),s.$$.dirty[0]&256&&r(100,Me=new Map((Array.isArray(Qa)?Qa:Array.from(Qa??[])).map(L=>[L.poi_domain_h,Number(L.district_avg_oa_domain)]))),s.$$.dirty[3]&384&&r(9,Be=Ha.map(L=>{const Q=Me.get(L.poi_domain_h);return{domain:L.poi_domain_h,pct:(Number(L.oa_domain)-1)*100,districtPct:Q!=null&&!Number.isNaN(Q)?(Q-1)*100:null,lowBase:Number(L.poi_count||0)<qr,poiCount:L.poi_count}})),s.$$.dirty[0]&512&&r(99,mt=Math.max(100,...Be.map(L=>L.pct),...Be.map(L=>L.districtPct??0))*1.1),s.$$.dirty[0]&512|s.$$.dirty[3]&64&&r(98,bt=Be.map(L=>({name:L.lowBase?`${L.domain} †`:L.domain,max:mt,min:rr}))),s.$$.dirty[0]&1536|s.$$.dirty[3]&32&&r(21,Zt={tooltip:{},radar:{indicator:bt,splitNumber:4,axisName:{fontSize:10}},series:[{type:"radar",data:[{value:Be.map(L=>L.pct),name:pt(),areaStyle:{opacity:.15}},{value:Be.map(L=>L.districtPct),name:`${a} average`,lineStyle:{type:"solid",width:1},areaStyle:{opacity:0},symbol:"none"},{value:Be.map(()=>0),name:"Citywide baseline (0% = Berlin average)",lineStyle:{type:"dashed",width:1},areaStyle:{opacity:0},symbol:"none"}]}]})},[be,Aa,Ia,ft,na,Pa,ge,ba,Qa,Be,a,h,w,Yt,oa,Ct,Lt,Nt,Dt,la,La,Zt,vt,I,N,u,o,We,p,c,Te,Xa,et,at,Z,Ke,Ve,da,Ce,ca,sa,Oa,He,ma,Ge,xt,tt,ua,Fe,jt,rt,pa,ha,ga,Je,$e,Bt,ya,wa,Ze,va,qe,Ua,Ye,Ae,Tt,it,ka,Ra,Le,Xe,Wa,xa,er,ea,aa,_a,nt,Ea,Ie,qt,Ka,Ba,ke,zt,ot,Oe,Ta,ta,Sa,Pe,lt,dt,tr,Ne,Ca,qa,Ft,bt,mt,Me,Ha,A,J,W,v,b,H,we,P,z,$,d,i,ut]}class fn extends Ps{constructor(t){super(),Us(this,t,Ui,Ii,zs,{data:27},null,[-1,-1,-1,-1,-1])}}export{fn as component};
