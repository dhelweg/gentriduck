import{s as gt,d as i,w as ht,i as d,a as ge,b as $,c as p,h as wt,e as E,f as ke,k as Q,g as Re,j as V,l as g,m as T,t as K,n as ot,o as vt,p as kt,q as Ct,r as xt,u as J}from"../chunks/scheduler.wXRIqz25.js";import{S as Et,i as Tt,d as j,t as y,a as b,c as Ve,m as L,b as S,e as B,g as Ke}from"../chunks/index.uz5rP6Z2.js";import{F as Rt}from"../chunks/FooterNav.REYSnvqk.js";import{H as jt}from"../chunks/Hero.C0o6T8tj.js";import{S as Lt}from"../chunks/StageNumberLegend.DOZy85Oa.js";import{S as St}from"../chunks/StatusTrendLegend.CS5WnfS4.js";import{T as Bt}from"../chunks/TrajectoryLegend.CSrRD1j4.js";import{D as Ht,C as We}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{w as Mt}from"../chunks/entry.D70xqLjQ.js";import{A as At}from"../chunks/Alert.B8qUuXfp.js";import{e as qt,s as Nt,Q as dt,p as zt,a as mt,r as ut,C as Ft}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as Ue}from"../chunks/setTrackProxy.Cyfckp0w.js";import{D as bt,a as X}from"../chunks/Dropdown.Cne6NDcT.js";import{p as It}from"../chunks/stores.B9edxtqY.js";import{Q as $t}from"../chunks/QueryViewer.JI7xtbep.js";import{B as Qe}from"../chunks/BigValue.l9yri5qh.js";import{p as Dt}from"../chunks/profile.BW8tN6E9.js";function Ot(f){let r,n=R.title+"",t;return{c(){r=T("h1"),t=K(n),this.h()},l(a){r=E(a,"H1",{class:!0});var s=Re(r);t=V(s,n),s.forEach(i),this.h()},h(){$(r,"class","title")},m(a,s){d(a,r,s),ge(r,t)},p:J,d(a){a&&i(r)}}}function Pt(f){return{c(){this.h()},l(r){this.h()},h(){document.title="Evidence"},m:J,p:J,d:J}}function Ut(f){let r,n,t,a,s;return document.title=r=R.title,{c(){n=g(),t=T("meta"),a=g(),s=T("meta"),this.h()},l(u){n=p(u),t=E(u,"META",{property:!0,content:!0}),a=p(u),s=E(u,"META",{name:!0,content:!0}),this.h()},h(){var u,o;$(t,"property","og:title"),$(t,"content",((u=R.og)==null?void 0:u.title)??R.title),$(s,"name","twitter:title"),$(s,"content",((o=R.og)==null?void 0:o.title)??R.title)},m(u,o){d(u,n,o),d(u,t,o),d(u,a,o),d(u,s,o)},p(u,o){o&0&&r!==(r=R.title)&&(document.title=r)},d(u){u&&(i(n),i(t),i(a),i(s))}}}function Qt(f){var s,u;let r,n,t=(R.description||((s=R.og)==null?void 0:s.description))&&Vt(),a=((u=R.og)==null?void 0:u.image)&&Kt();return{c(){t&&t.c(),r=g(),a&&a.c(),n=ke()},l(o){t&&t.l(o),r=p(o),a&&a.l(o),n=ke()},m(o,_){t&&t.m(o,_),d(o,r,_),a&&a.m(o,_),d(o,n,_)},p(o,_){var x,w;(R.description||(x=R.og)!=null&&x.description)&&t.p(o,_),(w=R.og)!=null&&w.image&&a.p(o,_)},d(o){o&&(i(r),i(n)),t&&t.d(o),a&&a.d(o)}}}function Vt(f){let r,n,t,a,s;return{c(){r=T("meta"),n=g(),t=T("meta"),a=g(),s=T("meta"),this.h()},l(u){r=E(u,"META",{name:!0,content:!0}),n=p(u),t=E(u,"META",{property:!0,content:!0}),a=p(u),s=E(u,"META",{name:!0,content:!0}),this.h()},h(){var u,o,_;$(r,"name","description"),$(r,"content",R.description??((u=R.og)==null?void 0:u.description)),$(t,"property","og:description"),$(t,"content",((o=R.og)==null?void 0:o.description)??R.description),$(s,"name","twitter:description"),$(s,"content",((_=R.og)==null?void 0:_.description)??R.description)},m(u,o){d(u,r,o),d(u,n,o),d(u,t,o),d(u,a,o),d(u,s,o)},p:J,d(u){u&&(i(r),i(n),i(t),i(a),i(s))}}}function Kt(f){let r,n,t;return{c(){r=T("meta"),n=g(),t=T("meta"),this.h()},l(a){r=E(a,"META",{property:!0,content:!0}),n=p(a),t=E(a,"META",{name:!0,content:!0}),this.h()},h(){var a,s;$(r,"property","og:image"),$(r,"content",mt((a=R.og)==null?void 0:a.image)),$(t,"name","twitter:image"),$(t,"content",mt((s=R.og)==null?void 0:s.image))},m(a,s){d(a,r,s),d(a,n,s),d(a,t,s)},p:J,d(a){a&&(i(r),i(n),i(t))}}}function Gt(f){let r,n="How to read the figures:",t,a,s="1 = least deprived",u,o,_="4 = most deprived",x,w,q="rising",U,h,W="index",z,H,M="less",N,v,G="methodology & data sources",F;return{c(){r=T("b"),r.textContent=n,t=K(" official status runs "),a=T("b"),a.textContent=s,u=K(` to
  `),o=T("b"),o.textContent=_,x=K(", so a "),w=T("b"),w.textContent=q,U=K(" status (a falling status "),h=T("i"),h.textContent=W,z=K(` value) means an
  area became `),H=T("b"),H.textContent=M,N=K(` deprived — which is also the signature of gentrification, not automatically
  good news for existing residents. See the `),v=T("a"),v.textContent=G,F=K(`
  page for a full walkthrough. Figures are on Berlin's current (2021+) boundaries and the live
  social-monitoring editions (2021–2025).`),this.h()},l(c){r=E(c,"B",{"data-svelte-h":!0}),Q(r)!=="svelte-1he5ddd"&&(r.textContent=n),t=V(c," official status runs "),a=E(c,"B",{"data-svelte-h":!0}),Q(a)!=="svelte-1bcgix4"&&(a.textContent=s),u=V(c,` to
  `),o=E(c,"B",{"data-svelte-h":!0}),Q(o)!=="svelte-1cr3k8t"&&(o.textContent=_),x=V(c,", so a "),w=E(c,"B",{"data-svelte-h":!0}),Q(w)!=="svelte-1q2mp82"&&(w.textContent=q),U=V(c," status (a falling status "),h=E(c,"I",{"data-svelte-h":!0}),Q(h)!=="svelte-1tpkj76"&&(h.textContent=W),z=V(c,` value) means an
  area became `),H=E(c,"B",{"data-svelte-h":!0}),Q(H)!=="svelte-u149sn"&&(H.textContent=M),N=V(c,` deprived — which is also the signature of gentrification, not automatically
  good news for existing residents. See the `),v=E(c,"A",{href:!0,"data-svelte-h":!0}),Q(v)!=="svelte-3zcnok"&&(v.textContent=G),F=V(c,`
  page for a full walkthrough. Figures are on Berlin's current (2021+) boundaries and the live
  social-monitoring editions (2021–2025).`),this.h()},h(){$(v,"href","/gentriduck/methodology")},m(c,k){d(c,r,k),d(c,t,k),d(c,a,k),d(c,u,k),d(c,o,k),d(c,x,k),d(c,w,k),d(c,U,k),d(c,h,k),d(c,z,k),d(c,H,k),d(c,N,k),d(c,v,k),d(c,F,k)},p:J,d(c){c&&(i(r),i(t),i(a),i(u),i(o),i(x),i(w),i(U),i(h),i(z),i(H),i(N),i(v),i(F))}}}function Wt(f){let r,n,t,a,s,u,o,_,x,w,q,U,h,W,z,H,M,N,v,G,F,c,k,P;return r=new X({props:{value:"01",valueLabel:"01 · Mitte"}}),t=new X({props:{value:"02",valueLabel:"02 · Friedrichshain-Kreuzberg"}}),s=new X({props:{value:"03",valueLabel:"03 · Pankow"}}),o=new X({props:{value:"04",valueLabel:"04 · Charlottenburg-Wilmersdorf"}}),x=new X({props:{value:"05",valueLabel:"05 · Spandau"}}),q=new X({props:{value:"06",valueLabel:"06 · Steglitz-Zehlendorf"}}),h=new X({props:{value:"07",valueLabel:"07 · Tempelhof-Schöneberg"}}),z=new X({props:{value:"08",valueLabel:"08 · Neukölln"}}),M=new X({props:{value:"09",valueLabel:"09 · Treptow-Köpenick"}}),v=new X({props:{value:"10",valueLabel:"10 · Marzahn-Hellersdorf"}}),F=new X({props:{value:"11",valueLabel:"11 · Lichtenberg"}}),k=new X({props:{value:"12",valueLabel:"12 · Reinickendorf"}}),{c(){B(r.$$.fragment),n=g(),B(t.$$.fragment),a=g(),B(s.$$.fragment),u=g(),B(o.$$.fragment),_=g(),B(x.$$.fragment),w=g(),B(q.$$.fragment),U=g(),B(h.$$.fragment),W=g(),B(z.$$.fragment),H=g(),B(M.$$.fragment),N=g(),B(v.$$.fragment),G=g(),B(F.$$.fragment),c=g(),B(k.$$.fragment)},l(l){S(r.$$.fragment,l),n=p(l),S(t.$$.fragment,l),a=p(l),S(s.$$.fragment,l),u=p(l),S(o.$$.fragment,l),_=p(l),S(x.$$.fragment,l),w=p(l),S(q.$$.fragment,l),U=p(l),S(h.$$.fragment,l),W=p(l),S(z.$$.fragment,l),H=p(l),S(M.$$.fragment,l),N=p(l),S(v.$$.fragment,l),G=p(l),S(F.$$.fragment,l),c=p(l),S(k.$$.fragment,l)},m(l,C){L(r,l,C),d(l,n,C),L(t,l,C),d(l,a,C),L(s,l,C),d(l,u,C),L(o,l,C),d(l,_,C),L(x,l,C),d(l,w,C),L(q,l,C),d(l,U,C),L(h,l,C),d(l,W,C),L(z,l,C),d(l,H,C),L(M,l,C),d(l,N,C),L(v,l,C),d(l,G,C),L(F,l,C),d(l,c,C),L(k,l,C),P=!0},p:J,i(l){P||(b(r.$$.fragment,l),b(t.$$.fragment,l),b(s.$$.fragment,l),b(o.$$.fragment,l),b(x.$$.fragment,l),b(q.$$.fragment,l),b(h.$$.fragment,l),b(z.$$.fragment,l),b(M.$$.fragment,l),b(v.$$.fragment,l),b(F.$$.fragment,l),b(k.$$.fragment,l),P=!0)},o(l){y(r.$$.fragment,l),y(t.$$.fragment,l),y(s.$$.fragment,l),y(o.$$.fragment,l),y(x.$$.fragment,l),y(q.$$.fragment,l),y(h.$$.fragment,l),y(z.$$.fragment,l),y(M.$$.fragment,l),y(v.$$.fragment,l),y(F.$$.fragment,l),y(k.$$.fragment,l),P=!1},d(l){l&&(i(n),i(a),i(u),i(_),i(w),i(U),i(W),i(H),i(N),i(G),i(c)),j(r,l),j(t,l),j(s,l),j(o,l),j(x,l),j(q,l),j(h,l),j(z,l),j(M,l),j(v,l),j(F,l),j(k,l)}}}function ft(f){let r,n;return r=new $t({props:{queryID:"browse",queryResult:f[0]}}),{c(){B(r.$$.fragment)},l(t){S(r.$$.fragment,t)},m(t,a){L(r,t,a),n=!0},p(t,a){const s={};a&1&&(s.queryResult=t[0]),r.$set(s)},i(t){n||(b(r.$$.fragment,t),n=!0)},o(t){y(r.$$.fragment,t),n=!1},d(t){j(r,t)}}}function Xt(f){let r,n,t,a,s,u;return r=new We({props:{id:"area_name",title:"Neighbourhood (PLR)"}}),t=new We({props:{id:"stage",title:"Stage",wrap:"true"}}),s=new We({props:{id:"status_trend",title:"Status trend"}}),{c(){B(r.$$.fragment),n=g(),B(t.$$.fragment),a=g(),B(s.$$.fragment)},l(o){S(r.$$.fragment,o),n=p(o),S(t.$$.fragment,o),a=p(o),S(s.$$.fragment,o)},m(o,_){L(r,o,_),d(o,n,_),L(t,o,_),d(o,a,_),L(s,o,_),u=!0},p:J,i(o){u||(b(r.$$.fragment,o),b(t.$$.fragment,o),b(s.$$.fragment,o),u=!0)},o(o){y(r.$$.fragment,o),y(t.$$.fragment,o),y(s.$$.fragment,o),u=!1},d(o){o&&(i(n),i(a)),j(r,o),j(t,o),j(s,o)}}}function ct(f){let r,n;return r=new $t({props:{queryID:"spotlight",queryResult:f[3]}}),{c(){B(r.$$.fragment)},l(t){S(r.$$.fragment,t)},m(t,a){L(r,t,a),n=!0},p(t,a){const s={};a&8&&(s.queryResult=t[3]),r.$set(s)},i(t){n||(b(r.$$.fragment,t),n=!0)},o(t){y(r.$$.fragment,t),n=!1},d(t){j(r,t)}}}function _t(f){let r=f[2],n,t,a=pt(f);return{c(){a.c(),n=ke()},l(s){a.l(s),n=ke()},m(s,u){a.m(s,u),d(s,n,u),t=!0},p(s,u){u&4&&gt(r,r=s[2])?(Ke(),y(a,1,1,J),Ve(),a=pt(s),a.c(),b(a,1),a.m(n.parentNode,n)):a.p(s,u)},i(s){t||(b(a),t=!0)},o(s){y(a),t=!1},d(s){s&&i(n),a.d(s)}}}function pt(f){let r,n;return r=new bt({props:{data:f[0],name:f[2],value:"area_code",label:"area_name",order:"stage_number nulls last, area_name, area_code",defaultValue:f[1],title:"Neighbourhood to show"}}),{c(){B(r.$$.fragment)},l(t){S(r.$$.fragment,t)},m(t,a){L(r,t,a),n=!0},p(t,a){const s={};a&1&&(s.data=t[0]),a&4&&(s.name=t[2]),a&2&&(s.defaultValue=t[1]),r.$set(s)},i(t){n||(b(r.$$.fragment,t),n=!0)},o(t){y(r.$$.fragment,t),n=!1},d(t){j(r,t)}}}function Yt(f){let r,n,t="neighbourhood list",a;return{c(){r=K("Pick a district above to see a snapshot of one of its neighbourhoods — each one also has a full profile in the "),n=T("a"),n.textContent=t,a=K("."),this.h()},l(s){r=V(s,"Pick a district above to see a snapshot of one of its neighbourhoods — each one also has a full profile in the "),n=E(s,"A",{href:!0,"data-svelte-h":!0}),Q(n)!=="svelte-1u7pxa1"&&(n.textContent=t),a=V(s,"."),this.h()},h(){$(n,"href","/gentriduck/berlin/area")},m(s,u){d(s,r,u),d(s,n,u),d(s,a,u)},p:J,d(s){s&&(i(r),i(n),i(a))}}}function Zt(f){let r=f[3][0].area_name+"",n,t,a,s,u,o;return{c(){n=K(r),t=K(` is shown because you selected it (or because it is first in the list). Its full profile — social-status trajectory, commercial-mix development,
Offering Advantage, demographics, amenities, and land value/rent — is on its
`),a=T("a"),s=K("canonical area page"),o=K("."),this.h()},l(_){n=V(_,r),t=V(_,` is shown because you selected it (or because it is first in the list). Its full profile — social-status trajectory, commercial-mix development,
Offering Advantage, demographics, amenities, and land value/rent — is on its
`),a=E(_,"A",{href:!0});var x=Re(a);s=V(x,"canonical area page"),x.forEach(i),o=V(_,"."),this.h()},h(){$(a,"href",u="/gentriduck/berlin/area/"+f[3][0].area_code)},m(_,x){d(_,n,x),d(_,t,x),d(_,a,x),ge(a,s),d(_,o,x)},p(_,x){x&8&&r!==(r=_[3][0].area_name+"")&&ht(n,r),x&8&&u!==(u="/gentriduck/berlin/area/"+_[3][0].area_code)&&$(a,"href",u)},d(_){_&&(i(n),i(t),i(a),i(o))}}}function Jt(f){var at;let r,n,t,a,s,u,o,_,x=`For the citywide picture, see the <a href="/gentriduck/berlin/maps" class="markdown">maps page</a> or the
<a href="/gentriduck/berlin/time-series" class="markdown">time-series view</a>. If you already know which neighbourhood you want, the
<a href="/gentriduck/berlin/area" class="markdown">full searchable list</a> is the faster way in. This page covers Berlin; Hamburg has its
own <a href="/gentriduck/hamburg/area-detail" class="markdown">district browse</a>.`,w,q,U,h,W='<a href="#browse-by-district">Browse by district</a>',z,H,M,N,v,G=`Every neighbourhood with a current stage in the selected district, ordered by stage number (1 to
6), then alphabetically. The order shows where each area sits in the cycle, not how urgent it is.
Click a column header to sort differently.`,F,c,k,P,l,C,se,A,te,ae,Y,ee,Ge,Ce=(((at=f[3][0])==null?void 0:at.area_name)??"this district")+"",je,Le,ye,oe,Se,de,Be,me,He,ue,Me,he,Ae,be,qe,fe,Xe=`A <em class="markdown">Status class rose</em> trajectory does not by itself mean the change was good for existing
residents; rising status can reflect displacement as easily as incumbent social mobility. More
on the <a href="/gentriduck/methodology#status-trajectory-not-a-stage" class="markdown">methodology page</a>.`,Ne,re,Ye='<a href="#honest-caveats">Honest caveats</a>',ze,ce,Ze=`<li class="markdown"><strong class="markdown">These headline figures summarize what the linked area page shows in full</strong> — its charts,
definitions, and caveats (including that a falling status line means an area became <em class="markdown">less</em>
deprived, the signature of gentrification, and that land value/rent are official reference
values, not observed transaction prices) live there, not duplicated here.</li> <li class="markdown">Figures are on Berlin&#39;s <strong class="markdown">current (2021+) boundaries</strong> and the live social-monitoring editions
(2021–2025) only — this page does not show the pre-2021 <code class="markdown">standard</code> variant.</li> <li class="markdown"><strong class="markdown">Neighbourhoods with no stage on record</strong> (no MSS classification in the latest edition, e.g.
uninhabited planning areas) are not listed in the browse table; they still have their own page
in the <a href="/gentriduck/berlin/area" class="markdown">full neighbourhood list</a>.</li> <li class="markdown">See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources §6</a> for the full list of project-wide limitations
(ecological fallacy, no displacement measurement, OSM completeness bias, and more).</li>`,Fe,ie,Je='<a href="#further-reading">Further reading</a>',Ie,_e,et=`See <a href="/gentriduck/methodology" class="markdown">methodology &amp; data sources</a> for what the index means, the
<a href="/gentriduck/berlin/poi-map" class="markdown">POI &amp; Offering Advantage map</a> (its &quot;citywide context&quot; section covers these
signals across all of Berlin) for the citywide picture, the <a href="/gentriduck/berlin/time-series" class="markdown">time-series view</a>
for how the whole city has moved, or the <a href="/gentriduck/berlin/area" class="markdown">full neighbourhood list</a> to search for a
specific area directly.`,De,xe,Oe,$e,Ee,ne=typeof R<"u"&&R.title&&R.hide_title!==!0&&Ot();function yt(e,m){return typeof R<"u"&&R.title?Ut:Pt}let Te=yt()(f),le=typeof R=="object"&&Qt();u=new jt({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence",title:"Area detail — one neighbourhood, full picture",lede:"Pick a district to compare its neighbourhoods, then see a headline snapshot of any one of them, with a link to its full profile."}}),q=new At({props:{status:"info",$$slots:{default:[Gt]},$$scope:{ctx:f}}}),H=new bt({props:{name:"bezirk",title:"District (Bezirk)",defaultValue:"02",$$slots:{default:[Wt]},$$scope:{ctx:f}}});let I=f[0]&&ft(f);c=new Ht({props:{data:f[0],rows:"10",rowShading:"true",link:"area_link",$$slots:{default:[Xt]},$$scope:{ctx:f}}}),P=new Lt({}),C=new St({});let D=f[3]&&ct(f),O=f[4]&&_t(f);oe=new Qe({props:{data:f[3],value:"stage",title:"Current stage",emptySet:"warn"}}),de=new Qe({props:{data:f[3],value:"status_trend",title:"Status trend",emptySet:"warn"}}),me=new Qe({props:{data:f[3],value:"trajectory_label",title:"Status trajectory, 2021–2025",emptySet:"warn"}}),ue=new Qe({props:{data:f[3],value:"trajectory_confidence",title:"Trajectory confidence",emptySet:"warn"}});function tt(e,m){var pe;return(pe=e[3][0])!=null&&pe.area_code?Zt:Yt}let Pe=tt(f),Z=Pe(f);return be=new Bt({}),$e=new Rt({}),{c(){ne&&ne.c(),r=g(),Te.c(),n=T("meta"),t=T("meta"),le&&le.c(),a=ke(),s=g(),B(u.$$.fragment),o=g(),_=T("p"),_.innerHTML=x,w=g(),B(q.$$.fragment),U=g(),h=T("h2"),h.innerHTML=W,z=g(),B(H.$$.fragment),M=g(),I&&I.c(),N=g(),v=T("p"),v.textContent=G,F=g(),B(c.$$.fragment),k=g(),B(P.$$.fragment),l=g(),B(C.$$.fragment),se=g(),A=T("hr"),te=g(),D&&D.c(),ae=g(),Y=T("h2"),ee=T("a"),Ge=K("Spotlight — "),je=K(Ce),Le=g(),O&&O.c(),ye=g(),B(oe.$$.fragment),Se=g(),B(de.$$.fragment),Be=g(),B(me.$$.fragment),He=g(),B(ue.$$.fragment),Me=g(),he=T("p"),Z.c(),Ae=g(),B(be.$$.fragment),qe=g(),fe=T("p"),fe.innerHTML=Xe,Ne=g(),re=T("h2"),re.innerHTML=Ye,ze=g(),ce=T("ul"),ce.innerHTML=Ze,Fe=g(),ie=T("h2"),ie.innerHTML=Je,Ie=g(),_e=T("p"),_e.innerHTML=et,De=g(),xe=T("hr"),Oe=g(),B($e.$$.fragment),this.h()},l(e){ne&&ne.l(e),r=p(e);const m=wt("svelte-2igo1p",document.head);Te.l(m),n=E(m,"META",{name:!0,content:!0}),t=E(m,"META",{name:!0,content:!0}),le&&le.l(m),a=ke(),m.forEach(i),s=p(e),S(u.$$.fragment,e),o=p(e),_=E(e,"P",{class:!0,"data-svelte-h":!0}),Q(_)!=="svelte-1fddobo"&&(_.innerHTML=x),w=p(e),S(q.$$.fragment,e),U=p(e),h=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Q(h)!=="svelte-1a89xm1"&&(h.innerHTML=W),z=p(e),S(H.$$.fragment,e),M=p(e),I&&I.l(e),N=p(e),v=E(e,"P",{class:!0,"data-svelte-h":!0}),Q(v)!=="svelte-1c4gwbq"&&(v.textContent=G),F=p(e),S(c.$$.fragment,e),k=p(e),S(P.$$.fragment,e),l=p(e),S(C.$$.fragment,e),se=p(e),A=E(e,"HR",{class:!0}),te=p(e),D&&D.l(e),ae=p(e),Y=E(e,"H2",{class:!0,id:!0});var pe=Re(Y);ee=E(pe,"A",{href:!0});var we=Re(ee);Ge=V(we,"Spotlight — "),je=V(we,Ce),we.forEach(i),pe.forEach(i),Le=p(e),O&&O.l(e),ye=p(e),S(oe.$$.fragment,e),Se=p(e),S(de.$$.fragment,e),Be=p(e),S(me.$$.fragment,e),He=p(e),S(ue.$$.fragment,e),Me=p(e),he=E(e,"P",{});var ve=Re(he);Z.l(ve),ve.forEach(i),Ae=p(e),S(be.$$.fragment,e),qe=p(e),fe=E(e,"P",{class:!0,"data-svelte-h":!0}),Q(fe)!=="svelte-1om3efr"&&(fe.innerHTML=Xe),Ne=p(e),re=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Q(re)!=="svelte-ad0syq"&&(re.innerHTML=Ye),ze=p(e),ce=E(e,"UL",{class:!0,"data-svelte-h":!0}),Q(ce)!=="svelte-qaq7a5"&&(ce.innerHTML=Ze),Fe=p(e),ie=E(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),Q(ie)!=="svelte-oimjns"&&(ie.innerHTML=Je),Ie=p(e),_e=E(e,"P",{class:!0,"data-svelte-h":!0}),Q(_e)!=="svelte-1uqo22p"&&(_e.innerHTML=et),De=p(e),xe=E(e,"HR",{class:!0}),Oe=p(e),S($e.$$.fragment,e),this.h()},h(){$(n,"name","twitter:card"),$(n,"content","summary_large_image"),$(t,"name","twitter:site"),$(t,"content","@evidence_dev"),$(_,"class","markdown"),$(h,"class","markdown"),$(h,"id","browse-by-district"),$(v,"class","markdown"),$(A,"class","markdown"),$(ee,"href","#spotlight--spotlight0area_name--this-district"),$(Y,"class","markdown"),$(Y,"id","spotlight--spotlight0area_name--this-district"),$(fe,"class","markdown"),$(re,"class","markdown"),$(re,"id","honest-caveats"),$(ce,"class","markdown"),$(ie,"class","markdown"),$(ie,"id","further-reading"),$(_e,"class","markdown"),$(xe,"class","markdown")},m(e,m){ne&&ne.m(e,m),d(e,r,m),Te.m(document.head,null),ge(document.head,n),ge(document.head,t),le&&le.m(document.head,null),ge(document.head,a),d(e,s,m),L(u,e,m),d(e,o,m),d(e,_,m),d(e,w,m),L(q,e,m),d(e,U,m),d(e,h,m),d(e,z,m),L(H,e,m),d(e,M,m),I&&I.m(e,m),d(e,N,m),d(e,v,m),d(e,F,m),L(c,e,m),d(e,k,m),L(P,e,m),d(e,l,m),L(C,e,m),d(e,se,m),d(e,A,m),d(e,te,m),D&&D.m(e,m),d(e,ae,m),d(e,Y,m),ge(Y,ee),ge(ee,Ge),ge(ee,je),d(e,Le,m),O&&O.m(e,m),d(e,ye,m),L(oe,e,m),d(e,Se,m),L(de,e,m),d(e,Be,m),L(me,e,m),d(e,He,m),L(ue,e,m),d(e,Me,m),d(e,he,m),Z.m(he,null),d(e,Ae,m),L(be,e,m),d(e,qe,m),d(e,fe,m),d(e,Ne,m),d(e,re,m),d(e,ze,m),d(e,ce,m),d(e,Fe,m),d(e,ie,m),d(e,Ie,m),d(e,_e,m),d(e,De,m),d(e,xe,m),d(e,Oe,m),L($e,e,m),Ee=!0},p(e,[m]){var st;typeof R<"u"&&R.title&&R.hide_title!==!0&&ne.p(e,m),Te.p(e,m),typeof R=="object"&&le.p(e,m);const pe={};m&268435456&&(pe.$$scope={dirty:m,ctx:e}),q.$set(pe);const we={};m&268435456&&(we.$$scope={dirty:m,ctx:e}),H.$set(we),e[0]?I?(I.p(e,m),m&1&&b(I,1)):(I=ft(e),I.c(),b(I,1),I.m(N.parentNode,N)):I&&(Ke(),y(I,1,1,()=>{I=null}),Ve());const ve={};m&1&&(ve.data=e[0]),m&268435456&&(ve.$$scope={dirty:m,ctx:e}),c.$set(ve),e[3]?D?(D.p(e,m),m&8&&b(D,1)):(D=ct(e),D.c(),b(D,1),D.m(ae.parentNode,ae)):D&&(Ke(),y(D,1,1,()=>{D=null}),Ve()),(!Ee||m&8)&&Ce!==(Ce=(((st=e[3][0])==null?void 0:st.area_name)??"this district")+"")&&ht(je,Ce),e[4]?O?(O.p(e,m),m&16&&b(O,1)):(O=_t(e),O.c(),b(O,1),O.m(ye.parentNode,ye)):O&&(Ke(),y(O,1,1,()=>{O=null}),Ve());const rt={};m&8&&(rt.data=e[3]),oe.$set(rt);const it={};m&8&&(it.data=e[3]),de.$set(it);const nt={};m&8&&(nt.data=e[3]),me.$set(nt);const lt={};m&8&&(lt.data=e[3]),ue.$set(lt),Pe===(Pe=tt(e))&&Z?Z.p(e,m):(Z.d(1),Z=Pe(e),Z&&(Z.c(),Z.m(he,null)))},i(e){Ee||(b(u.$$.fragment,e),b(q.$$.fragment,e),b(H.$$.fragment,e),b(I),b(c.$$.fragment,e),b(P.$$.fragment,e),b(C.$$.fragment,e),b(D),b(O),b(oe.$$.fragment,e),b(de.$$.fragment,e),b(me.$$.fragment,e),b(ue.$$.fragment,e),b(be.$$.fragment,e),b($e.$$.fragment,e),Ee=!0)},o(e){y(u.$$.fragment,e),y(q.$$.fragment,e),y(H.$$.fragment,e),y(I),y(c.$$.fragment,e),y(P.$$.fragment,e),y(C.$$.fragment,e),y(D),y(O),y(oe.$$.fragment,e),y(de.$$.fragment,e),y(me.$$.fragment,e),y(ue.$$.fragment,e),y(be.$$.fragment,e),y($e.$$.fragment,e),Ee=!1},d(e){e&&(i(r),i(s),i(o),i(_),i(w),i(U),i(h),i(z),i(M),i(N),i(v),i(F),i(k),i(l),i(se),i(A),i(te),i(ae),i(Y),i(Le),i(ye),i(Se),i(Be),i(He),i(Me),i(he),i(Ae),i(qe),i(fe),i(Ne),i(re),i(ze),i(ce),i(Fe),i(ie),i(Ie),i(_e),i(De),i(xe),i(Oe)),ne&&ne.d(e),Te.d(e),i(n),i(t),le&&le.d(e),i(a),j(u,e),j(q,e),j(H,e),I&&I.d(e),j(c,e),j(P,e),j(C,e),D&&D.d(e),O&&O.d(e),j(oe,e),j(de,e),j(me,e),j(ue,e),Z.d(),j(be,e),j($e,e)}}}const R={title:"Area detail — neighbourhood drill-down"};function ea(f,r,n){let t,a,s,u,o,_;ot(f,It,A=>n(17,o=A)),ot(f,ut,A=>n(22,_=A));let{data:x}=r,{data:w={},customFormattingSettings:q,__db:U,inputs:h}=x;vt(ut,_="6e7c0860b566363338e0d48a2d265b99",_);let W=qt(Mt(h));kt(W.subscribe(A=>n(7,h=A))),Ct(Ft,{getCustomFormats:()=>q.customFormats||[]});const z=(A,te)=>Dt(U.query,A,{query_name:te});Nt(z),o.params,xt(()=>!0);let H={initialData:void 0,initialError:void 0},M=Ue`-- #358: stage_label / status_trend come from gentrification_index (live_data only, spec §1-§2);
-- default order is the cycle position (stage_number, NULLs last), then name, then code as a
-- deterministic tie-break (spec §3). Only areas with a current stage are listed (spec §5 wording).
select
    area_code,
    area_name,
    -- which district this result belongs to, so the spotlight picker below only mounts once the
    -- result for the CURRENT district has loaded (its default is this result's first row).
    '${h.bezirk.value}' as district_code,
    stage_number,
    stage_label as stage,
    status_trend,
    -- Exact-code drill-down (#150): every area is one click from its full page, not just the
    -- spotlight below. I2 (#219): area moved under /berlin/area.
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${h.bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`,N=`-- #358: stage_label / status_trend come from gentrification_index (live_data only, spec §1-§2);
-- default order is the cycle position (stage_number, NULLs last), then name, then code as a
-- deterministic tie-break (spec §3). Only areas with a current stage are listed (spec §5 wording).
select
    area_code,
    area_name,
    -- which district this result belongs to, so the spotlight picker below only mounts once the
    -- result for the CURRENT district has loaded (its default is this result's first row).
    '${h.bezirk.value}' as district_code,
    stage_number,
    stage_label as stage,
    status_trend,
    -- Exact-code drill-down (#150): every area is one click from its full page, not just the
    -- spotlight below. I2 (#219): area moved under /berlin/area.
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${h.bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`;w.browse_data&&(w.browse_data instanceof Error?H.initialError=w.browse_data:H.initialData=w.browse_data,w.browse_columns&&(H.knownColumns=w.browse_columns));let v,G=!1;const F=dt.createReactive({callback:A=>{n(0,v=A)},execFn:z},{id:"browse",...H});F(N,{noResolve:M,...H}),globalThis[Symbol.for("browse")]={get value(){return v}};let c={initialData:void 0,initialError:void 0},k=Ue`select
    g.area_code,
    g.area_name,
    g.stage_label as stage,
    g.status_trend,
    t.trajectory_type,
    -- #376: display label, not the raw key.
    t.trajectory_label,
    t.trajectory_confidence
from gentriduck_marts.gentrification_index as g
left join gentriduck_marts.fct_gentrification_trajectory as t
    on t.city_code = g.city_code and t.area_vintage = 'lor_2021' and t.area_code = g.area_code
where g.variant = 'live_data' and g.area_level = 'plr' and g.city_code = 'BER'
  and g.period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(g.area_code, 1, 2) = '${h.bezirk.value}'
  and g.stage_number is not null
-- #358: the reader's pick if it is in this district, otherwise the table's first row.
order by (g.area_code = '${a}') desc, g.stage_number nulls last, g.area_name, g.area_code
limit 1`,P=`select
    g.area_code,
    g.area_name,
    g.stage_label as stage,
    g.status_trend,
    t.trajectory_type,
    -- #376: display label, not the raw key.
    t.trajectory_label,
    t.trajectory_confidence
from gentriduck_marts.gentrification_index as g
left join gentriduck_marts.fct_gentrification_trajectory as t
    on t.city_code = g.city_code and t.area_vintage = 'lor_2021' and t.area_code = g.area_code
where g.variant = 'live_data' and g.area_level = 'plr' and g.city_code = 'BER'
  and g.period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(g.area_code, 1, 2) = '${h.bezirk.value}'
  and g.stage_number is not null
-- #358: the reader's pick if it is in this district, otherwise the table's first row.
order by (g.area_code = '${a}') desc, g.stage_number nulls last, g.area_name, g.area_code
limit 1`;w.spotlight_data&&(w.spotlight_data instanceof Error?c.initialError=w.spotlight_data:c.initialData=w.spotlight_data,w.spotlight_columns&&(c.knownColumns=w.spotlight_columns));let l,C=!1;const se=dt.createReactive({callback:A=>{n(3,l=A)},execFn:z},{id:"spotlight",...c});return se(P,{noResolve:k,...c}),globalThis[Symbol.for("spotlight")]={get value(){return l}},f.$$set=A=>{"data"in A&&n(5,x=A.data)},f.$$.update=()=>{var A,te,ae,Y,ee;f.$$.dirty&32&&n(6,{data:w={},customFormattingSettings:q,__db:U}=x,w),f.$$.dirty&64&&zt.set(Object.keys(w).length>0),f.$$.dirty&131072&&o.params,f.$$.dirty&128&&n(9,M=Ue`-- #358: stage_label / status_trend come from gentrification_index (live_data only, spec §1-§2);
-- default order is the cycle position (stage_number, NULLs last), then name, then code as a
-- deterministic tie-break (spec §3). Only areas with a current stage are listed (spec §5 wording).
select
    area_code,
    area_name,
    -- which district this result belongs to, so the spotlight picker below only mounts once the
    -- result for the CURRENT district has loaded (its default is this result's first row).
    '${h.bezirk.value}' as district_code,
    stage_number,
    stage_label as stage,
    status_trend,
    -- Exact-code drill-down (#150): every area is one click from its full page, not just the
    -- spotlight below. I2 (#219): area moved under /berlin/area.
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${h.bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`),f.$$.dirty&128&&n(10,N=`-- #358: stage_label / status_trend come from gentrification_index (live_data only, spec §1-§2);
-- default order is the cycle position (stage_number, NULLs last), then name, then code as a
-- deterministic tie-break (spec §3). Only areas with a current stage are listed (spec §5 wording).
select
    area_code,
    area_name,
    -- which district this result belongs to, so the spotlight picker below only mounts once the
    -- result for the CURRENT district has loaded (its default is this result's first row).
    '${h.bezirk.value}' as district_code,
    stage_number,
    stage_label as stage,
    status_trend,
    -- Exact-code drill-down (#150): every area is one click from its full page, not just the
    -- spotlight below. I2 (#219): area moved under /berlin/area.
    '/berlin/area/' || area_code as area_link
from gentriduck_marts.gentrification_index
where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  and period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(area_code, 1, 2) = '${h.bezirk.value}'
  and stage_number is not null
order by stage_number nulls last, area_name, area_code`),f.$$.dirty&3840&&(M||!G?M||(F(N,{noResolve:M,...H}),n(11,G=!0)):F(N,{noResolve:M})),f.$$.dirty&128&&n(2,t="spot_"+(((A=h.bezirk)==null?void 0:A.value)??"")),f.$$.dirty&132&&n(16,a=String(((te=h[t])==null?void 0:te.value)??"").replaceAll("'","")),f.$$.dirty&65664&&n(13,k=Ue`select
    g.area_code,
    g.area_name,
    g.stage_label as stage,
    g.status_trend,
    t.trajectory_type,
    -- #376: display label, not the raw key.
    t.trajectory_label,
    t.trajectory_confidence
from gentriduck_marts.gentrification_index as g
left join gentriduck_marts.fct_gentrification_trajectory as t
    on t.city_code = g.city_code and t.area_vintage = 'lor_2021' and t.area_code = g.area_code
where g.variant = 'live_data' and g.area_level = 'plr' and g.city_code = 'BER'
  and g.period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(g.area_code, 1, 2) = '${h.bezirk.value}'
  and g.stage_number is not null
-- #358: the reader's pick if it is in this district, otherwise the table's first row.
order by (g.area_code = '${a}') desc, g.stage_number nulls last, g.area_name, g.area_code
limit 1`),f.$$.dirty&65664&&n(14,P=`select
    g.area_code,
    g.area_name,
    g.stage_label as stage,
    g.status_trend,
    t.trajectory_type,
    -- #376: display label, not the raw key.
    t.trajectory_label,
    t.trajectory_confidence
from gentriduck_marts.gentrification_index as g
left join gentriduck_marts.fct_gentrification_trajectory as t
    on t.city_code = g.city_code and t.area_vintage = 'lor_2021' and t.area_code = g.area_code
where g.variant = 'live_data' and g.area_level = 'plr' and g.city_code = 'BER'
  and g.period_yyyymm = (
      select max(period_yyyymm) from gentriduck_marts.gentrification_index
      where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
  )
  and substr(g.area_code, 1, 2) = '${h.bezirk.value}'
  and g.stage_number is not null
-- #358: the reader's pick if it is in this district, otherwise the table's first row.
order by (g.area_code = '${a}') desc, g.stage_number nulls last, g.area_name, g.area_code
limit 1`),f.$$.dirty&61440&&(k||!C?k||(se(P,{noResolve:k,...c}),n(15,C=!0)):se(P,{noResolve:k})),f.$$.dirty&1&&n(1,s=(ae=v==null?void 0:v[0])==null?void 0:ae.area_code),f.$$.dirty&131&&n(4,u=!!s&&((Y=v==null?void 0:v[0])==null?void 0:Y.district_code)===((ee=h.bezirk)==null?void 0:ee.value))},[v,s,t,l,u,x,w,h,H,M,N,G,c,k,P,C,a,o]}class $a extends Et{constructor(r){super(),Tt(this,r,ea,Jt,gt,{data:5})}}export{$a as component};
