import{s as ot,d as l,i as c,a as De,b as y,c as f,h as ct,e as w,f as Pe,k as I,l as p,m as v,n as Ze,o as dt,p as _t,q as mt,r as ut,u as ne,j as pe,t as ye,g as ft}from"../chunks/scheduler.wXRIqz25.js";import{S as pt,i as yt,d as R,t as k,a as b,c as Ae,m as B,b as H,e as M,g as Fe}from"../chunks/index.uz5rP6Z2.js";import{F as ht}from"../chunks/FooterNav.REYSnvqk.js";import{H as gt}from"../chunks/Hero.C0o6T8tj.js";import{T as bt}from"../chunks/TrajectoryLegend.CSrRD1j4.js";import{D as et,C as ee}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DY6EZ25a.js";import{w as wt}from"../chunks/entry.D70xqLjQ.js";import{A as vt}from"../chunks/Alert.B8qUuXfp.js";import{e as $t,s as kt,Q as Ie,p as xt,a as tt,r as at,C as jt}from"../chunks/inferColumnTypes.BOYzjU5u.js";import{h as fe}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Tt}from"../chunks/stores.B9edxtqY.js";import{Q as Ne}from"../chunks/QueryViewer.JI7xtbep.js";import{B as Ct}from"../chunks/BarChart.m9qzGDhR.js";import{L as Et}from"../chunks/LineChart.B__o1hSA.js";import{p as Rt}from"../chunks/profile.BW8tN6E9.js";function Bt(m){let a,s=$.title+"",t;return{c(){a=v("h1"),t=ye(s),this.h()},l(o){a=w(o,"H1",{class:!0});var d=ft(a);t=pe(d,s),d.forEach(l),this.h()},h(){y(a,"class","title")},m(o,d){c(o,a,d),De(a,t)},p:ne,d(o){o&&l(a)}}}function Ht(m){return{c(){this.h()},l(a){this.h()},h(){document.title="Evidence"},m:ne,p:ne,d:ne}}function Mt(m){let a,s,t,o,d;return document.title=a=$.title,{c(){s=p(),t=v("meta"),o=p(),d=v("meta"),this.h()},l(i){s=f(i),t=w(i,"META",{property:!0,content:!0}),o=f(i),d=w(i,"META",{name:!0,content:!0}),this.h()},h(){var i,_;y(t,"property","og:title"),y(t,"content",((i=$.og)==null?void 0:i.title)??$.title),y(d,"name","twitter:title"),y(d,"content",((_=$.og)==null?void 0:_.title)??$.title)},m(i,_){c(i,s,_),c(i,t,_),c(i,o,_),c(i,d,_)},p(i,_){_&0&&a!==(a=$.title)&&(document.title=a)},d(i){i&&(l(s),l(t),l(o),l(d))}}}function Lt(m){var d,i;let a,s,t=($.description||((d=$.og)==null?void 0:d.description))&&St(),o=((i=$.og)==null?void 0:i.image)&&qt();return{c(){t&&t.c(),a=p(),o&&o.c(),s=Pe()},l(_){t&&t.l(_),a=f(_),o&&o.l(_),s=Pe()},m(_,g){t&&t.m(_,g),c(_,a,g),o&&o.m(_,g),c(_,s,g)},p(_,g){var x,j;($.description||(x=$.og)!=null&&x.description)&&t.p(_,g),(j=$.og)!=null&&j.image&&o.p(_,g)},d(_){_&&(l(a),l(s)),t&&t.d(_),o&&o.d(_)}}}function St(m){let a,s,t,o,d;return{c(){a=v("meta"),s=p(),t=v("meta"),o=p(),d=v("meta"),this.h()},l(i){a=w(i,"META",{name:!0,content:!0}),s=f(i),t=w(i,"META",{property:!0,content:!0}),o=f(i),d=w(i,"META",{name:!0,content:!0}),this.h()},h(){var i,_,g;y(a,"name","description"),y(a,"content",$.description??((i=$.og)==null?void 0:i.description)),y(t,"property","og:description"),y(t,"content",((_=$.og)==null?void 0:_.description)??$.description),y(d,"name","twitter:description"),y(d,"content",((g=$.og)==null?void 0:g.description)??$.description)},m(i,_){c(i,a,_),c(i,s,_),c(i,t,_),c(i,o,_),c(i,d,_)},p:ne,d(i){i&&(l(a),l(s),l(t),l(o),l(d))}}}function qt(m){let a,s,t;return{c(){a=v("meta"),s=p(),t=v("meta"),this.h()},l(o){a=w(o,"META",{property:!0,content:!0}),s=f(o),t=w(o,"META",{name:!0,content:!0}),this.h()},h(){var o,d;y(a,"property","og:image"),y(a,"content",tt((o=$.og)==null?void 0:o.image)),y(t,"name","twitter:image"),y(t,"content",tt((d=$.og)==null?void 0:d.image))},m(o,d){c(o,a,d),c(o,s,d),c(o,t,d)},p:ne,d(o){o&&(l(a),l(s),l(t))}}}function At(m){let a,s="How to read status:",t,o,d="1 = least deprived",i,_,g="4 = most deprived",x,j,r="falling",h,T,Y="negative",J,D,Q="less",P,C,K="methodology & data sources",z;return{c(){a=v("b"),a.textContent=s,t=ye(" the official status scale runs "),o=v("b"),o.textContent=d,i=ye(` to
  `),_=v("b"),_.textContent=g,x=ye(", so a "),j=v("b"),j.textContent=r,h=ye(" line or a "),T=v("b"),T.textContent=Y,J=ye(` change means an area became
  `),D=v("b"),D.textContent=Q,P=ye(` deprived (its official status rose). "Rose" is not automatically good news for existing
  residents — rising status is also the signature of gentrification, and can reflect displacement as
  easily as incumbent social mobility. See the
  `),C=v("a"),C.textContent=K,z=ye(` page for the full picture. Berlin's area
  boundaries were redrawn in 2021; the movers table below is computed on the current (2021+)
  boundaries so it lines up with the map and the area drill-down.`),this.h()},l(u){a=w(u,"B",{"data-svelte-h":!0}),I(a)!=="svelte-194jxrl"&&(a.textContent=s),t=pe(u," the official status scale runs "),o=w(u,"B",{"data-svelte-h":!0}),I(o)!=="svelte-1bcgix4"&&(o.textContent=d),i=pe(u,` to
  `),_=w(u,"B",{"data-svelte-h":!0}),I(_)!=="svelte-1cr3k8t"&&(_.textContent=g),x=pe(u,", so a "),j=w(u,"B",{"data-svelte-h":!0}),I(j)!=="svelte-164rnor"&&(j.textContent=r),h=pe(u," line or a "),T=w(u,"B",{"data-svelte-h":!0}),I(T)!=="svelte-1kmedgd"&&(T.textContent=Y),J=pe(u,` change means an area became
  `),D=w(u,"B",{"data-svelte-h":!0}),I(D)!=="svelte-u149sn"&&(D.textContent=Q),P=pe(u,` deprived (its official status rose). "Rose" is not automatically good news for existing
  residents — rising status is also the signature of gentrification, and can reflect displacement as
  easily as incumbent social mobility. See the
  `),C=w(u,"A",{href:!0,"data-svelte-h":!0}),I(C)!=="svelte-3zcnok"&&(C.textContent=K),z=pe(u,` page for the full picture. Berlin's area
  boundaries were redrawn in 2021; the movers table below is computed on the current (2021+)
  boundaries so it lines up with the map and the area drill-down.`),this.h()},h(){y(C,"href","/gentriduck/methodology")},m(u,L){c(u,a,L),c(u,t,L),c(u,o,L),c(u,i,L),c(u,_,L),c(u,x,L),c(u,j,L),c(u,h,L),c(u,T,L),c(u,J,L),c(u,D,L),c(u,P,L),c(u,C,L),c(u,z,L)},p:ne,d(u){u&&(l(a),l(t),l(o),l(i),l(_),l(x),l(j),l(h),l(T),l(J),l(D),l(P),l(C),l(z))}}}function rt(m){let a,s;return a=new Ne({props:{queryID:"citywide_trend",queryResult:m[0]}}),{c(){M(a.$$.fragment)},l(t){H(a.$$.fragment,t)},m(t,o){B(a,t,o),s=!0},p(t,o){const d={};o[0]&1&&(d.queryResult=t[0]),a.$set(d)},i(t){s||(b(a.$$.fragment,t),s=!0)},o(t){k(a.$$.fragment,t),s=!1},d(t){R(a,t)}}}function it(m){let a,s;return a=new Ne({props:{queryID:"improvers",queryResult:m[1]}}),{c(){M(a.$$.fragment)},l(t){H(a.$$.fragment,t)},m(t,o){B(a,t,o),s=!0},p(t,o){const d={};o[0]&2&&(d.queryResult=t[1]),a.$set(d)},i(t){s||(b(a.$$.fragment,t),s=!0)},o(t){k(a.$$.fragment,t),s=!1},d(t){R(a,t)}}}function Ft(m){let a,s,t,o,d,i,_,g,x,j;return a=new ee({props:{id:"area_name",title:"Neighbourhood (PLR)"}}),t=new ee({props:{id:"status_2021",title:"Status 2021"}}),d=new ee({props:{id:"status_2025",title:"Status 2025"}}),_=new ee({props:{id:"status_delta",title:"Change",fmt:"+0;-0"}}),x=new ee({props:{id:"trajectory_label",title:"Status trajectory"}}),{c(){M(a.$$.fragment),s=p(),M(t.$$.fragment),o=p(),M(d.$$.fragment),i=p(),M(_.$$.fragment),g=p(),M(x.$$.fragment)},l(r){H(a.$$.fragment,r),s=f(r),H(t.$$.fragment,r),o=f(r),H(d.$$.fragment,r),i=f(r),H(_.$$.fragment,r),g=f(r),H(x.$$.fragment,r)},m(r,h){B(a,r,h),c(r,s,h),B(t,r,h),c(r,o,h),B(d,r,h),c(r,i,h),B(_,r,h),c(r,g,h),B(x,r,h),j=!0},p:ne,i(r){j||(b(a.$$.fragment,r),b(t.$$.fragment,r),b(d.$$.fragment,r),b(_.$$.fragment,r),b(x.$$.fragment,r),j=!0)},o(r){k(a.$$.fragment,r),k(t.$$.fragment,r),k(d.$$.fragment,r),k(_.$$.fragment,r),k(x.$$.fragment,r),j=!1},d(r){r&&(l(s),l(o),l(i),l(g)),R(a,r),R(t,r),R(d,r),R(_,r),R(x,r)}}}function st(m){let a,s;return a=new Ne({props:{queryID:"decliners",queryResult:m[2]}}),{c(){M(a.$$.fragment)},l(t){H(a.$$.fragment,t)},m(t,o){B(a,t,o),s=!0},p(t,o){const d={};o[0]&4&&(d.queryResult=t[2]),a.$set(d)},i(t){s||(b(a.$$.fragment,t),s=!0)},o(t){k(a.$$.fragment,t),s=!1},d(t){R(a,t)}}}function It(m){let a,s,t,o,d,i,_,g,x,j;return a=new ee({props:{id:"area_name",title:"Neighbourhood (PLR)"}}),t=new ee({props:{id:"status_2021",title:"Status 2021"}}),d=new ee({props:{id:"status_2025",title:"Status 2025"}}),_=new ee({props:{id:"status_delta",title:"Change",fmt:"+0;-0"}}),x=new ee({props:{id:"trajectory_label",title:"Status trajectory"}}),{c(){M(a.$$.fragment),s=p(),M(t.$$.fragment),o=p(),M(d.$$.fragment),i=p(),M(_.$$.fragment),g=p(),M(x.$$.fragment)},l(r){H(a.$$.fragment,r),s=f(r),H(t.$$.fragment,r),o=f(r),H(d.$$.fragment,r),i=f(r),H(_.$$.fragment,r),g=f(r),H(x.$$.fragment,r)},m(r,h){B(a,r,h),c(r,s,h),B(t,r,h),c(r,o,h),B(d,r,h),c(r,i,h),B(_,r,h),c(r,g,h),B(x,r,h),j=!0},p:ne,i(r){j||(b(a.$$.fragment,r),b(t.$$.fragment,r),b(d.$$.fragment,r),b(_.$$.fragment,r),b(x.$$.fragment,r),j=!0)},o(r){k(a.$$.fragment,r),k(t.$$.fragment,r),k(d.$$.fragment,r),k(_.$$.fragment,r),k(x.$$.fragment,r),j=!1},d(r){r&&(l(s),l(o),l(i),l(g)),R(a,r),R(t,r),R(d,r),R(_,r),R(x,r)}}}function nt(m){let a,s;return a=new Ne({props:{queryID:"trajectory_mix",queryResult:m[3]}}),{c(){M(a.$$.fragment)},l(t){H(a.$$.fragment,t)},m(t,o){B(a,t,o),s=!0},p(t,o){const d={};o[0]&8&&(d.queryResult=t[3]),a.$set(d)},i(t){s||(b(a.$$.fragment,t),s=!0)},o(t){k(a.$$.fragment,t),s=!1},d(t){R(a,t)}}}function Dt(m){let a,s,t,o,d,i,_,g,x=`To inspect any single area, use the district browser on the
<a href="/gentriduck/berlin/area-detail" class="markdown">area detail</a> page. This page covers Berlin; Hamburg has its own
<a href="/gentriduck/hamburg/time-series" class="markdown">time series page</a>.`,j,r,h,T,Y='<a href="#berlin-citywide-social-status-over-time">Berlin, citywide: social status over time</a>',J,D,Q,P,C,K=`The line stitches together two boundary systems across the 2021 redistricting — read it as one long
trend, not a break at 2021.`,z,u,L='<a href="#which-neighbourhoods-moved-the-most-2021--2025">Which neighbourhoods moved the most (2021 → 2025)</a>',W,N,le="Over the three most recent official editions, these areas' official social status changed the most.",oe,G,be='<a href="#status-rose-the-most-toward-less-deprived">Status rose the most (toward <em class="markdown">less</em> deprived)</a>',X,O,U,ce,V,we='<a href="#status-fell-the-most-toward-more-deprived">Status fell the most (toward <em class="markdown">more</em> deprived)</a>',ve,E,Z,je,te,Ue='<a href="#how-neighbourhoods-trajectories-break-down">How neighbourhoods&#39; trajectories break down</a>',Te,de,Je=`Every area's path across the recent editions is classified into a status trajectory. Here is how
Berlin's neighbourhoods distribute across those trajectories.`,Ce,$e,_e,Ee,he,Re,ae,ze='<a href="#honest-caveats">Honest caveats</a>',Be,me,Ge=`<li class="markdown"><strong class="markdown">&quot;Rose&quot; is not automatically good news for existing residents</strong> — rising status (a falling
status-index line) is also the signature of gentrification, and can reflect displacement as
easily as incumbent social mobility; see the alert above for the full decoder.</li> <li class="markdown">The citywide trend line <strong class="markdown">stitches together two boundary systems</strong> across Berlin&#39;s 2021
redistricting — read it as one long trend, not a break at 2021.</li> <li class="markdown">The &quot;biggest movers&quot; tables are computed on the <strong class="markdown">current (2021+) boundaries only</strong>, so they
line up with the map and area drill-down, but do not extend before 2021.</li>`,He,re,Ve='<a href="#where-next">Where next</a>',Me,ue,We=`Click any row above to open that exact neighbourhood&#39;s full breakdown — status trajectory,
commercial mix, and price/rent. To browse by district instead, use the
<a href="/gentriduck/berlin/area-detail" class="markdown">area detail page</a>, or see the citywide <a href="/gentriduck/berlin/maps" class="markdown">maps</a> and the
<a href="/gentriduck/" class="markdown">home page</a> for the current index and stage typology.`,Le,ke,Se,ge,qe,ie=typeof $<"u"&&$.title&&$.hide_title!==!0&&Bt();function lt(e,n){return typeof $<"u"&&$.title?Mt:Ht}let xe=lt()(m),se=typeof $=="object"&&Lt();i=new gt({props:{compact:!0,eyebrow:"Chapter 3 — The Evidence",title:"Time series — how Berlin has moved",lede:"Rather than making you guess one of Berlin's ~540 planning areas from a dropdown, this page zooms out: how the city as a whole has moved across the official social-monitoring reports, and which neighbourhoods moved the most."}}),r=new vt({props:{status:"info",$$slots:{default:[At]},$$scope:{ctx:m}}});let S=m[0]&&rt(m);Q=new Et({props:{data:m[0],x:"snapshot_year",y:"median_status_index",title:"City-wide median social status, Berlin (1 = least deprived … 4 = most deprived)",yAxisTitle:"Median status class"}});let q=m[1]&&it(m);U=new et({props:{data:m[1],rows:"12",rowShading:"true",emptySet:"warn",link:"area_link",$$slots:{default:[Ft]},$$scope:{ctx:m}}});let A=m[2]&&st(m);Z=new et({props:{data:m[2],rows:"12",rowShading:"true",emptySet:"warn",link:"area_link",$$slots:{default:[It]},$$scope:{ctx:m}}});let F=m[3]&&nt(m);return _e=new Ct({props:{data:m[3],x:"trajectory_label",y:"area_count",swapXY:"true",title:"Berlin neighbourhoods by status trajectory (2021 → 2025)",yAxisTitle:"Number of areas",chartAreaHeight:"260",echartsOptions:m[4]}}),he=new bt({}),ge=new ht({}),{c(){ie&&ie.c(),a=p(),xe.c(),s=v("meta"),t=v("meta"),se&&se.c(),o=Pe(),d=p(),M(i.$$.fragment),_=p(),g=v("p"),g.innerHTML=x,j=p(),M(r.$$.fragment),h=p(),T=v("h2"),T.innerHTML=Y,J=p(),S&&S.c(),D=p(),M(Q.$$.fragment),P=p(),C=v("p"),C.textContent=K,z=p(),u=v("h2"),u.innerHTML=L,W=p(),N=v("p"),N.textContent=le,oe=p(),G=v("h3"),G.innerHTML=be,X=p(),q&&q.c(),O=p(),M(U.$$.fragment),ce=p(),V=v("h3"),V.innerHTML=we,ve=p(),A&&A.c(),E=p(),M(Z.$$.fragment),je=p(),te=v("h2"),te.innerHTML=Ue,Te=p(),de=v("p"),de.textContent=Je,Ce=p(),F&&F.c(),$e=p(),M(_e.$$.fragment),Ee=p(),M(he.$$.fragment),Re=p(),ae=v("h2"),ae.innerHTML=ze,Be=p(),me=v("ul"),me.innerHTML=Ge,He=p(),re=v("h2"),re.innerHTML=Ve,Me=p(),ue=v("p"),ue.innerHTML=We,Le=p(),ke=v("hr"),Se=p(),M(ge.$$.fragment),this.h()},l(e){ie&&ie.l(e),a=f(e);const n=ct("svelte-2igo1p",document.head);xe.l(n),s=w(n,"META",{name:!0,content:!0}),t=w(n,"META",{name:!0,content:!0}),se&&se.l(n),o=Pe(),n.forEach(l),d=f(e),H(i.$$.fragment,e),_=f(e),g=w(e,"P",{class:!0,"data-svelte-h":!0}),I(g)!=="svelte-1w6gj86"&&(g.innerHTML=x),j=f(e),H(r.$$.fragment,e),h=f(e),T=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),I(T)!=="svelte-1od655g"&&(T.innerHTML=Y),J=f(e),S&&S.l(e),D=f(e),H(Q.$$.fragment,e),P=f(e),C=w(e,"P",{class:!0,"data-svelte-h":!0}),I(C)!=="svelte-lluer7"&&(C.textContent=K),z=f(e),u=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),I(u)!=="svelte-5piksh"&&(u.innerHTML=L),W=f(e),N=w(e,"P",{class:!0,"data-svelte-h":!0}),I(N)!=="svelte-1wapa1l"&&(N.textContent=le),oe=f(e),G=w(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),I(G)!=="svelte-nhpc6o"&&(G.innerHTML=be),X=f(e),q&&q.l(e),O=f(e),H(U.$$.fragment,e),ce=f(e),V=w(e,"H3",{class:!0,id:!0,"data-svelte-h":!0}),I(V)!=="svelte-1peusy2"&&(V.innerHTML=we),ve=f(e),A&&A.l(e),E=f(e),H(Z.$$.fragment,e),je=f(e),te=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),I(te)!=="svelte-9rza0p"&&(te.innerHTML=Ue),Te=f(e),de=w(e,"P",{class:!0,"data-svelte-h":!0}),I(de)!=="svelte-1avs97a"&&(de.textContent=Je),Ce=f(e),F&&F.l(e),$e=f(e),H(_e.$$.fragment,e),Ee=f(e),H(he.$$.fragment,e),Re=f(e),ae=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),I(ae)!=="svelte-ad0syq"&&(ae.innerHTML=ze),Be=f(e),me=w(e,"UL",{class:!0,"data-svelte-h":!0}),I(me)!=="svelte-9eypgt"&&(me.innerHTML=Ge),He=f(e),re=w(e,"H2",{class:!0,id:!0,"data-svelte-h":!0}),I(re)!=="svelte-1v8k4cs"&&(re.innerHTML=Ve),Me=f(e),ue=w(e,"P",{class:!0,"data-svelte-h":!0}),I(ue)!=="svelte-dt8t97"&&(ue.innerHTML=We),Le=f(e),ke=w(e,"HR",{class:!0}),Se=f(e),H(ge.$$.fragment,e),this.h()},h(){y(s,"name","twitter:card"),y(s,"content","summary_large_image"),y(t,"name","twitter:site"),y(t,"content","@evidence_dev"),y(g,"class","markdown"),y(T,"class","markdown"),y(T,"id","berlin-citywide-social-status-over-time"),y(C,"class","markdown"),y(u,"class","markdown"),y(u,"id","which-neighbourhoods-moved-the-most-2021--2025"),y(N,"class","markdown"),y(G,"class","markdown"),y(G,"id","status-rose-the-most-toward-less-deprived"),y(V,"class","markdown"),y(V,"id","status-fell-the-most-toward-more-deprived"),y(te,"class","markdown"),y(te,"id","how-neighbourhoods-trajectories-break-down"),y(de,"class","markdown"),y(ae,"class","markdown"),y(ae,"id","honest-caveats"),y(me,"class","markdown"),y(re,"class","markdown"),y(re,"id","where-next"),y(ue,"class","markdown"),y(ke,"class","markdown")},m(e,n){ie&&ie.m(e,n),c(e,a,n),xe.m(document.head,null),De(document.head,s),De(document.head,t),se&&se.m(document.head,null),De(document.head,o),c(e,d,n),B(i,e,n),c(e,_,n),c(e,g,n),c(e,j,n),B(r,e,n),c(e,h,n),c(e,T,n),c(e,J,n),S&&S.m(e,n),c(e,D,n),B(Q,e,n),c(e,P,n),c(e,C,n),c(e,z,n),c(e,u,n),c(e,W,n),c(e,N,n),c(e,oe,n),c(e,G,n),c(e,X,n),q&&q.m(e,n),c(e,O,n),B(U,e,n),c(e,ce,n),c(e,V,n),c(e,ve,n),A&&A.m(e,n),c(e,E,n),B(Z,e,n),c(e,je,n),c(e,te,n),c(e,Te,n),c(e,de,n),c(e,Ce,n),F&&F.m(e,n),c(e,$e,n),B(_e,e,n),c(e,Ee,n),B(he,e,n),c(e,Re,n),c(e,ae,n),c(e,Be,n),c(e,me,n),c(e,He,n),c(e,re,n),c(e,Me,n),c(e,ue,n),c(e,Le,n),c(e,ke,n),c(e,Se,n),B(ge,e,n),qe=!0},p(e,n){typeof $<"u"&&$.title&&$.hide_title!==!0&&ie.p(e,n),xe.p(e,n),typeof $=="object"&&se.p(e,n);const Xe={};n[1]&64&&(Xe.$$scope={dirty:n,ctx:e}),r.$set(Xe),e[0]?S?(S.p(e,n),n[0]&1&&b(S,1)):(S=rt(e),S.c(),b(S,1),S.m(D.parentNode,D)):S&&(Fe(),k(S,1,1,()=>{S=null}),Ae());const Ye={};n[0]&1&&(Ye.data=e[0]),Q.$set(Ye),e[1]?q?(q.p(e,n),n[0]&2&&b(q,1)):(q=it(e),q.c(),b(q,1),q.m(O.parentNode,O)):q&&(Fe(),k(q,1,1,()=>{q=null}),Ae());const Qe={};n[0]&2&&(Qe.data=e[1]),n[1]&64&&(Qe.$$scope={dirty:n,ctx:e}),U.$set(Qe),e[2]?A?(A.p(e,n),n[0]&4&&b(A,1)):(A=st(e),A.c(),b(A,1),A.m(E.parentNode,E)):A&&(Fe(),k(A,1,1,()=>{A=null}),Ae());const Oe={};n[0]&4&&(Oe.data=e[2]),n[1]&64&&(Oe.$$scope={dirty:n,ctx:e}),Z.$set(Oe),e[3]?F?(F.p(e,n),n[0]&8&&b(F,1)):(F=nt(e),F.c(),b(F,1),F.m($e.parentNode,$e)):F&&(Fe(),k(F,1,1,()=>{F=null}),Ae());const Ke={};n[0]&8&&(Ke.data=e[3]),_e.$set(Ke)},i(e){qe||(b(i.$$.fragment,e),b(r.$$.fragment,e),b(S),b(Q.$$.fragment,e),b(q),b(U.$$.fragment,e),b(A),b(Z.$$.fragment,e),b(F),b(_e.$$.fragment,e),b(he.$$.fragment,e),b(ge.$$.fragment,e),qe=!0)},o(e){k(i.$$.fragment,e),k(r.$$.fragment,e),k(S),k(Q.$$.fragment,e),k(q),k(U.$$.fragment,e),k(A),k(Z.$$.fragment,e),k(F),k(_e.$$.fragment,e),k(he.$$.fragment,e),k(ge.$$.fragment,e),qe=!1},d(e){e&&(l(a),l(d),l(_),l(g),l(j),l(h),l(T),l(J),l(D),l(P),l(C),l(z),l(u),l(W),l(N),l(oe),l(G),l(X),l(O),l(ce),l(V),l(ve),l(E),l(je),l(te),l(Te),l(de),l(Ce),l($e),l(Ee),l(Re),l(ae),l(Be),l(me),l(He),l(re),l(Me),l(ue),l(Le),l(ke),l(Se)),ie&&ie.d(e),xe.d(e),l(s),l(t),se&&se.d(e),l(o),R(i,e),R(r,e),S&&S.d(e),R(Q,e),q&&q.d(e),R(U,e),A&&A.d(e),R(Z,e),F&&F.d(e),R(_e,e),R(he,e),R(ge,e)}}}const $={title:"Time series — how Berlin has moved"};function Pt(m,a,s){let t,o;Ze(m,Tt,E=>s(23,t=E)),Ze(m,at,E=>s(29,o=E));let{data:d}=a,{data:i={},customFormattingSettings:_,__db:g,inputs:x}=d;dt(at,o="401e524d62809191351872e12f36f0f3",o);let j=$t(wt(x));_t(j.subscribe(E=>x=E)),mt(jt,{getCustomFormats:()=>_.customFormats||[]});const r=(E,Z)=>Rt(g.query,E,{query_name:Z});kt(r),t.params,ut(()=>!0);let h={initialData:void 0,initialError:void 0},T=fe`select
    snapshot_year,
    median(status_index) as median_status_index,
    count(*) filter (where not is_uninhabited) as areas_reporting
from gentriduck_marts.fct_gentrification_change
where city_code = 'BER'
group by all
order by snapshot_year`,Y=`select
    snapshot_year,
    median(status_index) as median_status_index,
    count(*) filter (where not is_uninhabited) as areas_reporting
from gentriduck_marts.fct_gentrification_change
where city_code = 'BER'
group by all
order by snapshot_year`;i.citywide_trend_data&&(i.citywide_trend_data instanceof Error?h.initialError=i.citywide_trend_data:h.initialData=i.citywide_trend_data,i.citywide_trend_columns&&(h.knownColumns=i.citywide_trend_columns));let J,D=!1;const Q=Ie.createReactive({callback:E=>{s(0,J=E)},execFn:r},{id:"citywide_trend",...h});Q(Y,{noResolve:T,...h}),globalThis[Symbol.for("citywide_trend")]={get value(){return J}};let P={initialData:void 0,initialError:void 0},C=fe`select
    g.area_name,
    -- Exact-code drill-down (#150): area/[code] resolves lor_2021 PLR codes only.
    -- I2 (#219): area moved under /berlin/area. DataTable's own link mechanism is basePath-aware
    -- (unlike AreaMap's raw window.location click-through), so no base-path interpolation is
    -- needed here (NB: literal "dollar-brace-base" text would be evaluated by Evidence's SQL
    -- block compiler as a JS template expression even inside a comment -- avoid writing it here).
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta < 0
order by t.status_delta asc, g.area_name
limit 12`,K=`select
    g.area_name,
    -- Exact-code drill-down (#150): area/[code] resolves lor_2021 PLR codes only.
    -- I2 (#219): area moved under /berlin/area. DataTable's own link mechanism is basePath-aware
    -- (unlike AreaMap's raw window.location click-through), so no base-path interpolation is
    -- needed here (NB: literal "dollar-brace-base" text would be evaluated by Evidence's SQL
    -- block compiler as a JS template expression even inside a comment -- avoid writing it here).
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta < 0
order by t.status_delta asc, g.area_name
limit 12`;i.improvers_data&&(i.improvers_data instanceof Error?P.initialError=i.improvers_data:P.initialData=i.improvers_data,i.improvers_columns&&(P.knownColumns=i.improvers_columns));let z,u=!1;const L=Ie.createReactive({callback:E=>{s(1,z=E)},execFn:r},{id:"improvers",...P});L(K,{noResolve:C,...P}),globalThis[Symbol.for("improvers")]={get value(){return z}};let W={initialData:void 0,initialError:void 0},N=fe`select
    g.area_name,
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta > 0
order by t.status_delta desc, g.area_name
limit 12`,le=`select
    g.area_name,
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta > 0
order by t.status_delta desc, g.area_name
limit 12`;i.decliners_data&&(i.decliners_data instanceof Error?W.initialError=i.decliners_data:W.initialData=i.decliners_data,i.decliners_columns&&(W.knownColumns=i.decliners_columns));let oe,G=!1;const be=Ie.createReactive({callback:E=>{s(2,oe=E)},execFn:r},{id:"decliners",...W});be(le,{noResolve:N,...W}),globalThis[Symbol.for("decliners")]={get value(){return oe}};let X={initialData:void 0,initialError:void 0},O=fe`select
    -- #376: display label, not the raw key.
    trajectory_label,
    count(*) as area_count
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'BER' and area_vintage = 'lor_2021'
group by all
order by area_count desc`,U=`select
    -- #376: display label, not the raw key.
    trajectory_label,
    count(*) as area_count
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'BER' and area_vintage = 'lor_2021'
group by all
order by area_count desc`;i.trajectory_mix_data&&(i.trajectory_mix_data instanceof Error?X.initialError=i.trajectory_mix_data:X.initialData=i.trajectory_mix_data,i.trajectory_mix_columns&&(X.knownColumns=i.trajectory_mix_columns));let ce,V=!1;const we=Ie.createReactive({callback:E=>{s(3,ce=E)},execFn:r},{id:"trajectory_mix",...X});we(U,{noResolve:O,...X}),globalThis[Symbol.for("trajectory_mix")]={get value(){return ce}};const ve={xAxis:{minInterval:1},yAxis:{axisLabel:{width:130,overflow:"break",interval:0,hideOverlap:!1}},grid:{left:16,containLabel:!0}};return m.$$set=E=>{"data"in E&&s(5,d=E.data)},m.$$.update=()=>{m.$$.dirty[0]&32&&s(6,{data:i={},customFormattingSettings:_,__db:g}=d,i),m.$$.dirty[0]&64&&xt.set(Object.keys(i).length>0),m.$$.dirty[0]&8388608&&t.params,m.$$.dirty[0]&1920&&(T||!D?T||(Q(Y,{noResolve:T,...h}),s(10,D=!0)):Q(Y,{noResolve:T})),m.$$.dirty[0]&30720&&(C||!u?C||(L(K,{noResolve:C,...P}),s(14,u=!0)):L(K,{noResolve:C})),m.$$.dirty[0]&491520&&(N||!G?N||(be(le,{noResolve:N,...W}),s(18,G=!0)):be(le,{noResolve:N})),m.$$.dirty[0]&7864320&&(O||!V?O||(we(U,{noResolve:O,...X}),s(22,V=!0)):we(U,{noResolve:O}))},s(8,T=fe`select
    snapshot_year,
    median(status_index) as median_status_index,
    count(*) filter (where not is_uninhabited) as areas_reporting
from gentriduck_marts.fct_gentrification_change
where city_code = 'BER'
group by all
order by snapshot_year`),s(9,Y=`select
    snapshot_year,
    median(status_index) as median_status_index,
    count(*) filter (where not is_uninhabited) as areas_reporting
from gentriduck_marts.fct_gentrification_change
where city_code = 'BER'
group by all
order by snapshot_year`),s(12,C=fe`select
    g.area_name,
    -- Exact-code drill-down (#150): area/[code] resolves lor_2021 PLR codes only.
    -- I2 (#219): area moved under /berlin/area. DataTable's own link mechanism is basePath-aware
    -- (unlike AreaMap's raw window.location click-through), so no base-path interpolation is
    -- needed here (NB: literal "dollar-brace-base" text would be evaluated by Evidence's SQL
    -- block compiler as a JS template expression even inside a comment -- avoid writing it here).
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta < 0
order by t.status_delta asc, g.area_name
limit 12`),s(13,K=`select
    g.area_name,
    -- Exact-code drill-down (#150): area/[code] resolves lor_2021 PLR codes only.
    -- I2 (#219): area moved under /berlin/area. DataTable's own link mechanism is basePath-aware
    -- (unlike AreaMap's raw window.location click-through), so no base-path interpolation is
    -- needed here (NB: literal "dollar-brace-base" text would be evaluated by Evidence's SQL
    -- block compiler as a JS template expression even inside a comment -- avoid writing it here).
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta < 0
order by t.status_delta asc, g.area_name
limit 12`),s(16,N=fe`select
    g.area_name,
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta > 0
order by t.status_delta desc, g.area_name
limit 12`),s(17,le=`select
    g.area_name,
    '/berlin/area/' || t.area_code as area_link,
    t.status_index_first as status_2021,
    t.status_index_last as status_2025,
    t.status_delta,
    t.trajectory_label
from gentriduck_marts.fct_gentrification_trajectory t
left join (
    select distinct area_code, area_name
    from gentriduck_marts.gentrification_index
    where variant = 'live_data' and area_level = 'plr' and city_code = 'BER'
) g on g.area_code = t.area_code
where t.city_code = 'BER' and t.area_vintage = 'lor_2021' and t.status_delta > 0
order by t.status_delta desc, g.area_name
limit 12`),s(20,O=fe`select
    -- #376: display label, not the raw key.
    trajectory_label,
    count(*) as area_count
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'BER' and area_vintage = 'lor_2021'
group by all
order by area_count desc`),s(21,U=`select
    -- #376: display label, not the raw key.
    trajectory_label,
    count(*) as area_count
from gentriduck_marts.fct_gentrification_trajectory
where city_code = 'BER' and area_vintage = 'lor_2021'
group by all
order by area_count desc`),[J,z,oe,ce,ve,d,i,h,T,Y,D,P,C,K,u,W,N,le,G,X,O,U,V,t]}class ra extends pt{constructor(a){super(),yt(this,a,Pt,Dt,ot,{data:5},null,[-1,-1])}}export{ra as component};
