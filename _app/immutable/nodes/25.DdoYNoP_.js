import{s as Ft,d as n,i as l,a as Pa,b as h,c as m,h as At,e as w,f as Ua,k as S,l as u,m as k,n as Ht,o as It,p as Dt,q as Bt,r as Pt,u as ye,g as Ka,j as xe,t as Te,v as Et,H as Nt}from"../chunks/scheduler.wXRIqz25.js";import{S as Ut,i as Ot,d as $,t as y,a as _,c as Ce,m as j,b as x,e as T,g as Ee}from"../chunks/index.uz5rP6Z2.js";import{A as zt,P as Wt}from"../chunks/PageTitle.B5TEl8EZ.js";import{A as Qt}from"../chunks/AreaDrilldownMap.lxMJWjpo.js";import{F as Jt}from"../chunks/FooterNav.REYSnvqk.js";import{H as Yt}from"../chunks/HamburgTrajectoryNote.CKKLYyeu.js";import{H as Xt}from"../chunks/Hero.C0o6T8tj.js";import{N as Ha}from"../chunks/NotYetPublished.DBZHY5V6.js";import{S as Vt}from"../chunks/StageNumberLegend.DOZy85Oa.js";import{T as Kt}from"../chunks/TrajectoryLegend.CSrRD1j4.js";import{D as Zt,C as er}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{b as $a,w as ar}from"../chunks/entry.D70xqLjQ.js";import{A as Za}from"../chunks/Alert.B8qUuXfp.js";import{e as tr,s as rr,Q as ca,p as ir,a as $t,r as jt,C as sr}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as W}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as nr}from"../chunks/stores.B9edxtqY.js";import{Q as da}from"../chunks/QueryViewer.JI7xtbep.js";import{B as Va}from"../chunks/BarChart.m9qzGDhR.js";import{p as or}from"../chunks/profile.BW8tN6E9.js";function lr(s){var o;let t,r=(v.title??((o=v.og)==null?void 0:o.title))+"",a;return{c(){t=k("h1"),a=Te(r),this.h()},l(c){t=w(c,"H1",{class:!0});var b=Ka(t);a=xe(b,r),b.forEach(n),this.h()},h(){h(t,"class","title")},m(c,b){l(c,t,b),Pa(t,a)},p:ye,d(c){c&&n(t)}}}function cr(s){return{c(){this.h()},l(t){this.h()},h(){document.title="Evidence"},m:ye,p:ye,d:ye}}function dr(s){var b;let t,r,a,o,c;return document.title=t=v.title??((b=v.og)==null?void 0:b.title),{c(){r=u(),a=k("meta"),o=u(),c=k("meta"),this.h()},l(g){r=m(g),a=w(g,"META",{property:!0,content:!0}),o=m(g),c=w(g,"META",{name:!0,content:!0}),this.h()},h(){var g,p;h(a,"property","og:title"),h(a,"content",((g=v.og)==null?void 0:g.title)??v.title),h(c,"name","twitter:title"),h(c,"content",((p=v.og)==null?void 0:p.title)??v.title)},m(g,p){l(g,r,p),l(g,a,p),l(g,o,p),l(g,c,p)},p(g,p){var M;p&0&&t!==(t=v.title??((M=v.og)==null?void 0:M.title))&&(document.title=t)},d(g){g&&(n(r),n(a),n(o),n(c))}}}function _r(s){var c,b;let t,r,a=(v.description||((c=v.og)==null?void 0:c.description))&&mr(),o=((b=v.og)==null?void 0:b.image)&&ur();return{c(){a&&a.c(),t=u(),o&&o.c(),r=Ua()},l(g){a&&a.l(g),t=m(g),o&&o.l(g),r=Ua()},m(g,p){a&&a.m(g,p),l(g,t,p),o&&o.m(g,p),l(g,r,p)},p(g,p){var M,z;(v.description||(M=v.og)!=null&&M.description)&&a.p(g,p),(z=v.og)!=null&&z.image&&o.p(g,p)},d(g){g&&(n(t),n(r)),a&&a.d(g),o&&o.d(g)}}}function mr(s){let t,r,a,o,c;return{c(){t=k("meta"),r=u(),a=k("meta"),o=u(),c=k("meta"),this.h()},l(b){t=w(b,"META",{name:!0,content:!0}),r=m(b),a=w(b,"META",{property:!0,content:!0}),o=m(b),c=w(b,"META",{name:!0,content:!0}),this.h()},h(){var b,g,p;h(t,"name","description"),h(t,"content",v.description??((b=v.og)==null?void 0:b.description)),h(a,"property","og:description"),h(a,"content",((g=v.og)==null?void 0:g.description)??v.description),h(c,"name","twitter:description"),h(c,"content",((p=v.og)==null?void 0:p.description)??v.description)},m(b,g){l(b,t,g),l(b,r,g),l(b,a,g),l(b,o,g),l(b,c,g)},p:ye,d(b){b&&(n(t),n(r),n(a),n(o),n(c))}}}function ur(s){let t,r,a;return{c(){t=k("meta"),r=u(),a=k("meta"),this.h()},l(o){t=w(o,"META",{property:!0,content:!0}),r=m(o),a=w(o,"META",{name:!0,content:!0}),this.h()},h(){var o,c;h(t,"property","og:image"),h(t,"content",$t((o=v.og)==null?void 0:o.image)),h(a,"name","twitter:image"),h(a,"content",$t((c=v.og)==null?void 0:c.image))},m(o,c){l(o,t,c),l(o,r,c),l(o,a,c)},p:ye,d(o){o&&(n(t),n(r),n(a))}}}function xt(s){let t,r;return t=new da({props:{queryID:"district_name",queryResult:s[0]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&1&&(c.queryResult=a[0]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Tt(s){let t,r;return t=new da({props:{queryID:"children",queryResult:s[3]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&8&&(c.queryResult=a[3]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function St(s){let t,r;return t=new da({props:{queryID:"stage_mix",queryResult:s[4]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&16&&(c.queryResult=a[4]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Mt(s){let t,r;return t=new da({props:{queryID:"stage_mix_summary",queryResult:s[1]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&2&&(c.queryResult=a[1]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function gr(s){let t,r,a="counts and sums",o,c,b="methodology page",g;return{c(){t=Te("Figures on this page are "),r=k("b"),r.textContent=a,o=Te(` over this district's statistische Gebiete —
  never a separately re-scored index. See the `),c=k("a"),c.textContent=b,g=Te(` for why
  coarse-grain areas are not re-scored, and any Gebiet's own page (via the Stadtteile listed
  further down) for its stage and trajectory.`),this.h()},l(p){t=xe(p,"Figures on this page are "),r=w(p,"B",{"data-svelte-h":!0}),S(r)!=="svelte-1143tv"&&(r.textContent=a),o=xe(p,` over this district's statistische Gebiete —
  never a separately re-scored index. See the `),c=w(p,"A",{href:!0,"data-svelte-h":!0}),S(c)!=="svelte-1l2pw3"&&(c.textContent=b),g=xe(p,` for why
  coarse-grain areas are not re-scored, and any Gebiet's own page (via the Stadtteile listed
  further down) for its stage and trajectory.`),this.h()},h(){h(c,"href","/gentriduck/methodology")},m(p,M){l(p,t,M),l(p,r,M),l(p,o,M),l(p,c,M),l(p,g,M)},p:ye,d(p){p&&(n(t),n(r),n(o),n(c),n(g))}}}function fr(s){let t,r;return t=new Za({props:{status:"warning",$$slots:{default:[pr]},$$scope:{ctx:s}}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[2]&64&&(c.$$scope={dirty:o,ctx:a}),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function hr(s){let t,r;return{c(){t=k("p"),r=new Nt(!1),this.h()},l(a){t=w(a,"P",{});var o=Ka(t);r=Et(o,!1),o.forEach(n),this.h()},h(){r.a=null},m(a,o){l(a,t,o),r.m(s[9],t)},p(a,o){o[0]&512&&r.p(a[9])},i:ye,o:ye,d(a){a&&n(t)}}}function pr(s){let t;return{c(){t=Te("No Gebiet stage data available for this district.")},l(r){t=xe(r,"No Gebiet stage data available for this district.")},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function Gt(s){let t,r;return t=new da({props:{queryID:"trajectory_mix",queryResult:s[5]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&32&&(c.queryResult=a[5]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function qt(s){let t,r;return t=new da({props:{queryID:"trajectory_mix_summary",queryResult:s[2]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&4&&(c.queryResult=a[2]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function yr(s){let t,r;return t=new Za({props:{status:"warning",$$slots:{default:[vr]},$$scope:{ctx:s}}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[2]&64&&(c.$$scope={dirty:o,ctx:a}),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function br(s){let t,r;return{c(){t=k("p"),r=new Nt(!1),this.h()},l(a){t=w(a,"P",{});var o=Ka(t);r=Et(o,!1),o.forEach(n),this.h()},h(){r.a=null},m(a,o){l(a,t,o),r.m(s[8],t)},p(a,o){o[0]&256&&r.p(a[8])},i:ye,o:ye,d(a){a&&n(t)}}}function vr(s){let t;return{c(){t=Te("No Gebiet in this district has at least two Sozialmonitoring readings within the 2019–2025 window, so there is no trajectory to summarise.")},l(r){t=xe(r,"No Gebiet in this district has at least two Sozialmonitoring readings within the 2019–2025 window, so there is no trajectory to summarise.")},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function Lt(s){let t,r;return t=new da({props:{queryID:"poi_mix",queryResult:s[6]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&64&&(c.queryResult=a[6]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function wr(s){let t;return{c(){t=Te(`The roll-up is computed for Hamburg in the data layer, but the site's data source keeps only
  Berlin's rows, and the scale-sensitivity (MAUP) disclosure that must accompany a roll-up has only
  been checked for Berlin. Each Gebiet's own Offering Advantage profile is on its page.`)},l(r){t=xe(r,`The roll-up is computed for Hamburg in the data layer, but the site's data source keeps only
  Berlin's rows, and the scale-sensitivity (MAUP) disclosure that must accompany a roll-up has only
  been checked for Berlin. Each Gebiet's own Offering Advantage profile is on its page.`)},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function kr(s){let t;return{c(){t=Te(`The underlying mart carries Hamburg rows, but the site's data source deliberately restricts it to
  Berlin, and no sign-off has yet reviewed a Hamburg public view of it.`)},l(r){t=xe(r,`The underlying mart carries Hamburg rows, but the site's data source deliberately restricts it to
  Berlin, and no sign-off has yet reviewed a Hamburg public view of it.`)},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function Hr(s){let t;return{c(){t=Te(`Hamburg's population-register figures do exist at district level, but the Hamburg demographics
  sign-off (#313) sets conditions for a Hamburg web page of its own (wording, no ranking, how merged
  Stadtteile and missing values are explained), and that page has not been built or reviewed yet.`)},l(r){t=xe(r,`Hamburg's population-register figures do exist at district level, but the Hamburg demographics
  sign-off (#313) sets conditions for a Hamburg web page of its own (wording, no ranking, how merged
  Stadtteile and missing values are explained), and that page has not been built or reviewed yet.`)},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function $r(s){let t;return{c(){t=Te(`This district's totals already appear as the comparison column on each of its Stadtteil and
  Gebiet pages. Berlin's district pages have no amenities section either; a district-level version
  would be new reader-facing copy, which the amenities sign-off asks to have re-checked first.`)},l(r){t=xe(r,`This district's totals already appear as the comparison column on each of its Stadtteil and
  Gebiet pages. Berlin's district pages have no amenities section either; a district-level version
  would be new reader-facing copy, which the amenities sign-off asks to have re-checked first.`)},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function jr(s){let t;return{c(){t=Te(`Hamburg has no land-value (Bodenrichtwert) series on this site. Its rent signal is narrower in kind
  than Berlin's (Wohnlage tier composition plus a modelled Mietenspiegel rent, at Stadtteil level,
  current state only), and its sign-off (#303) requires a Hamburg-specific methodology disclosure
  before any of it is shown publicly — that has not been done yet.`)},l(r){t=xe(r,`Hamburg has no land-value (Bodenrichtwert) series on this site. Its rent signal is narrower in kind
  than Berlin's (Wohnlage tier composition plus a modelled Mietenspiegel rent, at Stadtteil level,
  current state only), and its sign-off (#303) requires a Hamburg-specific methodology disclosure
  before any of it is shown publicly — that has not been done yet.`)},m(r,a){l(r,t,a)},d(r){r&&n(t)}}}function Ct(s){let t,r;return t=new da({props:{queryID:"minimap_areas",queryResult:s[7]}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p(a,o){const c={};o[0]&128&&(c.queryResult=a[7]),t.$set(c)},i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function xr(s){let t,r;return t=new er({props:{id:"stadtteil_name",title:"Stadtteil"}}),{c(){T(t.$$.fragment)},l(a){x(t.$$.fragment,a)},m(a,o){j(t,a,o),r=!0},p:ye,i(a){r||(_(t.$$.fragment,a),r=!0)},o(a){y(t.$$.fragment,a),r=!1},d(a){$(t,a)}}}function Tr(s){var ut;let t,r,a,o,c,b,g,p,M,z,Ue,K,d,be,_a,ve,ja=`<a href="/gentriduck/hamburg/area/district" class="markdown">All districts</a> · <a href="/gentriduck/hamburg/area" class="markdown">all Gebiete</a> ·
<a href="/gentriduck/hamburg/area-detail" class="markdown">district browse</a>`,J,f,ie,P,Oe='<a href="#social-status--trajectory">Social status &amp; trajectory</a>',we,se,ga=`Every statistisches Gebiet in this district is individually classified into one of six
gentrification stages from Hamburg&#39;s own Sozialmonitoring (see <a href="/gentriduck/methodology" class="markdown">methodology</a>). This
page reports the <strong class="markdown">distribution</strong> of those Gebiet-level stages — never a single re-scored index
value for the district itself (same rule as Berlin&#39;s district pages;
<code class="markdown">docs/epic-i/I-coarse-index-geo-decision.md</code>). Hamburg&#39;s stages are <strong class="markdown">not directly equivalent</strong> to
same-named Berlin stages (Hamburg&#39;s Dynamik window is 3 years, Berlin&#39;s 2;
<a href="/gentriduck/methodology" class="markdown">methodology §6</a>).`,ne,G,B,Se,oe,ze,Q,le,Y,fa=`Which Gebiete belong to this district comes from its Stadtteile (a source-provided attribute) and,
one level down, the Gebiet code (a Gebiet's Stadtteil number is its code without its last three
digits; #374).`,We,Z,Me='<a href="#trajectory-mix-20192025">Trajectory mix, 2019–2025</a>',ce,ee,ke,Ge,qe,q,L,de,_e,Qe,He,me,U,Je='<a href="#commercial-mix--offering-advantage">Commercial mix &amp; Offering Advantage</a>',$e,ae,ha='<a href="#mapped-places">Mapped places</a>',ue,X,V,Ye,ge,pa=`These are OpenStreetMap-derived counts; OSM coverage is not spatially neutral (poorer or peripheral
areas tend to be less thoroughly mapped, Haklay 2010), so a low count can be a coverage gap rather
than a real absence. See the <a href="/gentriduck/hamburg/poi-map" class="markdown">Hamburg POI map</a> for the per-Gebiet picture.`,fe,O,Xe='<a href="#offering-advantage-across-the-area-hierarchy">Offering Advantage across the area hierarchy</a>',Ve,he,Ke,je,H='<a href="#within-group-dominance">Within-group dominance</a>',pe,te,Le,re,ma='<a href="#people--structure">People &amp; structure</a>',ya,Ze,xa,Ne,et='<a href="#amenities--everyday-infrastructure">Amenities &amp; everyday infrastructure</a>',Ta,ea,Sa,Re,at='<a href="#land-value--estimated-rent">Land value &amp; estimated rent</a>',Ma,aa,Ga,Fe,tt='<a href="#where-this-area-sits">Where this area sits</a>',qa,ba,ta,La,Ae,rt='<a href="#stadtteile-in-this-district">Stadtteile in this district</a>',Ca,ra,Ea,ia,it=`This table comes from <code>mart_area_hierarchy</code> (#302), a thin pass-through of Hamburg&#39;s
source-provided district attribute on its Stadtteil geodata — published without re-deciding it.`,Na,Ie,st='<a href="#honest-caveats">Honest caveats</a>',Ra,sa,nt=`<li class="markdown"><strong class="markdown">District figures are counts and sums of its Gebiete, never a re-scored index</strong> — and this grain
will never show a single gentrification-index value, per the same ruling that governs Berlin&#39;s
district pages (<code class="markdown">docs/epic-i/I-coarse-index-geo-decision.md</code>, DECLINE).</li> <li class="markdown"><strong class="markdown">Hamburg&#39;s stages are not directly equivalent to same-named Berlin stages</strong> — Hamburg&#39;s Dynamik
window is 3 years, Berlin&#39;s 2 (<a href="/gentriduck/methodology" class="markdown">methodology §6</a>, points 1 and 4).</li> <li class="markdown"><strong class="markdown">The trajectory mix describes a recent ~6-year (2019–2025) window</strong>, not full history, and is a
<strong class="markdown">status-only classification</strong>, never a displacement verdict.</li> <li class="markdown"><strong class="markdown">Mapped-place counts come from OpenStreetMap</strong>, whose coverage varies by area and grew over time.</li> <li class="markdown"><strong class="markdown">Some Berlin sections are not shown for Hamburg</strong> — each with its reason in its own section
above. See the <a href="/gentriduck/hamburg" class="markdown">Hamburg data hub</a> for the full inventory and
<a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources §6</a> for how Hamburg&#39;s data differs from Berlin&#39;s.</li>`,Fa,De,ot='<a href="#further-reading">Further reading</a>',Aa,na,lt=`See the <a href="/gentriduck/hamburg" class="markdown">Hamburg data hub</a> for what&#39;s published today, <a href="/gentriduck/hamburg/maps" class="markdown">Hamburg&#39;s map</a>
(switch the area level to Bezirk for this district&#39;s stage mix on the map),
<a href="/gentriduck/hamburg/area-detail" class="markdown">browse by district</a> for this district&#39;s Gebiete ordered by stage, or
<a href="/gentriduck/reference/area-hierarchy" class="markdown">the area-hierarchy reference</a> for how Hamburg&#39;s small-area geography is
structured.`,Ia,va,Da,ua,Ba,Be=typeof v<"u"&&(v.title||((ut=v.og)==null?void 0:ut.title))&&v.hide_title!==!0&&lr();function Rt(e,i){var ka;return typeof v<"u"&&(v.title||(ka=v.og)!=null&&ka.title)?dr:cr}let wa=Rt()(s),Pe=typeof v=="object"&&_r(),C=s[0]&&xt(s),E=s[3]&&Tt(s),N=s[4]&&St(s),R=s[1]&&Mt(s);z=new zt({props:{crumbs:s[11]}}),K=new Wt({props:{title:s[10]}}),be=new Xt({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence",title:(s[0][0]?s[0][0].area_name:"District")+" — district profile",lede:"Neighbourhood-stage mix, trajectory mix, and commercial mix for this district, counted from its constituent statistische Gebiete — never a re-scored index at this grain."}}),f=new Za({props:{status:"info",$$slots:{default:[gr]},$$scope:{ctx:s}}});const ct=[hr,fr],oa=[];function dt(e,i){return e[9]?0:1}G=dt(s),B=oa[G]=ct[G](s),oe=new Va({props:{data:s[4],x:"stage",y:"n_areas",title:"Gebiete by current stage, "+(s[0][0]?s[0][0].area_name:"this district"),swapXY:"true",sort:"false",chartAreaHeight:"300",echartsOptions:{yAxis:{axisLabel:{width:130,overflow:"break",interval:0,hideOverlap:!1}},grid:{left:16,containLabel:!0}},emptySet:"warn",emptyMessage:"No Gebiet stage data for this district."}}),Q=new Vt({}),ee=new Yt({props:{subject:"each Gebiet"}});let F=s[5]&&Gt(s),A=s[2]&&qt(s);const _t=[br,yr],la=[];function mt(e,i){return e[8]?0:1}q=mt(s),L=la[q]=_t[q](s),_e=new Va({props:{data:s[5],x:"trajectory_label",y:"n_areas",title:"Gebiete by trajectory classification, 2019–2025 ("+(s[0][0]?s[0][0].area_name:"this district")+")",swapXY:"true",chartAreaHeight:"260",echartsOptions:s[12],emptySet:"warn",emptyMessage:"No Gebiet trajectory data for this district."}}),He=new Kt({});let I=s[6]&&Lt(s);V=new Va({props:{data:s[6],x:"poi_category_h",y:"poi_count",title:"Mapped places by category (latest snapshot), "+(s[0][0]?s[0][0].area_name:"this district"),swapXY:"true",emptySet:"warn",emptyMessage:"No mapped places recorded for this district."}}),he=new Ha({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"This district's Offering Advantage roll-up (Berlin's district pages show one per domain)",$$slots:{default:[wr]},$$scope:{ctx:s}}}),te=new Ha({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"Within-group dominance for this district's Gebiete",$$slots:{default:[kr]},$$scope:{ctx:s}}}),Ze=new Ha({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"Population and composition sums for this district",$$slots:{default:[Hr]},$$scope:{ctx:s}}}),ea=new Ha({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"An amenities table for the district as a whole",$$slots:{default:[$r]},$$scope:{ctx:s}}}),aa=new Ha({props:{cityLabel:"Hamburg",cityHub:"/hamburg",what:"Land value and estimated rent for this district",$$slots:{default:[jr]},$$scope:{ctx:s}}});let D=s[7]&&Ct(s);return ta=new Qt({props:{data:s[7],geoJsonUrl:`${$a}/geo/district_subarea_l1_drilldown.geojson`,title:(s[0][0]?s[0][0].area_name:"This district")+" and its Stadtteile"}}),ra=new Zt({props:{data:s[3],rows:"25",link:"stadtteil_link",emptySet:"warn",emptyMessage:"No constituent Stadtteile found for this district.",$$slots:{default:[xr]},$$scope:{ctx:s}}}),ua=new Jt({}),{c(){Be&&Be.c(),t=u(),wa.c(),r=k("meta"),a=k("meta"),Pe&&Pe.c(),o=Ua(),c=u(),C&&C.c(),b=u(),E&&E.c(),g=u(),N&&N.c(),p=u(),R&&R.c(),M=u(),T(z.$$.fragment),Ue=u(),T(K.$$.fragment),d=u(),T(be.$$.fragment),_a=u(),ve=k("p"),ve.innerHTML=ja,J=u(),T(f.$$.fragment),ie=u(),P=k("h2"),P.innerHTML=Oe,we=u(),se=k("p"),se.innerHTML=ga,ne=u(),B.c(),Se=u(),T(oe.$$.fragment),ze=u(),T(Q.$$.fragment),le=u(),Y=k("p"),Y.textContent=fa,We=u(),Z=k("h3"),Z.innerHTML=Me,ce=u(),T(ee.$$.fragment),ke=u(),F&&F.c(),Ge=u(),A&&A.c(),qe=u(),L.c(),de=u(),T(_e.$$.fragment),Qe=u(),T(He.$$.fragment),me=u(),U=k("h2"),U.innerHTML=Je,$e=u(),ae=k("h3"),ae.innerHTML=ha,ue=u(),I&&I.c(),X=u(),T(V.$$.fragment),Ye=u(),ge=k("p"),ge.innerHTML=pa,fe=u(),O=k("h3"),O.innerHTML=Xe,Ve=u(),T(he.$$.fragment),Ke=u(),je=k("h2"),je.innerHTML=H,pe=u(),T(te.$$.fragment),Le=u(),re=k("h2"),re.innerHTML=ma,ya=u(),T(Ze.$$.fragment),xa=u(),Ne=k("h2"),Ne.innerHTML=et,Ta=u(),T(ea.$$.fragment),Sa=u(),Re=k("h2"),Re.innerHTML=at,Ma=u(),T(aa.$$.fragment),Ga=u(),Fe=k("h2"),Fe.innerHTML=tt,qa=u(),D&&D.c(),ba=u(),T(ta.$$.fragment),La=u(),Ae=k("h3"),Ae.innerHTML=rt,Ca=u(),T(ra.$$.fragment),Ea=u(),ia=k("p"),ia.innerHTML=it,Na=u(),Ie=k("h2"),Ie.innerHTML=st,Ra=u(),sa=k("ul"),sa.innerHTML=nt,Fa=u(),De=k("h2"),De.innerHTML=ot,Aa=u(),na=k("p"),na.innerHTML=lt,Ia=u(),va=k("hr"),Da=u(),T(ua.$$.fragment),this.h()},l(e){Be&&Be.l(e),t=m(e);const i=At("svelte-2igo1p",document.head);wa.l(i),r=w(i,"META",{name:!0,content:!0}),a=w(i,"META",{name:!0,content:!0}),Pe&&Pe.l(i),o=Ua(),i.forEach(n),c=m(e),C&&C.l(e),b=m(e),E&&E.l(e),g=m(e),N&&N.l(e),p=m(e),R&&R.l(e),M=m(e),x(z.$$.fragment,e),Ue=m(e),x(K.$$.fragment,e),d=m(e),x(be.$$.fragment,e),_a=m(e),ve=w(e,"P",{class:!0,"data-svelte-h":!0}),S(ve)!=="svelte-16m0l3c"&&(ve.innerHTML=ja),J=m(e),x(f.$$.fragment,e),ie=m(e),P=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(P)!=="svelte-14f17uo"&&(P.innerHTML=Oe),we=m(e),se=w(e,"P",{class:!0,"data-svelte-h":!0}),S(se)!=="svelte-12v8cww"&&(se.innerHTML=ga),ne=m(e),B.l(e),Se=m(e),x(oe.$$.fragment,e),ze=m(e),x(Q.$$.fragment,e),le=m(e),Y=w(e,"P",{class:!0,"data-svelte-h":!0}),S(Y)!=="svelte-ap9zi4"&&(Y.textContent=fa),We=m(e),Z=w(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),S(Z)!=="svelte-1mar2ld"&&(Z.innerHTML=Me),ce=m(e),x(ee.$$.fragment,e),ke=m(e),F&&F.l(e),Ge=m(e),A&&A.l(e),qe=m(e),L.l(e),de=m(e),x(_e.$$.fragment,e),Qe=m(e),x(He.$$.fragment,e),me=m(e),U=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(U)!=="svelte-1i9w9pn"&&(U.innerHTML=Je),$e=m(e),ae=w(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),S(ae)!=="svelte-3hvew3"&&(ae.innerHTML=ha),ue=m(e),I&&I.l(e),X=m(e),x(V.$$.fragment,e),Ye=m(e),ge=w(e,"P",{class:!0,"data-svelte-h":!0}),S(ge)!=="svelte-bgis0r"&&(ge.innerHTML=pa),fe=m(e),O=w(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),S(O)!=="svelte-5mc7pd"&&(O.innerHTML=Xe),Ve=m(e),x(he.$$.fragment,e),Ke=m(e),je=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(je)!=="svelte-4kb45v"&&(je.innerHTML=H),pe=m(e),x(te.$$.fragment,e),Le=m(e),re=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(re)!=="svelte-1mdzqzc"&&(re.innerHTML=ma),ya=m(e),x(Ze.$$.fragment,e),xa=m(e),Ne=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(Ne)!=="svelte-12k6lqd"&&(Ne.innerHTML=et),Ta=m(e),x(ea.$$.fragment,e),Sa=m(e),Re=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(Re)!=="svelte-13a10dj"&&(Re.innerHTML=at),Ma=m(e),x(aa.$$.fragment,e),Ga=m(e),Fe=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(Fe)!=="svelte-60cjj9"&&(Fe.innerHTML=tt),qa=m(e),D&&D.l(e),ba=m(e),x(ta.$$.fragment,e),La=m(e),Ae=w(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),S(Ae)!=="svelte-scaxt8"&&(Ae.innerHTML=rt),Ca=m(e),x(ra.$$.fragment,e),Ea=m(e),ia=w(e,"P",{class:!0,"data-svelte-h":!0}),S(ia)!=="svelte-31o8ui"&&(ia.innerHTML=it),Na=m(e),Ie=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(Ie)!=="svelte-ad0syq"&&(Ie.innerHTML=st),Ra=m(e),sa=w(e,"UL",{class:!0,"data-svelte-h":!0}),S(sa)!=="svelte-8ltyej"&&(sa.innerHTML=nt),Fa=m(e),De=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),S(De)!=="svelte-oimjns"&&(De.innerHTML=ot),Aa=m(e),na=w(e,"P",{class:!0,"data-svelte-h":!0}),S(na)!=="svelte-15bq7e6"&&(na.innerHTML=lt),Ia=m(e),va=w(e,"HR",{class:!0}),Da=m(e),x(ua.$$.fragment,e),this.h()},h(){h(r,"name","twitter:card"),h(r,"content","summary_large_image"),h(a,"name","twitter:site"),h(a,"content","@evidence_dev"),h(ve,"class","markdown"),h(P,"class","markdown"),h(P,"id","social-status--trajectory"),h(se,"class","markdown"),h(Y,"class","markdown"),h(Z,"class","markdown"),h(Z,"id","trajectory-mix-20192025"),h(U,"class","markdown"),h(U,"id","commercial-mix--offering-advantage"),h(ae,"class","markdown"),h(ae,"id","mapped-places"),h(ge,"class","markdown"),h(O,"class","markdown"),h(O,"id","offering-advantage-across-the-area-hierarchy"),h(je,"class","markdown"),h(je,"id","within-group-dominance"),h(re,"class","markdown"),h(re,"id","people--structure"),h(Ne,"class","markdown"),h(Ne,"id","amenities--everyday-infrastructure"),h(Re,"class","markdown"),h(Re,"id","land-value--estimated-rent"),h(Fe,"class","markdown"),h(Fe,"id","where-this-area-sits"),h(Ae,"class","markdown"),h(Ae,"id","stadtteile-in-this-district"),h(ia,"class","markdown"),h(Ie,"class","markdown"),h(Ie,"id","honest-caveats"),h(sa,"class","markdown"),h(De,"class","markdown"),h(De,"id","further-reading"),h(na,"class","markdown"),h(va,"class","markdown")},m(e,i){Be&&Be.m(e,i),l(e,t,i),wa.m(document.head,null),Pa(document.head,r),Pa(document.head,a),Pe&&Pe.m(document.head,null),Pa(document.head,o),l(e,c,i),C&&C.m(e,i),l(e,b,i),E&&E.m(e,i),l(e,g,i),N&&N.m(e,i),l(e,p,i),R&&R.m(e,i),l(e,M,i),j(z,e,i),l(e,Ue,i),j(K,e,i),l(e,d,i),j(be,e,i),l(e,_a,i),l(e,ve,i),l(e,J,i),j(f,e,i),l(e,ie,i),l(e,P,i),l(e,we,i),l(e,se,i),l(e,ne,i),oa[G].m(e,i),l(e,Se,i),j(oe,e,i),l(e,ze,i),j(Q,e,i),l(e,le,i),l(e,Y,i),l(e,We,i),l(e,Z,i),l(e,ce,i),j(ee,e,i),l(e,ke,i),F&&F.m(e,i),l(e,Ge,i),A&&A.m(e,i),l(e,qe,i),la[q].m(e,i),l(e,de,i),j(_e,e,i),l(e,Qe,i),j(He,e,i),l(e,me,i),l(e,U,i),l(e,$e,i),l(e,ae,i),l(e,ue,i),I&&I.m(e,i),l(e,X,i),j(V,e,i),l(e,Ye,i),l(e,ge,i),l(e,fe,i),l(e,O,i),l(e,Ve,i),j(he,e,i),l(e,Ke,i),l(e,je,i),l(e,pe,i),j(te,e,i),l(e,Le,i),l(e,re,i),l(e,ya,i),j(Ze,e,i),l(e,xa,i),l(e,Ne,i),l(e,Ta,i),j(ea,e,i),l(e,Sa,i),l(e,Re,i),l(e,Ma,i),j(aa,e,i),l(e,Ga,i),l(e,Fe,i),l(e,qa,i),D&&D.m(e,i),l(e,ba,i),j(ta,e,i),l(e,La,i),l(e,Ae,i),l(e,Ca,i),j(ra,e,i),l(e,Ea,i),l(e,ia,i),l(e,Na,i),l(e,Ie,i),l(e,Ra,i),l(e,sa,i),l(e,Fa,i),l(e,De,i),l(e,Aa,i),l(e,na,i),l(e,Ia,i),l(e,va,i),l(e,Da,i),j(ua,e,i),Ba=!0},p(e,i){var kt;typeof v<"u"&&(v.title||(kt=v.og)!=null&&kt.title)&&v.hide_title!==!0&&Be.p(e,i),wa.p(e,i),typeof v=="object"&&Pe.p(e,i),e[0]?C?(C.p(e,i),i[0]&1&&_(C,1)):(C=xt(e),C.c(),_(C,1),C.m(b.parentNode,b)):C&&(Ee(),y(C,1,1,()=>{C=null}),Ce()),e[3]?E?(E.p(e,i),i[0]&8&&_(E,1)):(E=Tt(e),E.c(),_(E,1),E.m(g.parentNode,g)):E&&(Ee(),y(E,1,1,()=>{E=null}),Ce()),e[4]?N?(N.p(e,i),i[0]&16&&_(N,1)):(N=St(e),N.c(),_(N,1),N.m(p.parentNode,p)):N&&(Ee(),y(N,1,1,()=>{N=null}),Ce()),e[1]?R?(R.p(e,i),i[0]&2&&_(R,1)):(R=Mt(e),R.c(),_(R,1),R.m(M.parentNode,M)):R&&(Ee(),y(R,1,1,()=>{R=null}),Ce());const ka={};i[0]&2048&&(ka.crumbs=e[11]),z.$set(ka);const gt={};i[0]&1024&&(gt.title=e[10]),K.$set(gt);const ft={};i[0]&1&&(ft.title=(e[0][0]?e[0][0].area_name:"District")+" — district profile"),be.$set(ft);const ht={};i[2]&64&&(ht.$$scope={dirty:i,ctx:e}),f.$set(ht);let Oa=G;G=dt(e),G===Oa?oa[G].p(e,i):(Ee(),y(oa[Oa],1,1,()=>{oa[Oa]=null}),Ce(),B=oa[G],B?B.p(e,i):(B=oa[G]=ct[G](e),B.c()),_(B,1),B.m(Se.parentNode,Se));const za={};i[0]&16&&(za.data=e[4]),i[0]&1&&(za.title="Gebiete by current stage, "+(e[0][0]?e[0][0].area_name:"this district")),oe.$set(za),e[5]?F?(F.p(e,i),i[0]&32&&_(F,1)):(F=Gt(e),F.c(),_(F,1),F.m(Ge.parentNode,Ge)):F&&(Ee(),y(F,1,1,()=>{F=null}),Ce()),e[2]?A?(A.p(e,i),i[0]&4&&_(A,1)):(A=qt(e),A.c(),_(A,1),A.m(qe.parentNode,qe)):A&&(Ee(),y(A,1,1,()=>{A=null}),Ce());let Wa=q;q=mt(e),q===Wa?la[q].p(e,i):(Ee(),y(la[Wa],1,1,()=>{la[Wa]=null}),Ce(),L=la[q],L?L.p(e,i):(L=la[q]=_t[q](e),L.c()),_(L,1),L.m(de.parentNode,de));const Qa={};i[0]&32&&(Qa.data=e[5]),i[0]&1&&(Qa.title="Gebiete by trajectory classification, 2019–2025 ("+(e[0][0]?e[0][0].area_name:"this district")+")"),_e.$set(Qa),e[6]?I?(I.p(e,i),i[0]&64&&_(I,1)):(I=Lt(e),I.c(),_(I,1),I.m(X.parentNode,X)):I&&(Ee(),y(I,1,1,()=>{I=null}),Ce());const Ja={};i[0]&64&&(Ja.data=e[6]),i[0]&1&&(Ja.title="Mapped places by category (latest snapshot), "+(e[0][0]?e[0][0].area_name:"this district")),V.$set(Ja);const pt={};i[2]&64&&(pt.$$scope={dirty:i,ctx:e}),he.$set(pt);const yt={};i[2]&64&&(yt.$$scope={dirty:i,ctx:e}),te.$set(yt);const bt={};i[2]&64&&(bt.$$scope={dirty:i,ctx:e}),Ze.$set(bt);const vt={};i[2]&64&&(vt.$$scope={dirty:i,ctx:e}),ea.$set(vt);const wt={};i[2]&64&&(wt.$$scope={dirty:i,ctx:e}),aa.$set(wt),e[7]?D?(D.p(e,i),i[0]&128&&_(D,1)):(D=Ct(e),D.c(),_(D,1),D.m(ba.parentNode,ba)):D&&(Ee(),y(D,1,1,()=>{D=null}),Ce());const Ya={};i[0]&128&&(Ya.data=e[7]),i[0]&1&&(Ya.title=(e[0][0]?e[0][0].area_name:"This district")+" and its Stadtteile"),ta.$set(Ya);const Xa={};i[0]&8&&(Xa.data=e[3]),i[2]&64&&(Xa.$$scope={dirty:i,ctx:e}),ra.$set(Xa)},i(e){Ba||(_(C),_(E),_(N),_(R),_(z.$$.fragment,e),_(K.$$.fragment,e),_(be.$$.fragment,e),_(f.$$.fragment,e),_(B),_(oe.$$.fragment,e),_(Q.$$.fragment,e),_(ee.$$.fragment,e),_(F),_(A),_(L),_(_e.$$.fragment,e),_(He.$$.fragment,e),_(I),_(V.$$.fragment,e),_(he.$$.fragment,e),_(te.$$.fragment,e),_(Ze.$$.fragment,e),_(ea.$$.fragment,e),_(aa.$$.fragment,e),_(D),_(ta.$$.fragment,e),_(ra.$$.fragment,e),_(ua.$$.fragment,e),Ba=!0)},o(e){y(C),y(E),y(N),y(R),y(z.$$.fragment,e),y(K.$$.fragment,e),y(be.$$.fragment,e),y(f.$$.fragment,e),y(B),y(oe.$$.fragment,e),y(Q.$$.fragment,e),y(ee.$$.fragment,e),y(F),y(A),y(L),y(_e.$$.fragment,e),y(He.$$.fragment,e),y(I),y(V.$$.fragment,e),y(he.$$.fragment,e),y(te.$$.fragment,e),y(Ze.$$.fragment,e),y(ea.$$.fragment,e),y(aa.$$.fragment,e),y(D),y(ta.$$.fragment,e),y(ra.$$.fragment,e),y(ua.$$.fragment,e),Ba=!1},d(e){e&&(n(t),n(c),n(b),n(g),n(p),n(M),n(Ue),n(d),n(_a),n(ve),n(J),n(ie),n(P),n(we),n(se),n(ne),n(Se),n(ze),n(le),n(Y),n(We),n(Z),n(ce),n(ke),n(Ge),n(qe),n(de),n(Qe),n(me),n(U),n($e),n(ae),n(ue),n(X),n(Ye),n(ge),n(fe),n(O),n(Ve),n(Ke),n(je),n(pe),n(Le),n(re),n(ya),n(xa),n(Ne),n(Ta),n(Sa),n(Re),n(Ma),n(Ga),n(Fe),n(qa),n(ba),n(La),n(Ae),n(Ca),n(Ea),n(ia),n(Na),n(Ie),n(Ra),n(sa),n(Fa),n(De),n(Aa),n(na),n(Ia),n(va),n(Da)),Be&&Be.d(e),wa.d(e),n(r),n(a),Pe&&Pe.d(e),n(o),C&&C.d(e),E&&E.d(e),N&&N.d(e),R&&R.d(e),$(z,e),$(K,e),$(be,e),$(f,e),oa[G].d(e),$(oe,e),$(Q,e),$(ee,e),F&&F.d(e),A&&A.d(e),la[q].d(e),$(_e,e),$(He,e),I&&I.d(e),$(V,e),$(he,e),$(te,e),$(Ze,e),$(ea,e),$(aa,e),D&&D.d(e),$(ta,e),$(ra,e),$(ua,e)}}}const v={};function Sr(s,t,r){let a,o,c,b,g,p,M,z,Ue;Ht(s,nr,H=>r(51,z=H)),Ht(s,jt,H=>r(56,Ue=H));let{data:K}=t,{data:d={},customFormattingSettings:be,__db:_a,inputs:ve}=K;It(jt,Ue="d6a6300928ebef6b83290955a7a91efd",Ue);let ja=tr(ar(ve));Dt(ja.subscribe(H=>ve=H)),Bt(sr,{getCustomFormats:()=>be.customFormats||[]});const J=(H,pe)=>or(_a.query,H,{query_name:pe});rr(J);let f=z.params;Pt(()=>!0);let ie={initialData:void 0,initialError:void 0},P=W`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
limit 1`,Oe=`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
limit 1`;d.district_name_data&&(d.district_name_data instanceof Error?ie.initialError=d.district_name_data:ie.initialData=d.district_name_data,d.district_name_columns&&(ie.knownColumns=d.district_name_columns));let we,se=!1;const ga=ca.createReactive({callback:H=>{r(0,we=H)},execFn:J},{id:"district_name",...ie});ga(Oe,{noResolve:P,...ie}),globalThis[Symbol.for("district_name")]={get value(){return we}};let ne={initialData:void 0,initialError:void 0},G=W`-- #302 (I21-h): constituent Stadtteile, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l1_to_district CTE, a source-provided WFS attribute -- see that model's
-- header). Joined against dim_area_geometry for the display name -- structural links only.
select
    h.area_code as stadtteil_code,
    coalesce(g.area_name, h.area_code) as stadtteil_name,
    '/hamburg/area/subarea_l1/' || h.area_code as stadtteil_link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: 4 Hamburg Stadtteile are disclosure-control MERGED pairs whose area_code is itself
    -- slash-joined (e.g. "02117/118", see ingest_hamburg_ewr_stadtteil.py's docstring). They have
    -- no dim_area_geometry row (no WFS geometry for a merged pair) and no children of their own
    -- (no Gebiet has a merged code as parent_area_code), so linking to them ships a dead-end,
    -- unnamed profile page -- and the raw "/" 404s during prerender besides (an earlier version of
    -- this fix percent-encoded it, but that only fools the prerender crawler: GitHub Pages decodes
    -- the URL once before file lookup, so the encoded link still 404s for real visitors). Simplest
    -- correct fix: don't list/link them here at all.
    and h.area_code not like '%/%'
order by stadtteil_name`,B=`-- #302 (I21-h): constituent Stadtteile, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l1_to_district CTE, a source-provided WFS attribute -- see that model's
-- header). Joined against dim_area_geometry for the display name -- structural links only.
select
    h.area_code as stadtteil_code,
    coalesce(g.area_name, h.area_code) as stadtteil_name,
    '/hamburg/area/subarea_l1/' || h.area_code as stadtteil_link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: 4 Hamburg Stadtteile are disclosure-control MERGED pairs whose area_code is itself
    -- slash-joined (e.g. "02117/118", see ingest_hamburg_ewr_stadtteil.py's docstring). They have
    -- no dim_area_geometry row (no WFS geometry for a merged pair) and no children of their own
    -- (no Gebiet has a merged code as parent_area_code), so linking to them ships a dead-end,
    -- unnamed profile page -- and the raw "/" 404s during prerender besides (an earlier version of
    -- this fix percent-encoded it, but that only fools the prerender crawler: GitHub Pages decodes
    -- the URL once before file lookup, so the encoded link still 404s for real visitors). Simplest
    -- correct fix: don't list/link them here at all.
    and h.area_code not like '%/%'
order by stadtteil_name`;d.children_data&&(d.children_data instanceof Error?ne.initialError=d.children_data:ne.initialData=d.children_data,d.children_columns&&(ne.knownColumns=d.children_columns));let Se,oe=!1;const ze=ca.createReactive({callback:H=>{r(3,Se=H)},execFn:J},{id:"children",...ne});ze(B,{noResolve:G,...ne}),globalThis[Symbol.for("children")]={get value(){return Se}};let Q={initialData:void 0,initialError:void 0},le=W`-- #353: COUNT of this district's Gebiete by current stage -- two hops through mart_area_hierarchy
-- (see header note). Same shape as pages/berlin/area/bezirk/[code].md's stage_mix.
select
    -- Not 'uninhabited': see pages/hamburg/area/subarea_l1/[code].md's stage_mix comment.
    -- #358: dbt display label (spec §1); unscored Gebiete read "No stage on record".
    coalesce(gi.stage_label, 'No stage on record') as stage,
    gi.stage_number,
    count(*) as n_areas
from gentriduck_marts.mart_area_hierarchy as g2
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
left join
    gentriduck_marts.gentrification_index as gi
    on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
    and gi.area_code = g2.area_code
    and gi.period_yyyymm = (
        select max(period_yyyymm)
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
    )
where g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g1.parent_area_code = '${f.code}'
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`,Y=`-- #353: COUNT of this district's Gebiete by current stage -- two hops through mart_area_hierarchy
-- (see header note). Same shape as pages/berlin/area/bezirk/[code].md's stage_mix.
select
    -- Not 'uninhabited': see pages/hamburg/area/subarea_l1/[code].md's stage_mix comment.
    -- #358: dbt display label (spec §1); unscored Gebiete read "No stage on record".
    coalesce(gi.stage_label, 'No stage on record') as stage,
    gi.stage_number,
    count(*) as n_areas
from gentriduck_marts.mart_area_hierarchy as g2
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
left join
    gentriduck_marts.gentrification_index as gi
    on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
    and gi.area_code = g2.area_code
    and gi.period_yyyymm = (
        select max(period_yyyymm)
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
    )
where g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g1.parent_area_code = '${f.code}'
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`;d.stage_mix_data&&(d.stage_mix_data instanceof Error?Q.initialError=d.stage_mix_data:Q.initialData=d.stage_mix_data,d.stage_mix_columns&&(Q.knownColumns=d.stage_mix_columns));let fa,We=!1;const Z=ca.createReactive({callback:H=>{r(4,fa=H)},execFn:J},{id:"stage_mix",...Q});Z(Y,{noResolve:le,...Q}),globalThis[Symbol.for("stage_mix")]={get value(){return fa}};let Me={initialData:void 0,initialError:void 0},ce=W`-- Modal stage + heterogeneity flag from the SAME rows as stage_mix (Gebiete with a stage only).
with
    mix as (
        select gi.stage_label as stage, gi.stage_number, count(*) as n_areas
        from gentriduck_marts.mart_area_hierarchy as g2
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
        join
            gentriduck_marts.gentrification_index as gi
            on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
            and gi.area_code = g2.area_code
            and gi.period_yyyymm = (
                select max(period_yyyymm)
                from gentriduck_marts.gentrification_index
                where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
            )
        where
            g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
            and g1.parent_area_code = '${f.code}' and gi.stage_number is not null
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
    a.n_advanced
from totals as t cross join top cross join advanced as a`,ee=`-- Modal stage + heterogeneity flag from the SAME rows as stage_mix (Gebiete with a stage only).
with
    mix as (
        select gi.stage_label as stage, gi.stage_number, count(*) as n_areas
        from gentriduck_marts.mart_area_hierarchy as g2
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
        join
            gentriduck_marts.gentrification_index as gi
            on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
            and gi.area_code = g2.area_code
            and gi.period_yyyymm = (
                select max(period_yyyymm)
                from gentriduck_marts.gentrification_index
                where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
            )
        where
            g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
            and g1.parent_area_code = '${f.code}' and gi.stage_number is not null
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
    a.n_advanced
from totals as t cross join top cross join advanced as a`;d.stage_mix_summary_data&&(d.stage_mix_summary_data instanceof Error?Me.initialError=d.stage_mix_summary_data:Me.initialData=d.stage_mix_summary_data,d.stage_mix_summary_columns&&(Me.knownColumns=d.stage_mix_summary_columns));let ke,Ge=!1;const qe=ca.createReactive({callback:H=>{r(1,ke=H)},execFn:J},{id:"stage_mix_summary",...Me});qe(ee,{noResolve:ce,...Me}),globalThis[Symbol.for("stage_mix_summary")]={get value(){return ke}};let q={initialData:void 0,initialError:void 0},L=W`-- #317: distribution of trajectory_type across this district's constituent Gebiete -- a two-hop
-- join (district -> subarea_l1 -> subarea_l2) through mart_area_hierarchy (#302, I21-h) against
-- fct_gentrification_trajectory (Hamburg admitted #314), same distribution-not-point-value
-- discipline as pages/berlin/area/bezirk/[code].md's own stage_mix query, applied to the
-- newly-admitted trajectory mart instead of gentrification_index's current-stage column.
-- #376: select the display label too (the bar chart shows it, never the raw key).
select t.trajectory_type, t.trajectory_label, count(*) as n_areas
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = t.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where t.city_code = 'HH' and t.area_vintage = 'current' and g1.parent_area_code = '${f.code}'
group by all
order by n_areas desc`,de=`-- #317: distribution of trajectory_type across this district's constituent Gebiete -- a two-hop
-- join (district -> subarea_l1 -> subarea_l2) through mart_area_hierarchy (#302, I21-h) against
-- fct_gentrification_trajectory (Hamburg admitted #314), same distribution-not-point-value
-- discipline as pages/berlin/area/bezirk/[code].md's own stage_mix query, applied to the
-- newly-admitted trajectory mart instead of gentrification_index's current-stage column.
-- #376: select the display label too (the bar chart shows it, never the raw key).
select t.trajectory_type, t.trajectory_label, count(*) as n_areas
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = t.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where t.city_code = 'HH' and t.area_vintage = 'current' and g1.parent_area_code = '${f.code}'
group by all
order by n_areas desc`;d.trajectory_mix_data&&(d.trajectory_mix_data instanceof Error?q.initialError=d.trajectory_mix_data:q.initialData=d.trajectory_mix_data,d.trajectory_mix_columns&&(q.knownColumns=d.trajectory_mix_columns));let _e,Qe=!1;const He=ca.createReactive({callback:H=>{r(5,_e=H)},execFn:J},{id:"trajectory_mix",...q});He(de,{noResolve:L,...q}),globalThis[Symbol.for("trajectory_mix")]={get value(){return _e}};let me={initialData:void 0,initialError:void 0},U=W`-- Modal trajectory type + "trending" (improving/declining) share -- same "N of M ... no single
-- type holds a majority" distributional takeaway pattern as Berlin's own stage_mix_summary query.
-- #387: restricted to Gebiete with >= 2 Sozialmonitoring readings (t.n_editions >= 2): a Gebiet
-- with one reading cannot have "moved", so it is not in the base of a "moved" count. The
-- trajectory_mix bar chart above stays unfiltered so its "Too few readings" bar remains visible.
with
    mix as (
        select t.trajectory_type, t.trajectory_label, count(*) as n_areas
        from gentriduck_marts.fct_gentrification_trajectory as t
        join
            gentriduck_marts.mart_area_hierarchy as g2
            on
                g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
                and g2.area_code = t.area_code
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on
                g1.city_code = 'HH' and g1.area_level = 'subarea_l1'
                and g1.area_code = g2.parent_area_code
        where
            t.city_code = 'HH' and t.area_vintage = 'current'
            and g1.parent_area_code = '${f.code}'
            and t.n_editions >= 2
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select trajectory_label, n_areas from mix order by n_areas desc limit 1),
    trending as (
        select coalesce(sum(n_areas), 0) as n_trending
        from mix
        where trajectory_type in ('improving', 'declining')
    )
select
    t.n_total,
    top.trajectory_label as top_label,
    top.n_areas as top_type_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_type_share,
    tr.n_trending,
    (tr.n_trending::double / nullif(t.n_total, 0)) as trending_share
from totals as t cross join top cross join trending as tr`,Je=`-- Modal trajectory type + "trending" (improving/declining) share -- same "N of M ... no single
-- type holds a majority" distributional takeaway pattern as Berlin's own stage_mix_summary query.
-- #387: restricted to Gebiete with >= 2 Sozialmonitoring readings (t.n_editions >= 2): a Gebiet
-- with one reading cannot have "moved", so it is not in the base of a "moved" count. The
-- trajectory_mix bar chart above stays unfiltered so its "Too few readings" bar remains visible.
with
    mix as (
        select t.trajectory_type, t.trajectory_label, count(*) as n_areas
        from gentriduck_marts.fct_gentrification_trajectory as t
        join
            gentriduck_marts.mart_area_hierarchy as g2
            on
                g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
                and g2.area_code = t.area_code
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on
                g1.city_code = 'HH' and g1.area_level = 'subarea_l1'
                and g1.area_code = g2.parent_area_code
        where
            t.city_code = 'HH' and t.area_vintage = 'current'
            and g1.parent_area_code = '${f.code}'
            and t.n_editions >= 2
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select trajectory_label, n_areas from mix order by n_areas desc limit 1),
    trending as (
        select coalesce(sum(n_areas), 0) as n_trending
        from mix
        where trajectory_type in ('improving', 'declining')
    )
select
    t.n_total,
    top.trajectory_label as top_label,
    top.n_areas as top_type_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_type_share,
    tr.n_trending,
    (tr.n_trending::double / nullif(t.n_total, 0)) as trending_share
from totals as t cross join top cross join trending as tr`;d.trajectory_mix_summary_data&&(d.trajectory_mix_summary_data instanceof Error?me.initialError=d.trajectory_mix_summary_data:me.initialData=d.trajectory_mix_summary_data,d.trajectory_mix_summary_columns&&(me.knownColumns=d.trajectory_mix_summary_columns));let $e,ae=!1;const ha=ca.createReactive({callback:H=>{r(2,$e=H)},execFn:J},{id:"trajectory_mix_summary",...me});ha(Je,{noResolve:U,...me}),globalThis[Symbol.for("trajectory_mix_summary")]={get value(){return $e}};let ue={initialData:void 0,initialError:void 0},X=W`-- #353: SUM of this district's Gebiete' latest-snapshot counts, two hops through
-- mart_area_hierarchy -- same shape as Berlin's district-page poi_mix.
select
    f.poi_category_h,
    sum(f.poi_count) as poi_count
from gentriduck_marts.fct_poi_development as f
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = f.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where f.city_code = 'HH' and f.area_vintage = 'current'
  and g1.parent_area_code = '${f.code}'
  and f.snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'HH' and area_vintage = 'current'
  )
group by all
order by poi_count desc`,V=`-- #353: SUM of this district's Gebiete' latest-snapshot counts, two hops through
-- mart_area_hierarchy -- same shape as Berlin's district-page poi_mix.
select
    f.poi_category_h,
    sum(f.poi_count) as poi_count
from gentriduck_marts.fct_poi_development as f
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = f.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where f.city_code = 'HH' and f.area_vintage = 'current'
  and g1.parent_area_code = '${f.code}'
  and f.snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'HH' and area_vintage = 'current'
  )
group by all
order by poi_count desc`;d.poi_mix_data&&(d.poi_mix_data instanceof Error?ue.initialError=d.poi_mix_data:ue.initialData=d.poi_mix_data,d.poi_mix_columns&&(ue.knownColumns=d.poi_mix_columns));let Ye,ge=!1;const pa=ca.createReactive({callback:H=>{r(6,Ye=H)},execFn:J},{id:"poi_mix",...ue});pa(V,{noResolve:X,...ue}),globalThis[Symbol.for("poi_mix")]={get value(){return Ye}};let fe={initialData:void 0,initialError:void 0},O=W`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'district:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
union all
select
    'subarea_l1:' || h.area_code as feature_key,
    coalesce(g.area_name, h.area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${$a}/hamburg/area/subarea_l1/' || h.area_code as link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: see the \`children\` query above -- merged-pair composite codes have no geometry (so
    -- no drilldown map feature either) and no dead-end page worth linking to.
    and h.area_code not like '%/%'
order by sort_order, area_name`,Xe=`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'district:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
union all
select
    'subarea_l1:' || h.area_code as feature_key,
    coalesce(g.area_name, h.area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${$a}/hamburg/area/subarea_l1/' || h.area_code as link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: see the \`children\` query above -- merged-pair composite codes have no geometry (so
    -- no drilldown map feature either) and no dead-end page worth linking to.
    and h.area_code not like '%/%'
order by sort_order, area_name`;d.minimap_areas_data&&(d.minimap_areas_data instanceof Error?fe.initialError=d.minimap_areas_data:fe.initialData=d.minimap_areas_data,d.minimap_areas_columns&&(fe.knownColumns=d.minimap_areas_columns));let Ve,he=!1;const Ke=ca.createReactive({callback:H=>{r(7,Ve=H)},execFn:J},{id:"minimap_areas",...fe});Ke(Xe,{noResolve:O,...fe}),globalThis[Symbol.for("minimap_areas")]={get value(){return Ve}};const je={xAxis:{minInterval:1},yAxis:{axisLabel:{width:130,overflow:"break",interval:0,hideOverlap:!1}},grid:{left:16,containLabel:!0}};return s.$$set=H=>{"data"in H&&r(13,K=H.data)},s.$$.update=()=>{var H;s.$$.dirty[0]&8192&&r(14,{data:d={},customFormattingSettings:be,__db:_a}=K,d),s.$$.dirty[0]&16384&&ir.set(Object.keys(d).length>0),s.$$.dirty[1]&1048576&&r(15,f=z.params),s.$$.dirty[0]&32768&&r(17,P=W`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
limit 1`),s.$$.dirty[0]&32768&&r(18,Oe=`select area_name
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
limit 1`),s.$$.dirty[0]&983040&&(P||!se?P||(ga(Oe,{noResolve:P,...ie}),r(19,se=!0)):ga(Oe,{noResolve:P})),s.$$.dirty[0]&32768&&r(21,G=W`-- #302 (I21-h): constituent Stadtteile, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l1_to_district CTE, a source-provided WFS attribute -- see that model's
-- header). Joined against dim_area_geometry for the display name -- structural links only.
select
    h.area_code as stadtteil_code,
    coalesce(g.area_name, h.area_code) as stadtteil_name,
    '/hamburg/area/subarea_l1/' || h.area_code as stadtteil_link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: 4 Hamburg Stadtteile are disclosure-control MERGED pairs whose area_code is itself
    -- slash-joined (e.g. "02117/118", see ingest_hamburg_ewr_stadtteil.py's docstring). They have
    -- no dim_area_geometry row (no WFS geometry for a merged pair) and no children of their own
    -- (no Gebiet has a merged code as parent_area_code), so linking to them ships a dead-end,
    -- unnamed profile page -- and the raw "/" 404s during prerender besides (an earlier version of
    -- this fix percent-encoded it, but that only fools the prerender crawler: GitHub Pages decodes
    -- the URL once before file lookup, so the encoded link still 404s for real visitors). Simplest
    -- correct fix: don't list/link them here at all.
    and h.area_code not like '%/%'
order by stadtteil_name`),s.$$.dirty[0]&32768&&r(22,B=`-- #302 (I21-h): constituent Stadtteile, via mart_area_hierarchy (thin pass-through of
-- dim_area_hierarchy's hh_l1_to_district CTE, a source-provided WFS attribute -- see that model's
-- header). Joined against dim_area_geometry for the display name -- structural links only.
select
    h.area_code as stadtteil_code,
    coalesce(g.area_name, h.area_code) as stadtteil_name,
    '/hamburg/area/subarea_l1/' || h.area_code as stadtteil_link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: 4 Hamburg Stadtteile are disclosure-control MERGED pairs whose area_code is itself
    -- slash-joined (e.g. "02117/118", see ingest_hamburg_ewr_stadtteil.py's docstring). They have
    -- no dim_area_geometry row (no WFS geometry for a merged pair) and no children of their own
    -- (no Gebiet has a merged code as parent_area_code), so linking to them ships a dead-end,
    -- unnamed profile page -- and the raw "/" 404s during prerender besides (an earlier version of
    -- this fix percent-encoded it, but that only fools the prerender crawler: GitHub Pages decodes
    -- the URL once before file lookup, so the encoded link still 404s for real visitors). Simplest
    -- correct fix: don't list/link them here at all.
    and h.area_code not like '%/%'
order by stadtteil_name`),s.$$.dirty[0]&15728640&&(G||!oe?G||(ze(B,{noResolve:G,...ne}),r(23,oe=!0)):ze(B,{noResolve:G})),s.$$.dirty[0]&32768&&r(25,le=W`-- #353: COUNT of this district's Gebiete by current stage -- two hops through mart_area_hierarchy
-- (see header note). Same shape as pages/berlin/area/bezirk/[code].md's stage_mix.
select
    -- Not 'uninhabited': see pages/hamburg/area/subarea_l1/[code].md's stage_mix comment.
    -- #358: dbt display label (spec §1); unscored Gebiete read "No stage on record".
    coalesce(gi.stage_label, 'No stage on record') as stage,
    gi.stage_number,
    count(*) as n_areas
from gentriduck_marts.mart_area_hierarchy as g2
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
left join
    gentriduck_marts.gentrification_index as gi
    on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
    and gi.area_code = g2.area_code
    and gi.period_yyyymm = (
        select max(period_yyyymm)
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
    )
where g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g1.parent_area_code = '${f.code}'
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`),s.$$.dirty[0]&32768&&r(26,Y=`-- #353: COUNT of this district's Gebiete by current stage -- two hops through mart_area_hierarchy
-- (see header note). Same shape as pages/berlin/area/bezirk/[code].md's stage_mix.
select
    -- Not 'uninhabited': see pages/hamburg/area/subarea_l1/[code].md's stage_mix comment.
    -- #358: dbt display label (spec §1); unscored Gebiete read "No stage on record".
    coalesce(gi.stage_label, 'No stage on record') as stage,
    gi.stage_number,
    count(*) as n_areas
from gentriduck_marts.mart_area_hierarchy as g2
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
left join
    gentriduck_marts.gentrification_index as gi
    on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
    and gi.area_code = g2.area_code
    and gi.period_yyyymm = (
        select max(period_yyyymm)
        from gentriduck_marts.gentrification_index
        where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
    )
where g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g1.parent_area_code = '${f.code}'
group by all
-- #358 review (web finding 4): cycle order, rendered unsorted (sort=false).
order by stage_number nulls last`),s.$$.dirty[0]&251658240&&(le||!We?le||(Z(Y,{noResolve:le,...Q}),r(27,We=!0)):Z(Y,{noResolve:le})),s.$$.dirty[0]&32768&&r(29,ce=W`-- Modal stage + heterogeneity flag from the SAME rows as stage_mix (Gebiete with a stage only).
with
    mix as (
        select gi.stage_label as stage, gi.stage_number, count(*) as n_areas
        from gentriduck_marts.mart_area_hierarchy as g2
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
        join
            gentriduck_marts.gentrification_index as gi
            on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
            and gi.area_code = g2.area_code
            and gi.period_yyyymm = (
                select max(period_yyyymm)
                from gentriduck_marts.gentrification_index
                where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
            )
        where
            g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
            and g1.parent_area_code = '${f.code}' and gi.stage_number is not null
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
    a.n_advanced
from totals as t cross join top cross join advanced as a`),s.$$.dirty[0]&32768&&r(30,ee=`-- Modal stage + heterogeneity flag from the SAME rows as stage_mix (Gebiete with a stage only).
with
    mix as (
        select gi.stage_label as stage, gi.stage_number, count(*) as n_areas
        from gentriduck_marts.mart_area_hierarchy as g2
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
        join
            gentriduck_marts.gentrification_index as gi
            on gi.city_code = 'HH' and gi.variant = 'live_data' and gi.area_level = 'subarea_l2'
            and gi.area_code = g2.area_code
            and gi.period_yyyymm = (
                select max(period_yyyymm)
                from gentriduck_marts.gentrification_index
                where variant = 'live_data' and area_level = 'subarea_l2' and city_code = 'HH'
            )
        where
            g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
            and g1.parent_area_code = '${f.code}' and gi.stage_number is not null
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
    a.n_advanced
from totals as t cross join top cross join advanced as a`),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(ce||!Ge?ce||(qe(ee,{noResolve:ce,...Me}),r(31,Ge=!0)):qe(ee,{noResolve:ce})),s.$$.dirty[0]&32768&&r(33,L=W`-- #317: distribution of trajectory_type across this district's constituent Gebiete -- a two-hop
-- join (district -> subarea_l1 -> subarea_l2) through mart_area_hierarchy (#302, I21-h) against
-- fct_gentrification_trajectory (Hamburg admitted #314), same distribution-not-point-value
-- discipline as pages/berlin/area/bezirk/[code].md's own stage_mix query, applied to the
-- newly-admitted trajectory mart instead of gentrification_index's current-stage column.
-- #376: select the display label too (the bar chart shows it, never the raw key).
select t.trajectory_type, t.trajectory_label, count(*) as n_areas
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = t.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where t.city_code = 'HH' and t.area_vintage = 'current' and g1.parent_area_code = '${f.code}'
group by all
order by n_areas desc`),s.$$.dirty[0]&32768&&r(34,de=`-- #317: distribution of trajectory_type across this district's constituent Gebiete -- a two-hop
-- join (district -> subarea_l1 -> subarea_l2) through mart_area_hierarchy (#302, I21-h) against
-- fct_gentrification_trajectory (Hamburg admitted #314), same distribution-not-point-value
-- discipline as pages/berlin/area/bezirk/[code].md's own stage_mix query, applied to the
-- newly-admitted trajectory mart instead of gentrification_index's current-stage column.
-- #376: select the display label too (the bar chart shows it, never the raw key).
select t.trajectory_type, t.trajectory_label, count(*) as n_areas
from gentriduck_marts.fct_gentrification_trajectory as t
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = t.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where t.city_code = 'HH' and t.area_vintage = 'current' and g1.parent_area_code = '${f.code}'
group by all
order by n_areas desc`),s.$$.dirty[1]&30&&(L||!Qe?L||(He(de,{noResolve:L,...q}),r(35,Qe=!0)):He(de,{noResolve:L})),s.$$.dirty[0]&32768&&r(37,U=W`-- Modal trajectory type + "trending" (improving/declining) share -- same "N of M ... no single
-- type holds a majority" distributional takeaway pattern as Berlin's own stage_mix_summary query.
-- #387: restricted to Gebiete with >= 2 Sozialmonitoring readings (t.n_editions >= 2): a Gebiet
-- with one reading cannot have "moved", so it is not in the base of a "moved" count. The
-- trajectory_mix bar chart above stays unfiltered so its "Too few readings" bar remains visible.
with
    mix as (
        select t.trajectory_type, t.trajectory_label, count(*) as n_areas
        from gentriduck_marts.fct_gentrification_trajectory as t
        join
            gentriduck_marts.mart_area_hierarchy as g2
            on
                g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
                and g2.area_code = t.area_code
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on
                g1.city_code = 'HH' and g1.area_level = 'subarea_l1'
                and g1.area_code = g2.parent_area_code
        where
            t.city_code = 'HH' and t.area_vintage = 'current'
            and g1.parent_area_code = '${f.code}'
            and t.n_editions >= 2
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select trajectory_label, n_areas from mix order by n_areas desc limit 1),
    trending as (
        select coalesce(sum(n_areas), 0) as n_trending
        from mix
        where trajectory_type in ('improving', 'declining')
    )
select
    t.n_total,
    top.trajectory_label as top_label,
    top.n_areas as top_type_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_type_share,
    tr.n_trending,
    (tr.n_trending::double / nullif(t.n_total, 0)) as trending_share
from totals as t cross join top cross join trending as tr`),s.$$.dirty[0]&32768&&r(38,Je=`-- Modal trajectory type + "trending" (improving/declining) share -- same "N of M ... no single
-- type holds a majority" distributional takeaway pattern as Berlin's own stage_mix_summary query.
-- #387: restricted to Gebiete with >= 2 Sozialmonitoring readings (t.n_editions >= 2): a Gebiet
-- with one reading cannot have "moved", so it is not in the base of a "moved" count. The
-- trajectory_mix bar chart above stays unfiltered so its "Too few readings" bar remains visible.
with
    mix as (
        select t.trajectory_type, t.trajectory_label, count(*) as n_areas
        from gentriduck_marts.fct_gentrification_trajectory as t
        join
            gentriduck_marts.mart_area_hierarchy as g2
            on
                g2.city_code = 'HH' and g2.area_level = 'subarea_l2'
                and g2.area_code = t.area_code
        join
            gentriduck_marts.mart_area_hierarchy as g1
            on
                g1.city_code = 'HH' and g1.area_level = 'subarea_l1'
                and g1.area_code = g2.parent_area_code
        where
            t.city_code = 'HH' and t.area_vintage = 'current'
            and g1.parent_area_code = '${f.code}'
            and t.n_editions >= 2
        group by all
    ),
    totals as (select sum(n_areas) as n_total from mix),
    top as (select trajectory_label, n_areas from mix order by n_areas desc limit 1),
    trending as (
        select coalesce(sum(n_areas), 0) as n_trending
        from mix
        where trajectory_type in ('improving', 'declining')
    )
select
    t.n_total,
    top.trajectory_label as top_label,
    top.n_areas as top_type_n,
    (top.n_areas::double / nullif(t.n_total, 0)) as top_type_share,
    tr.n_trending,
    (tr.n_trending::double / nullif(t.n_total, 0)) as trending_share
from totals as t cross join top cross join trending as tr`),s.$$.dirty[1]&480&&(U||!ae?U||(ha(Je,{noResolve:U,...me}),r(39,ae=!0)):ha(Je,{noResolve:U})),s.$$.dirty[0]&32768&&r(41,X=W`-- #353: SUM of this district's Gebiete' latest-snapshot counts, two hops through
-- mart_area_hierarchy -- same shape as Berlin's district-page poi_mix.
select
    f.poi_category_h,
    sum(f.poi_count) as poi_count
from gentriduck_marts.fct_poi_development as f
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = f.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where f.city_code = 'HH' and f.area_vintage = 'current'
  and g1.parent_area_code = '${f.code}'
  and f.snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'HH' and area_vintage = 'current'
  )
group by all
order by poi_count desc`),s.$$.dirty[0]&32768&&r(42,V=`-- #353: SUM of this district's Gebiete' latest-snapshot counts, two hops through
-- mart_area_hierarchy -- same shape as Berlin's district-page poi_mix.
select
    f.poi_category_h,
    sum(f.poi_count) as poi_count
from gentriduck_marts.fct_poi_development as f
join
    gentriduck_marts.mart_area_hierarchy as g2
    on g2.city_code = 'HH' and g2.area_level = 'subarea_l2' and g2.area_code = f.area_code
join
    gentriduck_marts.mart_area_hierarchy as g1
    on g1.city_code = 'HH' and g1.area_level = 'subarea_l1' and g1.area_code = g2.parent_area_code
where f.city_code = 'HH' and f.area_vintage = 'current'
  and g1.parent_area_code = '${f.code}'
  and f.snapshot_year = (
      select max(snapshot_year) from gentriduck_marts.fct_poi_development
      where city_code = 'HH' and area_vintage = 'current'
  )
group by all
order by poi_count desc`),s.$$.dirty[1]&7680&&(X||!ge?X||(pa(V,{noResolve:X,...ue}),r(43,ge=!0)):pa(V,{noResolve:X})),s.$$.dirty[0]&32768&&r(45,O=W`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'district:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
union all
select
    'subarea_l1:' || h.area_code as feature_key,
    coalesce(g.area_name, h.area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${$a}/hamburg/area/subarea_l1/' || h.area_code as link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: see the \`children\` query above -- merged-pair composite codes have no geometry (so
    -- no drilldown map feature either) and no dead-end page worth linking to.
    and h.area_code not like '%/%'
order by sort_order, area_name`),s.$$.dirty[0]&32768&&r(46,Xe=`-- Self row's name resolved directly in SQL (not a JS-templated string literal) so a WFS-sourced
-- name containing a quote character can never break this query's own SQL syntax.
select
    'district:' || '${f.code}' as feature_key,
    coalesce(nullif(area_name, ''), '${f.code}') as area_name,
    'This area' as role,
    1 as sort_order,
    cast(null as varchar) as link
from gentriduck_marts.dim_area_geometry
where city_code = 'HH' and area_level = 'district' and area_code = '${f.code}'
union all
select
    'subarea_l1:' || h.area_code as feature_key,
    coalesce(g.area_name, h.area_code) as area_name,
    'Click to explore' as role,
    2 as sort_order,
    '${$a}/hamburg/area/subarea_l1/' || h.area_code as link
from gentriduck_marts.mart_area_hierarchy as h
left join
    gentriduck_marts.dim_area_geometry as g
    on g.city_code = 'HH' and g.area_level = 'subarea_l1' and g.area_code = h.area_code
where h.city_code = 'HH' and h.area_level = 'subarea_l1' and h.parent_area_code = '${f.code}'
    -- #334: see the \`children\` query above -- merged-pair composite codes have no geometry (so
    -- no drilldown map feature either) and no dead-end page worth linking to.
    and h.area_code not like '%/%'
order by sort_order, area_name`),s.$$.dirty[1]&122880&&(O||!he?O||(Ke(Xe,{noResolve:O,...fe}),r(47,he=!0)):Ke(Xe,{noResolve:O})),s.$$.dirty[0]&1&&r(50,a=((H=we==null?void 0:we[0])==null?void 0:H.area_name)??null),s.$$.dirty[1]&524288&&r(11,o=[{label:"Hamburg",href:"/hamburg"},{label:"District & area profiles",href:"/hamburg/area/district"},{label:a??"District"}]),s.$$.dirty[1]&524288&&r(10,c=a?`${a} — district profile · Hamburg`:null),s.$$.dirty[0]&2&&r(49,b=ke==null?void 0:ke[0]),s.$$.dirty[1]&262144&&r(9,g=!b||b.n_total==null||Number(b.n_total)===0?null:(()=>{const pe=Number(b.n_total),te=Number(b.n_advanced||0),Le=pe===1?"Gebiet":"Gebiete",re=te===1?"is":"are",ma=b.top_stage_share!=null?Number(b.top_stage_share):null,ya=ma!=null&&ma>.5?`<b>${b.top_stage}</b> is the only stage holding a majority (${Math.round(ma*100)}%)`:"no single stage holds a majority";return`<b>${te}</b> of <b>${pe}</b> ${Le} with a current stage here ${re} classified <b>4 · Active gentrification</b> or <b>3 · Pioneer signal</b>; ${ya} — a distribution across this district's own Gebiete, never a single re-scored gentrification-index value for the district itself.`})()),s.$$.dirty[0]&4&&r(48,p=$e==null?void 0:$e[0]),s.$$.dirty[1]&131072&&r(8,M=!p||p.n_total==null||Number(p.n_total)===0?null:(()=>{const pe=Number(p.n_total),te=Number(p.n_trending||0),Le=p.top_type_share!=null?Number(p.top_type_share):null,re=Le!=null&&Le>.5?`<b>${p.top_label}</b> is the only trajectory holding a majority (${Math.round(Le*100)}%)`:"no single trajectory holds a majority";return`<b>${te}</b> of <b>${pe}</b> ${pe===1?"Gebiet":"Gebiete"} with at least two Sozialmonitoring readings here moved to a different status class over the 2019–2025 window; ${re} — a distribution across this district's own Gebiete, never a single re-scored value for the district itself.`})())},[we,ke,$e,Se,fa,_e,Ye,Ve,M,g,c,o,je,K,d,f,ie,P,Oe,se,ne,G,B,oe,Q,le,Y,We,Me,ce,ee,Ge,q,L,de,Qe,me,U,Je,ae,ue,X,V,ge,fe,O,Xe,he,p,b,a,z]}class Yr extends Ut{constructor(t){super(),Ot(this,t,Sr,Tr,Ft,{data:13},null,[-1,-1,-1])}}export{Yr as component};
