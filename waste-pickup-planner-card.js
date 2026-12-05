var ge=globalThis,fe=ge.ShadowRoot&&(ge.ShadyCSS===void 0||ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Be=Symbol(),mt=new WeakMap,ee=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==Be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(fe&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&mt.set(e,t))}return t}toString(){return this.cssText}},gt=i=>new ee(typeof i=="string"?i:i+"",void 0,Be),te=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((n,o,r)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new ee(e,i,Be)},ft=(i,t)=>{if(fe)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),o=ge.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=e.cssText,i.appendChild(n)}},Ue=fe?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return gt(e)})(i):i;var{is:sn,defineProperty:ln,getOwnPropertyDescriptor:cn,getOwnPropertyNames:dn,getOwnPropertySymbols:pn,getPrototypeOf:hn}=Object,ye=globalThis,yt=ye.trustedTypes,un=yt?yt.emptyScript:"",mn=ye.reactiveElementPolyfillSupport,ne=(i,t)=>i,Re={toAttribute(i,t){switch(t){case Boolean:i=i?un:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},vt=(i,t)=>!sn(i,t),bt={attribute:!0,type:String,converter:Re,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),ye.litPropertyMetadata??=new WeakMap;var E=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=bt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(t,n,e);o!==void 0&&ln(this.prototype,t,o)}}static getPropertyDescriptor(t,e,n){let{get:o,set:r}=cn(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:o,set(a){let s=o?.call(this);r?.call(this,a),this.requestUpdate(t,s,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??bt}static _$Ei(){if(this.hasOwnProperty(ne("elementProperties")))return;let t=hn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ne("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ne("properties"))){let e=this.properties,n=[...dn(e),...pn(e)];for(let o of n)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,o]of e)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let o=this._$Eu(e,n);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let o of n)e.unshift(Ue(o))}else t!==void 0&&e.push(Ue(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ft(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,n);if(o!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Re).toAttribute(e,n.type);this._$Em=t,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(t,e){let n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let r=n.getPropertyOptions(o),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Re;this._$Em=o;let s=a.fromAttribute(e,r.type);this[o]=s??this._$Ej?.get(o)??s,this._$Em=null}}requestUpdate(t,e,n,o=!1,r){if(t!==void 0){let a=this.constructor;if(o===!1&&(r=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??vt)(r,e)||n.useDefault&&n.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:o,wrapped:r},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,r]of n){let{wrapped:a}=r,s=this[o];a!==!0||this._$AL.has(o)||s===void 0||this.C(o,void 0,r,s)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[ne("elementProperties")]=new Map,E[ne("finalized")]=new Map,mn?.({ReactiveElement:E}),(ye.reactiveElementVersions??=[]).push("2.1.2");var Ge=globalThis,wt=i=>i,be=Ge.trustedTypes,$t=be?be.createPolicy("lit-html",{createHTML:i=>i}):void 0,Fe="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,Ze="?"+S,gn=`<${Ze}>`,M=document,oe=()=>M.createComment(""),re=i=>i===null||typeof i!="object"&&typeof i!="function",qe=Array.isArray,St=i=>qe(i)||typeof i?.[Symbol.iterator]=="function",We=`[ 	
\f\r]`,ie=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xt=/-->/g,_t=/>/g,j=RegExp(`>|${We}(?:([^\\s"'>=/]+)(${We}*=${We}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),kt=/'/g,Ct=/"/g,At=/^(?:script|style|textarea|title)$/i,Ve=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),d=Ve(1),Ln=Ve(2),Nn=Ve(3),A=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Et=new WeakMap,H=M.createTreeWalker(M,129);function zt(i,t){if(!qe(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return $t!==void 0?$t.createHTML(t):t}var Tt=(i,t)=>{let e=i.length-1,n=[],o,r=t===2?"<svg>":t===3?"<math>":"",a=ie;for(let s=0;s<e;s++){let c=i[s],p,u,l=-1,f=0;for(;f<c.length&&(a.lastIndex=f,u=a.exec(c),u!==null);)f=a.lastIndex,a===ie?u[1]==="!--"?a=xt:u[1]!==void 0?a=_t:u[2]!==void 0?(At.test(u[2])&&(o=RegExp("</"+u[2],"g")),a=j):u[3]!==void 0&&(a=j):a===j?u[0]===">"?(a=o??ie,l=-1):u[1]===void 0?l=-2:(l=a.lastIndex-u[2].length,p=u[1],a=u[3]===void 0?j:u[3]==='"'?Ct:kt):a===Ct||a===kt?a=j:a===xt||a===_t?a=ie:(a=j,o=void 0);let g=a===j&&i[s+1].startsWith("/>")?" ":"";r+=a===ie?c+gn:l>=0?(n.push(p),c.slice(0,l)+Fe+c.slice(l)+S+g):c+S+(l===-2?s:g)}return[zt(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},ae=class i{constructor({strings:t,_$litType$:e},n){let o;this.parts=[];let r=0,a=0,s=t.length-1,c=this.parts,[p,u]=Tt(t,e);if(this.el=i.createElement(p,n),H.currentNode=this.el.content,e===2||e===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(o=H.nextNode())!==null&&c.length<s;){if(o.nodeType===1){if(o.hasAttributes())for(let l of o.getAttributeNames())if(l.endsWith(Fe)){let f=u[a++],g=o.getAttribute(l).split(S),v=/([.?@])?(.*)/.exec(f);c.push({type:1,index:r,name:v[2],strings:g,ctor:v[1]==="."?we:v[1]==="?"?$e:v[1]==="@"?xe:L}),o.removeAttribute(l)}else l.startsWith(S)&&(c.push({type:6,index:r}),o.removeAttribute(l));if(At.test(o.tagName)){let l=o.textContent.split(S),f=l.length-1;if(f>0){o.textContent=be?be.emptyScript:"";for(let g=0;g<f;g++)o.append(l[g],oe()),H.nextNode(),c.push({type:2,index:++r});o.append(l[f],oe())}}}else if(o.nodeType===8)if(o.data===Ze)c.push({type:2,index:r});else{let l=-1;for(;(l=o.data.indexOf(S,l+1))!==-1;)c.push({type:7,index:r}),l+=S.length-1}r++}}static createElement(t,e){let n=M.createElement("template");return n.innerHTML=t,n}};function O(i,t,e=i,n){if(t===A)return t;let o=n!==void 0?e._$Co?.[n]:e._$Cl,r=re(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,e,n)),n!==void 0?(e._$Co??=[])[n]=o:e._$Cl=o),o!==void 0&&(t=O(i,o._$AS(i,t.values),o,n)),t}var ve=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,o=(t?.creationScope??M).importNode(e,!0);H.currentNode=o;let r=H.nextNode(),a=0,s=0,c=n[0];for(;c!==void 0;){if(a===c.index){let p;c.type===2?p=new q(r,r.nextSibling,this,t):c.type===1?p=new c.ctor(r,c.name,c.strings,this,t):c.type===6&&(p=new _e(r,this,t)),this._$AV.push(p),c=n[++s]}a!==c?.index&&(r=H.nextNode(),a++)}return H.currentNode=M,o}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},q=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=O(this,t,e),re(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):St(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&re(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=ae.createElement(zt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(e);else{let r=new ve(o,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=Et.get(t.strings);return e===void 0&&Et.set(t.strings,e=new ae(t)),e}k(t){qe(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,o=0;for(let r of t)o===e.length?e.push(n=new i(this.O(oe()),this.O(oe()),this,this.options)):n=e[o],n._$AI(r),o++;o<e.length&&(this._$AR(n&&n._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=wt(t).nextSibling;wt(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},L=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,o,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=h}_$AI(t,e=this,n,o){let r=this.strings,a=!1;if(r===void 0)t=O(this,t,e,0),a=!re(t)||t!==this._$AH&&t!==A,a&&(this._$AH=t);else{let s=t,c,p;for(t=r[0],c=0;c<r.length-1;c++)p=O(this,s[n+c],e,c),p===A&&(p=this._$AH[c]),a||=!re(p)||p!==this._$AH[c],p===h?t=h:t!==h&&(t+=(p??"")+r[c+1]),this._$AH[c]=p}a&&!o&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},we=class extends L{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},$e=class extends L{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},xe=class extends L{constructor(t,e,n,o,r){super(t,e,n,o,r),this.type=5}_$AI(t,e=this){if((t=O(this,t,e,0)??h)===A)return;let n=this._$AH,o=t===h&&n!==h||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==h&&(n===h||o);o&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},_e=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){O(this,t)}},It={M:Fe,P:S,A:Ze,C:1,L:Tt,R:ve,D:St,V:O,I:q,H:L,N:$e,U:xe,B:we,F:_e},fn=Ge.litHtmlPolyfillSupport;fn?.(ae,q),(Ge.litHtmlVersions??=[]).push("3.3.3");var Pt=(i,t,e)=>{let n=e?.renderBefore??t,o=n._$litPart$;if(o===void 0){let r=e?.renderBefore??null;n._$litPart$=o=new q(t.insertBefore(oe(),r),r,void 0,e??{})}return o._$AI(i),o};var Ke=globalThis,k=class extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Pt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};k._$litElement$=!0,k.finalized=!0,Ke.litElementHydrateSupport?.({LitElement:k});var yn=Ke.litElementPolyfillSupport;yn?.({LitElement:k});(Ke.litElementVersions??=[]).push("4.2.2");function N(i){if(!(typeof i!="string"||!i.trim()))try{return Intl.getCanonicalLocales(i.trim().replaceAll("_","-"))[0]}catch{return}}function V(i,t){return N(i)??N(t?.locale?.language)??N(t?.language)??"en"}function ke(i,t,e){return t.get(i.split("-")[0].toLowerCase())??e}var Je=i=>typeof i=="string"&&/^#[\da-f]{6}$/i.test(i),Ye=i=>typeof i=="string"&&/^mdi:[a-z0-9-]+$/.test(i);function se(i){if(typeof i!="string"||!i.startsWith("/local/")||/[?#]/.test(i))return!1;try{let t=i.slice(7).split("/").map(n=>decodeURIComponent(n)),e=t[t.length-1];return t.every(n=>n&&n!=="."&&n!==".."&&!/[\\/%\u0000-\u001f\u007f]/.test(n))&&/\.(avif|gif|jpe?g|png|webp)$/i.test(e)}catch{return!1}}function y(i){return[...new Set(i.entities??(i.entity?[i.entity]:[]))]}function Ce(i){if(!i||typeof i!="object")throw new Error("Choose a waste sensor or calendar.");if(i.entities!==void 0&&(!Array.isArray(i.entities)||i.entities.some(n=>typeof n!="string")))throw new Error("entities must be an array of entity IDs.");if(i.entity&&i.entities)throw new Error("Use entity or entities, not both.");let t=y(i);if(!t.length||t.length>12||t.some(n=>!/^(sensor|calendar)\.[a-z0-9_]+$/.test(n)))throw new Error("Choose 1\u201312 sensor or calendar entities.");if(i.layout!==void 0&&!["compact","hero","schedule","overview","wall"].includes(i.layout))throw new Error("Unknown layout.");if(i.appearance!==void 0&&!["native","modern","minimal"].includes(i.appearance))throw new Error("Unknown appearance.");if(i.density!==void 0&&!["comfortable","compact"].includes(i.density))throw new Error("Unknown density.");for(let[n,o]of[["days_to_show",366],["max_groups",50]]){let r=i[n];if(r!==void 0&&(!Number.isInteger(r)||r<1||r>o))throw new Error(`${n} must be 1\u2013${o}.`)}if(i.evening_hour!==void 0&&(!Number.isInteger(i.evening_hour)||i.evening_hour<0||i.evening_hour>23))throw new Error("evening_hour must be a whole hour, 0\u201323.");for(let n of["show_artwork","show_updated","show_manage_bins","show_source","show_strip"])if(i[n]!==void 0&&typeof i[n]!="boolean")throw new Error(`${n} must be true or false.`);if(i.title!==void 0&&typeof i.title!="string")throw new Error("title must be text.");let e=N(i.locale);if(i.locale!==void 0&&!e)throw new Error("locale must be a language code such as nl or en-GB.");if(i.overrides!==void 0){if(!Array.isArray(i.overrides)||i.overrides.length>100)throw new Error("overrides must contain at most 100 types.");for(let n of i.overrides){if(!n||typeof n.type!="string"||!n.type.trim()||n.source!==void 0&&(typeof n.source!="string"||!/^(sensor|calendar)\.[a-z0-9_]+$/.test(n.source))||n.label!==void 0&&(typeof n.label!="string"||!n.label.trim())||n.name!==void 0&&(typeof n.name!="string"||!n.name.trim())||n.hidden!==void 0&&typeof n.hidden!="boolean"||n.color!==void 0&&!Je(n.color)||n.icon!==void 0&&!Ye(n.icon))throw new Error("Invalid type override. Use an exact type ID or name, mdi icon, and #RRGGBB color.");if(n.picture!==void 0&&!se(n.picture))throw new Error("Use a local picture path such as /local/bins/paper.png.")}}if(i.tap_action){if(!["details","more-info","navigate","none"].includes(i.tap_action.action))throw new Error("Unsupported tap action.");if(i.tap_action.action==="navigate"&&(typeof i.tap_action.navigation_path!="string"||!/^\/(?!\/)/.test(i.tap_action.navigation_path)||/[\\\u0000-\u001f]/.test(i.tap_action.navigation_path)))throw new Error("Navigation requires a local path beginning with /.")}return{...i,...e?{locale:e}:{},entities:i.entities?[...i.entities]:void 0,layout:i.layout??"compact",days_to_show:i.days_to_show??30,max_groups:i.max_groups??5}}function Ee(i){if(typeof i!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(i))return!1;let t=new Date(`${i}T12:00:00Z`);return Number.isFinite(t.getTime())&&t.toISOString().slice(0,10)===i}function J(i,t){let e=new Intl.DateTimeFormat("en-CA",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(i),n=o=>e.find(r=>r.type===o).value;return`${n("year")}-${n("month")}-${n("day")}`}function Dt(i,t){let e=new Intl.DateTimeFormat("en-GB",{timeZone:t,hour:"numeric",hourCycle:"h23"}).formatToParts(i).find(n=>n.type==="hour").value;return Number(e)%24}function bn(i,t,e,n=18){let o=B(t,i);return o===0?"today":o===1&&e>=n?"tonight":"upcoming"}function jt(i,t,e,n=18){if(i.length){if(e>=n){let o=i.findIndex(r=>B(t,r.date)===1);if(o>=0)return{group:i[o],index:o,moment:"tonight"}}return{group:i[0],index:0,moment:bn(i[0].date,t,e,n)}}}function ce(i,t){let e=new Date(`${i}T12:00:00Z`);return e.setUTCDate(e.getUTCDate()+t),e.toISOString().slice(0,10)}function B(i,t){return Math.round((Date.parse(`${t}T12:00:00Z`)-Date.parse(`${i}T12:00:00Z`))/864e5)}var K=(i,t)=>i.charAt(0).toLocaleUpperCase(t)+i.slice(1);function U(i,t,e){let n=B(t,i);return K(n<=1&&n>=0?new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(n,"day"):new Intl.DateTimeFormat(e,{weekday:"long",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`)),e)}function le(i,t,e){return new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(B(t,i),"day")}function Se(i,t){return new Intl.DateTimeFormat(t,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`))}function Qe(i,t,e){let n=B(t,i);return K(n>=0&&n<=1?Se(i,e):le(i,t,e),e)}function Xe(i,t,e){let n=B(t,i);if(n>=0&&n<=1)return K(le(i,t,e),e);let o=new Intl.DateTimeFormat(e,{weekday:"long",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`));return K(`${o} \xB7 ${le(i,t,e)}`,e)}function et(i,t,e){let n=new Intl.DateTimeFormat(e,{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`)),o=B(t,i);return o>=0&&o<=1?`${K(le(i,t,e),e)} \xB7 ${n}`:`${K(n,e)} \xB7 ${le(i,t,e)}`}function Ht(i,t,e){return new Intl.DateTimeFormat(t,{dateStyle:"medium",timeStyle:"short",timeZone:e}).format(new Date(i))}var Ae=i=>i!==null&&typeof i=="object"&&!Array.isArray(i)?i:void 0,nt=i=>typeof i=="string"&&i.trim()?i:void 0;function tt(i,t,e){let n=i.date??e,o=nt(i.type);if(!(!Ee(n)||!o))return{sourceId:t,entityId:t,date:n,label:o,typeId:nt(i.type_id),icon:Ye(i.icon)?i.icon:void 0,color:Je(i.color)?i.color:void 0,colorSource:["source","customize","default"].includes(String(i.color_source))?i.color_source:void 0}}function z(i){let t=i.attributes,e="upcoming"in t?t.upcoming:"upcoming_pickups"in t?t.upcoming_pickups:"next_pickup"in t?t.next_pickup===null?[]:[t.next_pickup]:void 0;if(!Array.isArray(e))return{events:[],supported:!1,invalid:e!==void 0};let n=[],o=e.length>2e3;for(let a of e.slice(0,2e3)){if(n.length>=2e3){o=!0;break}let s=Ae(a);if(!s||!Ee(s.date)){o=!0;continue}if(Array.isArray(s.collections)){s.collections.length>100&&(o=!0);for(let c of s.collections.slice(0,100)){let p=Ae(c),u=p&&tt(p,i.entity_id,s.date);u?n.push(u):o=!0}}else if(Array.isArray(s.types)){s.types.length>100&&(o=!0);for(let c of s.types.slice(0,100)){let p=tt({...s,type:c,color:void 0,color_source:void 0,type_id:void 0},i.entity_id);p?n.push(p):o=!0}}else{let c=tt(s,i.entity_id);c?n.push(c):o=!0}}let r=typeof t.last_update=="string"&&/^\d{4}-\d{2}-\d{2}T/.test(t.last_update)&&/(?:Z|[+-]\d{2}:\d{2})$/.test(t.last_update)&&Number.isFinite(Date.parse(t.last_update))?t.last_update:void 0;return{events:n.slice(0,2e3),supported:!0,invalid:o||n.length>2e3,fetchedAt:r}}function Mt(i,t,e){if(!Array.isArray(i)||i.length>1e4)throw new Error("Invalid calendar response.");return i.flatMap(n=>{let o=Ae(n),r=Ae(o?.start),a=nt(o?.summary);if(!r||!a)return[];let s;return Ee(r.date)?s=r.date:typeof r.dateTime=="string"&&/(?:Z|[+-]\d{2}:\d{2})$/.test(r.dateTime)&&Number.isFinite(Date.parse(r.dateTime))&&(s=J(new Date(r.dateTime),e)),s?[{sourceId:t,entityId:t,date:s,label:a}]:[]})}var Ot=new WeakMap;function it(i,t,e,n){let o=Ot.get(i.connection);o||(o=new Map,Ot.set(i.connection,o));let r=JSON.stringify([t,e,n]),a=i.states[t]?.last_updated,s=o.get(r);if(s?.pending){if(s.stamp===a)return s.promise;let l=()=>it(i,t,e,n);return s.promise.then(l,l)}if(s&&s.stamp===a&&s.expires>Date.now())return s.promise;for(let[l,f]of o)!f.pending&&f.expires<=Date.now()&&o.delete(l);if(!o.has(r)&&o.size>=100){let l=[...o].find(([,f])=>!f.pending);if(l)o.delete(l[0]);else return Promise.reject(new Error("Too many calendar requests are pending."))}let c=new URLSearchParams({start:`${e}T00:00:00+14:00`,end:`${n}T00:00:00-12:00`}),p=i.callApi("GET",`calendars/${encodeURIComponent(t)}?${c}`),u={promise:p,expires:1/0,pending:!0,stamp:a};return o.set(r,u),p.then(()=>{u.pending=!1,u.expires=Date.now()+6e4},()=>{o.get(r)===u&&o.delete(r)}),p}function _(i,t,e=[t]){let n=r=>{let a=i?.states[r]?.attributes.friendly_name;return typeof a=="string"&&a.trim()?a.trim():r},o=n(t);return e.some(r=>r!==t&&n(r)===o)?`${o} \xB7 ${t}`:o}function Lt(i){let t;try{t=new Intl.Collator(i)}catch{t=new Intl.Collator("en")}return(e,n)=>t.compare(e.label,n.label)||(e.sourceId<n.sourceId?-1:e.sourceId>n.sourceId?1:0)}function de(i="en"){let t=Lt(i);return(e,n)=>(e.date<n.date?-1:e.date>n.date?1:0)||t(e,n)}var x=i=>JSON.stringify([i.sourceId,i.typeId??i.originalLabel??i.label,i.originalLabel??i.label]);function R(i,t){let e=t.filter(a=>a.sourceId===i.sourceId&&a.label===i.label&&x(a)!==x(i));if(!e.length)return i.label;let n=i.originalLabel??i.label,r=e.some(a=>(a.originalLabel??a.label)===n)?i.typeId??n:n;return r===i.label?i.label:`${i.label} \xB7 ${r}`}var Te=(i,t)=>t.type===(i.typeId??i.originalLabel??i.label)&&(t.source===void 0||t.source===i.sourceId)&&(t.label===void 0||t.label===(i.originalLabel??i.label)),ze=i=>+(i.source!==void 0)+ +(i.label!==void 0)*2;function Nt(i){let t=new Map;for(let e of i)t.has(ze(e))||t.set(ze(e),e);return i.length?[...t.entries()].sort(([e],[n])=>e-n).reduce((e,[,n])=>({...e,...Object.fromEntries(Object.entries(n).filter(([,o])=>o!==void 0))}),{}):void 0}function pe(i,t=[]){return Nt(t.filter(e=>Te(i,e)))}function Bt(i,t=[]){return Nt(t.filter(e=>e.type===i.type&&ze(e)<ze(i)&&(e.source===void 0||e.source===i.source)&&(e.label===void 0||e.label===i.label)))}function Ie(i,t){return[...new Set([...y(t),...Object.values(i.states).filter(e=>e.entity_id.startsWith("calendar.")||e.entity_id.startsWith("sensor.")&&(()=>{let n=z(e);return n.supported&&!n.invalid})()).map(e=>e.entity_id)])]}function vn(i,t,e){let n=i.entities?.[t]?.device_id;return!!n&&(n===e||i.devices?.[n]?.via_device_id===e)}function Ut(i,t){let e=y(t);return e.filter(n=>n.startsWith("calendar.")).flatMap(n=>{let o=i.entities?.[n]?.device_id;if(!o)return[];let r=Object.values(i.states).filter(a=>a.entity_id.startsWith("sensor.")&&!["unavailable","unknown"].includes(a.state)&&!e.includes(a.entity_id)&&vn(i,a.entity_id,o)).map(a=>({id:a.entity_id,result:z(a)})).filter(({result:a})=>a.supported&&!a.invalid&&a.events.length>0).map(({id:a,result:s})=>({id:a,types:new Set(s.events.map(c=>c.typeId??c.label)).size})).sort((a,s)=>s.types-a.types||a.id.localeCompare(s.id))[0];return r?[{calendar:n,sensor:r.id}]:[]})}function Rt(i,t,e,n){let o=i.states[n]?z(i.states[n]).events:[],r=t.overrides??[];return{entity:void 0,entities:y(t).map(a=>a===e?n:a),overrides:r.map(a=>{if(a.source!==e||!a.label)return a;let s=[...new Map(o.filter(p=>p.label===a.label).map(p=>[x(p),p])).values()],c=s[0]?.typeId??s[0]?.label;return s.length!==1||r.some(p=>p.source===n&&p.label===a.label)?a:{...a,type:c,source:n}})}}function Wt(i,t,e=[]){let n=new Map;for(let r of y(t)){let a=i.states[r];if(!(!a||!r.startsWith("sensor.")))for(let s of z(a).events)n.has(x(s))||n.set(x(s),s)}let o=new Set(y(t));for(let r of e)r.sourceId.startsWith("calendar.")&&o.has(r.sourceId)&&!n.has(x(r))&&n.set(x(r),r);return[...n.values()].sort(Lt(V(t.locale,i)))}function Gt(i,t="en"){let e=new Map;for(let n of i){let o=e.get(x(n));(!o||n.date<o.date)&&e.set(x(n),n)}return[...e.values()].sort(de(t))}function Ft(i,t,e,n){let o=new Map;for(let r of i){if(r.date<e||r.date>=n)continue;let a=pe(r,t.overrides);if(a?.hidden)continue;let s=JSON.stringify([x(r),r.date,r.color,r.colorSource,r.icon]);o.has(s)||o.set(s,{...r,originalLabel:r.originalLabel??r.label,label:a?.name??r.label,color:a?.color??r.color,colorSource:a?.color?"customize":r.colorSource,icon:a?.icon??r.icon,...a?.picture?{picture:a.picture}:{}})}return[...o.values()].sort(de(t.locale))}function ot(i){let t=new Map;for(let e of i){let n=t.get(e.date)??[];n.push(e),t.set(e.date,n)}return[...t].map(([e,n])=>({date:e,events:n}))}function W(i){return i.colorSource==="source"||i.colorSource==="customize"?i.color:void 0}var Y=class{constructor(){this.generation=0;this.cache=new Map}reset(){this.generation++,this.cache.clear(),this.connection=void 0,this.timeZone=void 0}cancel(){this.generation++}async update(t,e,n){(this.connection!==t.connection||this.timeZone!==t.config.time_zone)&&(this.cache.clear(),this.connection=t.connection,this.timeZone=t.config.time_zone);let o=++this.generation,r=t.config.time_zone,a=J(new Date,r),s=ce(a,e.days_to_show),c={rangeStart:a,rangeEnd:s,timeZone:r,messages:[]};n({...c,status:"loading",events:[]});let p=0,u=0,l=0,f=[],g=[];if(await Promise.all(y(e).map(async b=>{let m="sourceLoadFailed";try{let w=t.states[b];if(!w||w.state==="unavailable"||b.startsWith("calendar.")&&w.state==="unknown")throw m="sourceUnavailable",new Error(m);let Z,I;if(b.startsWith("calendar."))Z=Mt(await it(t,b,a,s),b,r);else{let P=z(w);if(!P.supported)throw m="sourceUnsupported",new Error(m);if(P.invalid)throw m="sourceInvalid",new Error(m);Z=P.events,I=P.fetchedAt}if(o!==this.generation)return;this.cache.set(b,{events:Z,fetchedAt:I}),I&&g.push(I),f.push(...Z),u++}catch{if(o!==this.generation)return;p++,c.messages.push({source:b,reason:m});let w=this.cache.get(b);w&&(l++,f.push(...w.events),w.fetchedAt&&g.push(w.fetchedAt))}})),o!==this.generation)return;let v=Ft(f,e,a,s);n({...c,events:v,status:p?l||u?"stale":"unavailable":v.length?"ready":"empty",fetchedAt:g.sort((b,m)=>Date.parse(b)-Date.parse(m))[0]})}};var Zt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Pe=i=>(...t)=>({_$litDirective$:i,values:t}),Q=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:wi}=It;var wn={},qt=(i,t=wn)=>i._$AH=t;var Vt=Pe(class extends Q{constructor(){super(...arguments),this.key=h}render(i,t){return this.key=i,t}update(i,[t,e]){return t!==this.key&&(qt(i),this.key=t),e}});var Kt="important",$n=" !"+Kt,T=Pe(class extends Q{constructor(i){if(super(i),i.type!==Zt.ATTRIBUTE||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((t,e)=>{let n=i[e];return n==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(i,[t]){let{style:e}=i.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?e.removeProperty(n):e[n]=null);for(let n in t){let o=t[n];if(o!=null){this.ft.add(n);let r=typeof o=="string"&&o.endsWith($n);n.includes("-")||r?e.setProperty(n,r?o.slice(0,-11):o,r?Kt:""):e[n]=o}}return A}});var xn={title:"Waste collection",next:"Next collection",putOutTonight:"Put out tonight",collectedTomorrow:"Collected tomorrow",comingDays:"Coming days",schedule:"Collection schedule",close:"Close",loading:"Loading schedule\u2026",empty:"No collections in this date range",partialEmpty:"No dates from the available sources",unavailable:"Schedule unavailable",stale:"Some sources are unavailable. Dates may be out of date.",staleBadge:"Out of date",collections:"collections",updated:"Provider updated",details:"View schedule",manageBins:"Manage bins",today:"Today",more:"more",previousPage:"Previous page",nextPage:"Next page",yourBins:"Your bins",upcoming:"Upcoming collections",clearFilter:"Show all bins",filterHint:"Select a bin to filter the schedule",ready:"Schedule available",sources:"Sources",binPage:"Bin pages",sourceUnavailable:"Source unavailable. Check the entity in Home Assistant.",sourceUnsupported:"Select a sensor with Generic details or a calendar.",sourceInvalid:"Invalid collection records. Check the source integration.",sourceLoadFailed:"Could not load this source. Check the entity and connection in Home Assistant."},_n={title:"Odbi\xF3r odpad\xF3w",next:"Najbli\u017Cszy odbi\xF3r",putOutTonight:"Wystaw dzi\u015B wieczorem",collectedTomorrow:"Odbi\xF3r jutro",comingDays:"Najbli\u017Csze dni",schedule:"Harmonogram odbioru",close:"Zamknij",loading:"\u0141adowanie harmonogramu\u2026",empty:"Brak odbior\xF3w w tym zakresie dat",partialEmpty:"Brak termin\xF3w z dost\u0119pnych \u017Ar\xF3de\u0142",unavailable:"Harmonogram niedost\u0119pny",stale:"Niekt\xF3re \u017Ar\xF3d\u0142a s\u0105 niedost\u0119pne. Terminy mog\u0105 by\u0107 nieaktualne.",staleBadge:"Nieaktualne",collections:"frakcje",updated:"Aktualizacja \u017Ar\xF3d\u0142a",details:"Zobacz harmonogram",manageBins:"Zarz\u0105dzaj pojemnikami",today:"Dzisiaj",more:"wi\u0119cej",previousPage:"Poprzednia strona",nextPage:"Nast\u0119pna strona",yourBins:"Twoje pojemniki",upcoming:"Nadchodz\u0105ce odbiory",clearFilter:"Poka\u017C wszystkie pojemniki",filterHint:"Wybierz pojemnik, aby filtrowa\u0107 harmonogram",ready:"Harmonogram dost\u0119pny",sources:"\u0179r\xF3d\u0142a",binPage:"Strony pojemnik\xF3w",sourceUnavailable:"\u0179r\xF3d\u0142o niedost\u0119pne. Sprawd\u017A encj\u0119 w Home Assistant.",sourceUnsupported:"Wybierz sensor z danymi Generic lub kalendarz.",sourceInvalid:"Nieprawid\u0142owe dane odbior\xF3w. Sprawd\u017A integracj\u0119 \u017Ar\xF3d\u0142ow\u0105.",sourceLoadFailed:"Nie uda\u0142o si\u0119 wczyta\u0107 \u017Ar\xF3d\u0142a. Sprawd\u017A encj\u0119 i po\u0142\u0105czenie w Home Assistant."},kn={title:"Afvalinzameling",next:"Volgende inzameling",putOutTonight:"Zet vanavond buiten",collectedTomorrow:"Morgen opgehaald",comingDays:"Komende dagen",schedule:"Inzamelschema",close:"Sluiten",loading:"Inzamelschema laden\u2026",empty:"Geen inzamelingen in deze periode",partialEmpty:"Geen inzameldata uit de beschikbare bronnen",unavailable:"Inzamelschema niet beschikbaar",stale:"Sommige bronnen zijn niet beschikbaar. De datums kunnen verouderd zijn.",staleBadge:"Verouderd",collections:"inzamelingen",updated:"Bron bijgewerkt",details:"Bekijk het inzamelschema",manageBins:"Containers beheren",today:"Vandaag",more:"meer",previousPage:"Vorige pagina",nextPage:"Volgende pagina",yourBins:"Je containers",upcoming:"Komende inzamelingen",clearFilter:"Toon alle containers",filterHint:"Selecteer een container om het schema te filteren",ready:"Inzamelschema beschikbaar",sources:"Bronnen",binPage:"Containerpagina\u2019s",sourceUnavailable:"Bron niet beschikbaar. Controleer de entiteit in Home Assistant.",sourceUnsupported:"Selecteer een sensor met Generic-gegevens of een kalender.",sourceInvalid:"Ongeldige inzamelgegevens. Controleer de bronintegratie.",sourceLoadFailed:"Kan deze bron niet laden. Controleer de entiteit en de verbinding in Home Assistant."},Cn=new Map([["nl",kn],["pl",_n]]),C=i=>ke(i,Cn,xn),rt=(i,t)=>`${i.source}: ${C(t)[i.reason]}`;function En(i){let t=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(i.trim())?.[1];if(t){let n=t.length===3?[...t].map(o=>o+o).join(""):t;return[0,2,4].map(o=>parseInt(n.slice(o,o+2),16))}let e=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(i.trim());return e?[Number(e[1]),Number(e[2]),Number(e[3])]:void 0}var Jt=([i,t,e])=>{let[n,o,r]=[i,t,e].map(a=>{let s=a/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4});return .2126*n+.7152*o+.0722*r},Sn="#1f1f1f",An=Jt([31,31,31]);function zn(i){let t=En(i);if(!t)return"#fff";let e=Jt(t),n=1.05/(e+.05);return(e+.05)/(An+.05)>n?Sn:"#fff"}var De=i=>{let t=W(i);return d`<span class=${`swatch${t?"":" neutral"}`} aria-hidden="true"
    style=${T(t?{"--waste-type-color":t,"--waste-icon-color":zn(t)}:{})}><ha-icon
    .icon=${i.icon??"mdi:trash-can-outline"}></ha-icon></span>`},at=(i,t,e=6)=>d`<div class="chips">
    ${i.slice(0,e).map(n=>d`<span class="chip">${De(n)}<span>${n.label}</span></span>`)}
    ${i.length>e?d`<span class="chip overflow">+${new Intl.NumberFormat(t).format(i.length-e)} ${C(t).more}</span>`:h}
  </div>`,st=i=>d`<div class="bins" aria-hidden="true">
    ${i.slice(0,3).map(t=>d`<div
          class="bin"
          style=${T({"--waste-type-color":W(t)})}
        >
          ${se(t.picture)?Vt(t.picture,d`<img class="bin-picture" src=${t.picture}
            alt="" decoding="async"
            @load=${e=>e.currentTarget.setAttribute("data-loaded","")}
            @error=${e=>e.currentTarget.removeAttribute("data-loaded")}
          >`):h}
          <svg viewBox="0 0 52 88" fill="none">
            <path d="M9 22h34l-4 55H14z" fill="currentColor" />
            <path d="M14 25h6l2 48h-5z" fill="white" opacity=".16" />
            <path d="M39 25h-4l-2 48h3z" fill="black" opacity=".14" />
            <path d="M7 17h38v7H7zM18 11h17v5H18z" fill="currentColor" />
            <path d="M7 17h38v2H7z" fill="white" opacity=".22" />
            <circle cx="16" cy="80" r="4" fill="#42464b" />
            <circle cx="37" cy="80" r="4" fill="#42464b" />
            <path
              d="M22 35v26M29 35v26"
              stroke="white"
              stroke-opacity=".15"
              stroke-width="2"
            />
          </svg>
        </div>`)}
  </div>`,je=i=>{let{group:t,today:e,locale:n,moment:o}=i,r=C(n),a=o==="tonight";return d`<div class=${`primary${i.className?` ${i.className}`:""}${a?" tonight":""}`}>
    <div class="copy">
      <div class="eyebrow">${a?d`<ha-icon aria-hidden="true" icon="mdi:weather-night"></ha-icon>`:h}${r.next}</div>
      <span class="date">${a?r.putOutTonight:U(t.date,e,n)}</span>${at(t.events,n)}
      <p class="full-date">${a?`${r.collectedTomorrow} \xB7 ${Se(t.date,n)}`:Qe(t.date,e,n)}</p>
    </div>
    ${i.artwork?st(t.events):h}
  </div>`},he=(i,t,e,n=14)=>{let o=new Map;for(let u of i)o.set(u.date,[...o.get(u.date)??[],u]);let r=new Intl.DateTimeFormat(e,{weekday:"narrow",timeZone:"UTC"}),a=new Intl.DateTimeFormat(e,{day:"numeric",timeZone:"UTC"}),s=3,c=new Intl.DateTimeFormat(e,{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),p=Array.from({length:n},(u,l)=>ce(t,l)).filter(u=>o.has(u));return d`${p.length?d`<div class="sr-only"><p>${C(e).comingDays}</p><ul>${p.map(u=>d`<li>${c.format(new Date(`${u}T12:00:00Z`))}: ${o.get(u).map(l=>l.label).join(", ")}</li>`)}</ul></div>`:h}
  <div class="strip" aria-hidden="true">
    ${Array.from({length:n},(u,l)=>{let f=ce(t,l),g=o.get(f)??[],v=new Date(`${f}T12:00:00Z`),b=g.length-s;return d`<div class=${`strip-day${l===0?" today":""}${g.length?" has-pickup":""}`}>
        <span class="strip-weekday">${r.format(v)}</span>
        <span class="strip-date">${a.format(v)}</span>
        <span class="strip-dots">${g.slice(0,b>0?s-1:s).map(m=>{let w=W(m);return d`<span class=${`strip-dot${w?"":" neutral"}`} style=${T(w?{"--waste-type-color":w}:{})}></span>`})}${b>0?d`<span class="strip-more">+${new Intl.NumberFormat(e).format(b+1)}</span>`:h}</span>
      </div>`})}
  </div>`},Yt=i=>{let{group:t,later:e,today:n,locale:o}=i,r=C(o),a=i.moment==="tonight",s=t.events.length>6?5:6;return d`<div class=${`wall-now${a?" tonight":""}`}>
      <div class="eyebrow">${a?d`<ha-icon aria-hidden="true" icon="mdi:weather-night"></ha-icon>`:h}${r.next}</div>
      <span class="wall-date">${a?r.putOutTonight:U(t.date,n,o)}</span>
      <p class="full-date">${a?`${r.collectedTomorrow} \xB7 ${Se(t.date,o)}`:Qe(t.date,n,o)}</p>
    </div>
    <ul class="wall-bins">
      ${t.events.slice(0,s).map(c=>{let p=W(c);return d`<li class=${`wall-bin${p?"":" neutral"}`} style=${T(p?{"--waste-type-color":p}:{})}>${De(c)}<span>${c.label}</span></li>`})}
      ${t.events.length>s?d`<li class="wall-bin neutral overflow">+${new Intl.NumberFormat(o).format(t.events.length-s)} ${r.more}</li>`:h}
    </ul>
    ${e.length?d`<ol class="wall-later">${e.map(c=>d`<li>
      <span class="sr-only">${et(c.date,n,o)}</span>
      <span class="wall-later-date" aria-hidden="true">${Xe(c.date,n,o)}</span>
      ${at(c.events,o,3)}
    </li>`)}</ol>`:h}`},X=(i,t,e,n=6)=>d`${i.map(o=>{let r=new Date(`${o.date}T12:00:00Z`);return d`<div class="group">
      <div class="day" aria-hidden="true">
        ${new Intl.DateTimeFormat(e,{month:"short",timeZone:"UTC"}).format(r)}<strong
          >${new Intl.DateTimeFormat(e,{day:"numeric",timeZone:"UTC"}).format(r)}</strong
        >
      </div>
      <div class="group-body">
        <div class="group-date"><span class="sr-only">${et(o.date,t,e)}</span><span
          aria-hidden="true">${Xe(o.date,t,e)}</span></div>
        ${at(o.events,e,n)}
      </div>
    </div>`})}`;var Qt=te`
  :host {
    display: block;
    color: var(--primary-text-color, #212121);
    font-family: var(--ha-font-family-body, inherit);
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    display: block;
    overflow: hidden;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    box-shadow: var(--ha-card-box-shadow, none);
    border: var(--ha-card-border-width, 1px) solid
      var(--ha-card-border-color, var(--divider-color, #ddd));
  }
  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 3px solid var(--primary-color, #03a9f4);
    outline-offset: -3px;
  }
  .surface {
    container-type: inline-size;
    padding: 20px;
    position: relative;
  }
  /* Tapping anywhere on the card opens the schedule, like Home Assistant's own cards.
     The button covers the card behind its content; the content lets clicks through. */
  .surface.tappable > :not(.surface-action, .sr-only) {
    position: relative;
    pointer-events: none;
  }
  .surface-action {
    position: absolute;
    inset: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
  }
  .surface-action:hover {
    background: color-mix(in srgb, var(--primary-text-color, #212121) 3%, transparent);
  }
  .surface-action:focus-visible {
    outline: 3px solid var(--primary-color, #03a9f4);
    outline-offset: -3px;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
  }
  .eyebrow {
    color: var(--secondary-text-color, #727272);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
  }
  .heading h2 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .heading ha-icon {
    color: var(--secondary-text-color, #727272);
    --mdc-icon-size: 22px;
    flex-shrink: 0;
  }
  .primary {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .copy {
    flex: 1;
    min-width: 0;
  }
  .date {
    display: block;
    margin: 6px 0 10px;
    font-size: 28px;
    line-height: 1.15;
    font-weight: 650;
    letter-spacing: -0.035em;
    /* Break only a word that can't fit on its own line, never "Tomorrow" mid-word. */
    overflow-wrap: break-word;
    hyphens: auto;
  }
  .hero .date {
    font-size: clamp(26px, 8cqi, 38px);
  }
  /* From the evening before: the card asks you to put the bins out. */
  .primary.tonight .eyebrow {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--primary-color, #03a9f4);
  }
  .primary.tonight .eyebrow ha-icon {
    --mdc-icon-size: 16px;
  }
  .strip {
    display: grid;
    grid-template-columns: repeat(14, minmax(0, 1fr));
    gap: 2px;
    margin-top: 18px;
    padding: 8px 4px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--primary-text-color, #212121) 4%, transparent);
  }
  .strip-day {
    display: grid;
    justify-items: center;
    gap: 3px;
    min-width: 0;
    padding: 4px 0;
    border-radius: 8px;
    color: var(--secondary-text-color, #727272);
    font-size: 11px;
    line-height: 1.1;
  }
  .strip-day.today {
    color: var(--primary-text-color, #212121);
    box-shadow: inset 0 0 0 1px var(--primary-color, #03a9f4);
  }
  .strip-day.has-pickup .strip-date {
    color: var(--primary-text-color, #212121);
    font-weight: 600;
  }
  .strip-date {
    font-size: 12px;
  }
  /* Dots stack so each day stays one narrow column, whatever the card width. */
  .strip-dots {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    min-height: 25px;
  }
  .strip-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--waste-type-color);
  }
  .strip-dot.neutral {
    background: var(--secondary-text-color, #727272);
  }
  .strip-more {
    font-size: 9px;
    line-height: 7px;
    color: var(--secondary-text-color, #727272);
  }
  .surface.schedule .strip {
    margin: 0 0 8px;
  }
  /* A narrow card shows one week, so each day keeps room for its date. */
  @container (max-width: 340px) {
    .strip {
      grid-template-columns: repeat(7, minmax(0, 1fr));
    }
    .strip-day:nth-child(n + 8) {
      display: none;
    }
  }
  .full-date {
    color: var(--secondary-text-color, #727272);
    font-size: 13px;
    margin: 8px 0 0;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    max-width: 100%;
    font-size: 14px;
    line-height: 1.5;
  }
  .chip span {
    overflow-wrap: anywhere;
  }
  /* The bin's colour as a filled circle: what people recognise their bins by. */
  .swatch {
    display: inline-grid;
    flex-shrink: 0;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    color: var(--waste-icon-color, #fff);
    background: var(--waste-type-color);
  }
  .swatch.neutral {
    color: var(--secondary-text-color, #727272);
    background: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
  }
  .swatch ha-icon {
    --mdc-icon-size: 15px;
  }
  .overflow { color: var(--secondary-text-color, #727272); }
  .pages { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .pages button { min-height: 44px; border: 0; border-radius: 8px; background: transparent; }
  .pages span { font-size: 12px; text-align: center; }
  .pages button:disabled { opacity: .45; cursor: default; }
  .bins {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    flex: 0 0 auto;
    gap: 6px;
    max-width: 42%;
  }
  .bin {
    width: 44px;
    height: 76px;
    position: relative;
    color: var(--waste-type-color, var(--secondary-text-color, #727272));
    filter: drop-shadow(0 5px 3px #0002);
  }
  .bin svg {
    width: 100%;
    height: 100%;
  }
  .bin-picture {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center bottom;
    visibility: hidden;
  }
  .bin-picture[data-loaded] { visibility: visible; }
  .bin-picture[data-loaded] + svg { visibility: hidden; }
  .group {
    display: flex;
    gap: 16px;
    padding: 15px 0;
    border-top: 1px solid var(--divider-color, #ddd);
    align-items: center;
  }
  .group:first-child {
    border-top: 0;
  }
  .day {
    flex: 0 0 48px;
    text-align: center;
    color: var(--secondary-text-color, #727272);
    font-size: 11px;
    text-transform: uppercase;
  }
  .day strong {
    display: block;
    color: var(--primary-text-color, #212121);
    font-size: 23px;
    line-height: 1.2;
    font-weight: 600;
  }
  .group-body {
    min-width: 0;
    flex: 1;
  }
  .group-date {
    font-size: 13px;
    color: var(--secondary-text-color, #727272);
    margin-bottom: 5px;
  }
  .upcoming {
    margin-top: 20px;
  }
  .action {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    min-height: 44px;
    border: 0;
    border-top: 1px solid var(--divider-color, #ddd);
    background: transparent;
    color: var(--primary-text-color, #212121);
    padding: 10px 20px;
    font-size: 13px;
    font-weight: 600;
    text-align: start;
  }
  .action:hover {
    background: color-mix(in srgb, currentColor 8%, transparent);
  }
  .action ha-icon {
    --mdc-icon-size: 20px;
    flex-shrink: 0;
    color: var(--secondary-text-color, #727272);
  }
  .state {
    padding: 12px 0;
    line-height: 1.5;
    color: var(--secondary-text-color, #727272);
    overflow-wrap: anywhere;
  }
  .notice {
    margin: 14px 0 0;
    font-size: 12px;
    line-height: 1.5;
    color: var(--primary-text-color, #212121);
    border-inline-start: 3px solid var(--warning-color, #b26a00);
    padding-inline-start: 10px;
  }
  .updated {
    margin: 12px 0 0;
    font-size: 11px;
    color: var(--secondary-text-color, #727272);
  }
  .badge {
    display: flex;
    width: fit-content;
    align-items: center;
    gap: 10px;
    border: 1px solid var(--ha-card-border-color, var(--divider-color, #ddd));
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: 24px;
    min-height: 44px;
    padding: 6px 14px 6px 10px;
    max-width: 100%;
    text-align: start;
  }
  .badge ha-icon {
    --mdc-icon-size: 22px;
    flex-shrink: 0;
    color: var(--primary-color, #03a9f4);
  }
  .badge-copy {
    min-width: 0;
  }
  .badge strong {
    display: block;
    font-size: 13px;
  }
  .badge small {
    display: block;
    color: var(--secondary-text-color, #727272);
    font-size: 11px;
    max-width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* A modal needs an opaque surface even when cards are see-through. */
  dialog {
    color: var(--primary-text-color, #212121);
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
    border: 1px solid var(--divider-color, #ddd);
    border-radius: var(--ha-dialog-border-radius, 24px);
    padding: 20px;
    width: min(480px, calc(100vw - 24px));
    max-height: calc(100dvh - 32px);
    overflow: auto;
    box-shadow: var(--dialog-box-shadow, 0 20px 80px #0005);
  }
  dialog::backdrop {
    background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
  }
  dialog .heading {
    position: sticky;
    top: -20px;
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
    padding: 12px 0;
    margin: 0;
    z-index: 1;
  }
  .close {
    border: 0;
    background: transparent;
    min-width: 44px;
    min-height: 44px;
    border-radius: 50%;
  }
  ha-card[data-appearance="modern"] { border-radius: max(20px, var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px))); }
  ha-card[data-appearance="modern"] .overview-next {
    padding: 18px;
    border-radius: 16px;
    background: linear-gradient(120deg, color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent), color-mix(in srgb, var(--primary-color, #03a9f4) 3%, transparent));
  }
  ha-card[data-appearance="minimal"] .eyebrow { letter-spacing: 0; }
  ha-card[data-appearance="minimal"] .day { flex-basis: 36px; }
  ha-card[data-appearance="minimal"] .bin-tile { background: transparent; border-color: transparent; border-bottom-color: var(--divider-color, #ddd); border-radius: 0; }
  ha-card[data-appearance="minimal"] .bin-tile[aria-pressed="true"] { border-color: var(--primary-color, #03a9f4); }
  ha-card[data-density="compact"] .surface { padding: 14px; }
  ha-card[data-density="compact"] .group { padding: 10px 0; gap: 10px; }
  ha-card[data-density="compact"] .heading { margin-bottom: 12px; }
  ha-card[data-density="compact"] .bin-tile { padding: 10px; }
  ha-card[data-density="compact"] .section-heading { margin-top: 18px; }
  .section-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 24px 0 8px; }
  .section-heading h3 { font-size: 14px; font-weight: 600; margin: 0; }
  .section-heading small, .filter-hint { color: var(--secondary-text-color, #727272); font-size: 12px; }
  .filter-hint { margin: 0 0 12px; line-height: 1.5; overflow-wrap: anywhere; }
  .bin-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .bin-tile { position: relative; display: flex; align-items: center; gap: 10px; padding: 14px; min-height: 96px; width: 100%; text-align: start;
    border: 1px solid var(--divider-color, #ddd); border-radius: 12px; background: color-mix(in srgb, currentColor 2%, transparent); overflow: hidden; }
  .bin-tile[aria-pressed="true"] { border-color: var(--primary-color, #03a9f4); box-shadow: inset 0 0 0 1px var(--primary-color, #03a9f4); }
  .bin-tile:hover { background: color-mix(in srgb, currentColor 5%, transparent); }
  .bin-tile .bins { max-width: none; }
  .bin-tile .bin { width: 30px; height: 50px; filter: none; }
  .bin-tile > ha-icon { flex-shrink: 0; color: var(--secondary-text-color, #727272); }
  .tile-copy { min-width: 0; }
  .tile-copy strong { display: block; font-size: 13px; line-height: 1.4; overflow-wrap: anywhere; }
  .source-name { display: block; font-size: 11px; line-height: 1.4; color: var(--secondary-text-color, #727272); margin-top: 4px; overflow-wrap: anywhere; }
  .tile-date { display: block; font-size: 12px; margin-top: 8px; }
  .tile-color { position: absolute; inset: auto 0 0; height: 3px; }
  .filter-reset { background: transparent; border: 0; color: var(--primary-color, #03a9f4); font-size: 12px; min-height: 44px; padding: 8px; }
  .source-status { display: flex; align-items: center; gap: 8px; margin-top: 20px; padding-top: 12px; border-top: 1px solid var(--divider-color, #ddd);
    color: var(--secondary-text-color, #727272); font-size: 12px; }
  .source-status ha-icon { --mdc-icon-size: 18px; flex-shrink: 0; }
  .source-status.stale ha-icon, .source-status.unavailable ha-icon { color: var(--warning-color, #b26a00); }
  .source-links { display: flex; flex-wrap: wrap; gap: 4px 10px; }
  .source-links button { border: 0; background: transparent; color: var(--secondary-text-color, #727272); font-size: 12px; min-height: 44px; padding: 6px 0; overflow-wrap: anywhere; text-align: start; max-width: 100%; }
  /* Wall tablet: sized from the card's width so it reads from across the room. */
  .wall .eyebrow { display: flex; align-items: center; gap: 8px; font-size: clamp(13px, 2.6cqi, 22px); }
  .wall .eyebrow ha-icon { --mdc-icon-size: 1.2em; }
  .wall-now.tonight .eyebrow { color: var(--primary-color, #03a9f4); }
  .wall-date {
    display: block;
    margin: 4px 0 2px;
    font-size: clamp(40px, 11cqi, 112px);
    line-height: 1.02;
    font-weight: 700;
    letter-spacing: -0.04em;
    overflow-wrap: break-word;
    hyphens: auto;
  }
  .wall .full-date { font-size: clamp(14px, 2.8cqi, 26px); margin-top: 6px; }
  .wall-bins {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: clamp(8px, 1.6cqi, 16px);
    margin: clamp(16px, 3.5cqi, 32px) 0 0;
    padding: 0;
    list-style: none;
  }
  .wall-bin {
    display: flex;
    align-items: center;
    gap: clamp(10px, 2cqi, 18px);
    min-width: 0;
    padding: clamp(12px, 2.4cqi, 22px);
    border-radius: 16px;
    background: color-mix(in srgb, var(--waste-type-color) 16%, transparent);
    border: 1px solid color-mix(in srgb, var(--waste-type-color) 45%, transparent);
    font-size: clamp(20px, 4.2cqi, 40px);
    font-weight: 650;
    line-height: 1.1;
  }
  .wall-bin.neutral {
    background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    border-color: var(--divider-color, #ddd);
  }
  .wall-bin > span:last-child { min-width: 0; overflow-wrap: anywhere; }
  .wall-bin.overflow { color: var(--secondary-text-color, #727272); }
  .wall-bin .swatch { width: 1.6em; height: 1.6em; }
  .wall-bin .swatch ha-icon { --mdc-icon-size: 0.95em; }
  .wall-later {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
    gap: 12px 24px;
    margin: clamp(20px, 4cqi, 40px) 0 0;
    padding: clamp(14px, 2.4cqi, 22px) 0 0;
    border-top: 1px solid var(--divider-color, #ddd);
    list-style: none;
  }
  .wall-later li { min-width: 0; }
  .wall-later-date {
    display: block;
    margin-bottom: 6px;
    color: var(--secondary-text-color, #727272);
    font-size: clamp(14px, 2.4cqi, 22px);
    font-weight: 600;
  }
  .wall-later .chip { font-size: clamp(14px, 2.4cqi, 22px); }
  .wall-later .swatch { width: 1.4em; height: 1.4em; }
  .wall-later .swatch ha-icon { --mdc-icon-size: 0.85em; }
  @container (max-width: 330px) { .bin-grid { grid-template-columns: 1fr; } .overview-next { align-items: flex-start; } }
  @media (max-width: 360px) {
    .surface {
      padding: 16px;
    }
    .bins {
      gap: 0;
    }
    .bin {
      width: 34px;
      height: 64px;
    }
    .primary {
      gap: 10px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      scroll-behavior: auto;
    }
  }
`;async function lt(i){return customElements.get("ha-form")||await(await(await window.loadCardHelpers()).createCardElement({type:"button"})).constructor.getConfigElement(),document.createElement(i)}function Xt(i){let{events:t,groups:e,today:n,locale:o}=i,r=C(o),a=i.lead?.group,s=Gt(t,o),c=12,p=Math.max(1,Math.ceil(s.length/c)),u=Math.min(i.page,p-1),l=s.find(g=>x(g)===i.selected),f=l?e.map(g=>({...g,events:g.events.filter(v=>x(v)===i.selected)})).filter(g=>g.events.length):e.slice((i.lead?.index??0)+1);return d`
    ${a?je({group:a,today:n,locale:o,moment:i.lead.moment,artwork:i.artwork,className:"overview-next"}):h}
    ${i.strip?he(t,n,o,i.strip):h}
    <div class="section-heading"><h3>${r.yourBins}</h3><small>${new Intl.NumberFormat(o).format(s.length)}</small></div>
    <p class="filter-hint">${r.filterHint}</p>
    <div class="bin-grid">${s.slice(u*c,(u+1)*c).map(g=>d`
      <button class="bin-tile" aria-pressed=${!!(l&&x(g)===i.selected)}
        @click=${()=>i.select(x(g)===i.selected?void 0:x(g))}>
        ${i.artwork?st([g]):De(g)}
        <span class="tile-copy"><strong>${R(g,s)}</strong>${i.showSource?d`<small class="source-name">${_(i.hass,g.sourceId,i.sources)}</small>`:h}
          <span class="tile-date">${U(g.date,n,o)}</span></span>
        <span class="tile-color" aria-hidden="true" style=${T({backgroundColor:W(g)})}></span>
      </button>`)}</div>
    ${p>1?d`<nav class="pages" aria-label=${r.binPage}><button ?disabled=${u===0} @click=${()=>i.changePage(u-1)}>${r.previousPage}</button>
      <span aria-live="polite">${new Intl.NumberFormat(o).format(u+1)} / ${new Intl.NumberFormat(o).format(p)}</span><button ?disabled=${u+1===p} @click=${()=>i.changePage(u+1)}>${r.nextPage}</button></nav>`:h}
    ${f.length||l?d`
      <div class="section-heading"><h3>${r.upcoming}</h3>${l?d`<button class="filter-reset" @click=${()=>i.select(void 0)}>${r.clearFilter}</button>`:h}</div>
      ${l?d`<p class="filter-hint" role="status">${R(l,s)}${i.showSource?d` · ${_(i.hass,l.sourceId,i.sources)}`:h}</p>`:h}
      <div class="overview-schedule">${X(f.slice(0,i.maxGroups),n,o)}</div>`:h}`}var G=class extends k{constructor(){super(...arguments);this.badge=!1;this.detailsOpen=!1;this.detailsPage=0;this.binPage=0;this.controller=new Y;this.visible=()=>{document.visibilityState==="visible"&&this.refresh()}}set hass(e){let n=this.ha;this.ha=e,(!n||n.connection!==e.connection||n.config.time_zone!==e.config.time_zone)&&(this.snapshot=void 0,this.selectedBin=void 0,this.binPage=0),(!n||n.connection!==e.connection||n.config.time_zone!==e.config.time_zone||y(this.config??{type:""}).some(o=>n.states[o]!==e.states[o]))&&this.refresh(),(!n||n.locale?.language!==e.locale?.language||n.language!==e.language)&&this.requestUpdate()}get hass(){return this.ha}setConfig(e){let n=Ce(e),o=this.config,r=!o||JSON.stringify(y(o).sort())!==JSON.stringify(y(n).sort());r&&this.controller.reset(),(r||o?.days_to_show!==n.days_to_show||JSON.stringify(o?.overrides)!==JSON.stringify(n.overrides))&&(this.snapshot=void 0,this.selectedBin=void 0,this.binPage=0,this.detailsPage=0),this.config=n,this.refresh(),this.requestUpdate()}static getConfigElement(){return lt("waste-pickup-planner-card-editor")}static getStubConfig(e){let n=Ie(e,{type:""});return{type:"custom:waste-pickup-planner-card",entity:n.find(o=>o.startsWith("sensor."))??n[0]??"sensor.waste_schedule",layout:"compact"}}getCardSize(){return this.config?.layout==="overview"?8:this.config?.layout==="wall"?7:this.config?.layout==="schedule"?Math.min(this.config.max_groups+1,8):this.config?.layout==="hero"?5:3}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.visible),this.timer=setInterval(()=>this.refresh(),6e4),this.refresh()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),document.removeEventListener("visibilitychange",this.visible),this.controller.cancel(),this.detailsOpen=!1}refresh(){if(!this.isConnected||!this.ha||!this.config)return;let e=new Date;this.day=J(e,this.ha.config.time_zone);let n=Dt(e,this.ha.config.time_zone);n!==this.hour&&(this.hour=n,this.requestUpdate()),this.snapshot?.rangeStart!==this.day&&(this.snapshot=void 0),this.controller.update(this.ha,this.config,o=>{(o.status!=="loading"||!this.snapshot)&&(this.snapshot=o)})}async activate(){let e=this.config;if(!e)return;let n=e.tap_action?.action??"details";n!=="none"&&(n==="more-info"?this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:y(e)[0]},bubbles:!0,composed:!0})):n==="navigate"?(history.pushState(null,"",e.tap_action.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))):(this.detailsPage=0,this.detailsOpen=!0,await this.updateComplete,this.isConnected&&this.detailsOpen&&this.renderRoot.querySelector("dialog")?.showModal()))}manageBins(){history.pushState(null,"","/config/integrations/integration/waste_collection_schedule"),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}sourceDetails(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}async changeDetailsPage(e){this.detailsPage=e,await this.updateComplete;let n=this.renderRoot.querySelector("dialog");n?.querySelector(".close")?.focus({preventScroll:!0}),n?.scrollTo(0,0)}keepDetailsFocus(e){if(e.key!=="Tab")return;let n=e.currentTarget,o=Array.from(n.querySelectorAll("button:not([disabled])")),r=o[0],a=o[o.length-1];if(!r||!a)return;let s=n.getRootNode().activeElement;(e.shiftKey&&s===r||!e.shiftKey&&s===a)&&(e.preventDefault(),(e.shiftKey?a:r).focus())}render(){if(!this.config)return h;let e=V(this.config.locale,this.ha),n=C(e),o=this.snapshot,r=[...o?.events??[]].sort(de(e)),a=ot(r),s=o?.rangeStart??this.day??"2000-01-01",c=jt(a,s,this.hour??0,this.config.evening_hour??18),p=c?.group,u=c?a.slice(c.index+1):[],l=this.config.layout==="overview"&&o?.events.some($=>x($)===this.selectedBin)?this.selectedBin:void 0,f=l?r.filter($=>x($)===l):r,g=y(this.config),v=this.config.show_source??g.length>1,b=this.config.title??n.title,m=o?.status??"loading",w=m==="empty"?n.empty:m==="stale"?n.partialEmpty:m==="unavailable"?n.unavailable:n.loading,Z=p?p.events.length>2?`${new Intl.NumberFormat(e).format(p.events.length)} ${n.collections}`:p.events.map($=>$.label).join(" \xB7 "):w,I=c?.moment??"upcoming",P=p?I==="tonight"?n.putOutTonight:U(p.date,s,e):w,Oe=this.config.show_strip??["hero","overview"].includes(this.config.layout??"compact"),Le=Math.min(14,this.config.days_to_show??30),ct=m==="stale"?d`<p class="notice" role="status">${n.stale}</p>`:h,ue=100,me=Math.max(1,Math.ceil(f.length/ue)),D=Math.min(this.detailsPage,me-1),dt=this.detailsOpen?d`<dialog aria-label=${n.schedule} @keydown=${this.keepDetailsFocus} @close=${()=>{this.detailsOpen=!1}}>
      <div class="heading">
        <h2>${b}</h2>
        <button
          class="close"
          aria-label=${n.close}
          @click=${()=>this.renderRoot.querySelector("dialog")?.close()}
        >
          ✕
        </button>
      </div>
      ${f.length?X(ot(f.slice(D*ue,(D+1)*ue)),s,e,ue):d`<p class="state">${w}</p>`}${ct}${o?.messages.map($=>d`<p class="state">${rt($,e)}</p>`)}
      ${me>1?d`<nav class="pages" aria-label=${n.schedule}>
        <button ?disabled=${D===0} @click=${()=>this.changeDetailsPage(D-1)}>${n.previousPage}</button>
        <span aria-live="polite">${new Intl.NumberFormat(e).format(D+1)} / ${new Intl.NumberFormat(e).format(me)}</span>
        <button ?disabled=${D+1===me} @click=${()=>this.changeDetailsPage(D+1)}>${n.nextPage}</button>
      </nav>`:h}
    </dialog>`:h;if(this.badge){let $=p?p.events.slice(0,6).map(an=>an.label).join(" \xB7 ")+(p.events.length>6?` \xB7 +${new Intl.NumberFormat(e).format(p.events.length-6)} ${n.more}`:""):w,ht=`${b}: ${P}. ${$}${m==="stale"?`. ${n.stale}`:""}`,ut=d`<ha-icon aria-hidden="true"
        .icon=${m==="stale"||m==="unavailable"?"mdi:alert-circle-outline":"mdi:trash-can-outline"}></ha-icon>
        <span class="badge-copy"><strong>${p?P:b}</strong>
        <small>${m==="stale"?`${n.staleBadge} \xB7 `:""}${Z}</small></span>`;return this.config.tap_action?.action==="none"?d`<div class="badge" role="img" aria-label=${ht} title=${$}>${ut}</div>`:d`<button class="badge" aria-label=${ht} title=${$} @click=${this.activate}>${ut}</button>${dt}`}let Ne=this.config.tap_action?.action!=="none"&&this.config.layout!=="overview",pt=this.config.tap_action?.action==="more-info"||this.config.tap_action?.action==="navigate"?b:n.details;return d`<ha-card data-appearance=${this.config.appearance??"native"} data-density=${this.config.density??"comfortable"}
        ><section class=${`surface ${this.config.layout}${Ne?" tappable":""}`}>
          ${Ne?d`<button class="surface-action" @click=${this.activate}>
            <span class="sr-only">${pt}</span></button>`:h}
          ${this.config.title!==void 0?d`<div class="heading">
            <h2>${b}</h2>
            <ha-icon aria-hidden="true" icon="mdi:calendar-outline"></ha-icon>
          </div>`:h}
          ${p?this.config.layout==="overview"?Xt({events:r,groups:a,today:s,locale:e,lead:c,artwork:this.config.show_artwork??!0,strip:Oe?Le:0,showSource:v,sources:g,hass:this.ha,maxGroups:this.config.max_groups,selected:l,page:this.binPage,select:$=>{this.selectedBin=$,this.detailsPage=0},changePage:$=>{this.binPage=$}}):this.config.layout==="wall"?Yt({group:p,later:u.slice(0,this.config.max_groups-1),today:s,locale:e,moment:I}):this.config.layout==="schedule"?d`${Oe?he(r,s,e,Le):h}${X(a.slice(0,this.config.max_groups),s,e)}`:d`${je({group:p,today:s,locale:e,moment:I,artwork:this.config.layout==="hero"&&!!this.config.show_artwork})}
                    ${Oe?he(r,s,e,Le):h}
                    ${this.config.layout==="hero"&&u.length?d`<div class="upcoming">${X(u.slice(0,this.config.max_groups-1),s,e)}</div>`:h}`:d`<p class="state" role="status">${w}</p>`}
          ${ct}${m==="unavailable"?o?.messages.map($=>d`<p class="state">${rt($,e)}</p>`):h}
          ${this.config.show_updated&&o?.fetchedAt?d`<p class="updated">${n.updated}: ${Ht(o.fetchedAt,e,o.timeZone)}</p>`:h}
          ${this.config.layout==="overview"?d`${m==="ready"?h:d`<div class=${`source-status ${m}`} role="status">
            <ha-icon aria-hidden="true" .icon=${m==="stale"||m==="unavailable"?"mdi:alert-circle-outline":"mdi:calendar-outline"}></ha-icon>
            <span>${m==="stale"?n.staleBadge:w}</span>
          </div>`}<div class="source-links" aria-label=${n.sources}>${g.map($=>d`<button @click=${()=>this.sourceDetails($)}>${_(this.ha,$,g)} <span aria-hidden="true">↗</span></button>`)}</div>`:h}
        </section>
        ${this.config.tap_action?.action==="none"||Ne?h:d`<button class="action" @click=${this.activate}><span>${pt}</span><ha-icon aria-hidden="true" icon="mdi:chevron-right"></ha-icon></button>`}
        ${this.config.show_manage_bins?d`<button class="action" @click=${this.manageBins}><span>${n.manageBins}</span><ha-icon aria-hidden="true" icon="mdi:cog-outline"></ha-icon></button>`:h}</ha-card
      >${dt}`}};G.styles=Qt,G.properties={snapshot:{state:!0},detailsOpen:{state:!0},detailsPage:{state:!0},selectedBin:{state:!0},binPage:{state:!0}};var He=class extends G{constructor(){super(...arguments);this.badge=!0}static getConfigElement(){return lt("waste-pickup-planner-badge-editor")}static getStubConfig(e){return{...super.getStubConfig(e),type:"custom:waste-pickup-planner-badge"}}};var Tn={source:"Source and layout",appearanceSection:"Appearance",binsSection:"Bins",entities:"Waste sensors or calendars",title:"Title",layout:"Layout",appearance:"Appearance",density:"Density",days_to_show:"Days to show",max_groups:"Visible date groups",show_artwork:"Show bin artwork",show_updated:"Show provider update time",show_manage_bins:"Show Manage bins shortcut",show_source:"Show source names",locale:"Language override (optional)",invalidLocale:"Enter a language code such as nl or en-GB, or leave the field blank.",show_strip:"Show the 14-day strip",evening_hour:"Put-out reminder from (hour)",compact:"Compact",hero:"Hero",schedule:"Schedule",overview:"Overview",wall:"Wall tablet",native:"Native Home Assistant",modern:"Modern",minimal:"Minimal",comfortable:"Comfortable",sourceHelp:"Select one authoritative source per address. For Waste Collection Schedule, choose the combined sensor with Generic details (All attributes in visual bin controls). Calendars also work.",unsupported:"No structured schedule is exposed. Open the sensor settings and choose Generic / All attributes.",binsHelp:"Integration colors apply until you choose an override. Shared bin definitions stay in Waste Collection Schedule.",rangeHelp:"Calendar bin choices come from events in the selected date range. Bins without records can be added in Advanced.",calendarColors:"Calendars only give a name and date for each pickup, so their bins stay neutral. The Waste Collection Schedule sensor for the same address adds bin types and the colors your source provides.",useSensor:"Use the sensor instead",noBins:"No bins found in the supplied schedule.",calendarLoading:"Loading calendar bins\u2026",calendarFailed:"Some calendar bins could not be loaded. Check the source entity or try again.",customize:"Edit bin",displayName:"Display name",localColor:"Local bin color",binPicture:"Bin picture (optional)",pictureHelp:"Use a /local/ image path in Hero or Overview with bin artwork enabled.",invalidPicture:"Enter a local image path such as /local/bins/paper.png.",inheritedColor:"Inherited card color",integrationColor:"Integration color",localColorStatus:"Local color",varyingColors:"Integration colors vary by bin.",neutralColor:"No integration color is available; artwork stays neutral.",resetInherited:"Use inherited card color",resetIntegration:"Use integration color",hide:"Hide this collection",hidden:"Hidden",local:"Customized",integration:"Integration",done:"Done",remove:"Reset this override",matching:"Advanced matching and icon",type:"Category ID or exact calendar name",binSource:"Source entity (optional)",label:"Exact bin name (optional)",icon:"Icon (mdi:\u2026)",color:"Local color (#RRGGBB)",advanced:"Advanced settings",advancedOverride:"Add a category or missing bin override",overrideHelp:"Use the exact type ID, or the complete collection name for older sensors and calendars.",addOverride:"Add collection override",tap:"Tap action",details:"View schedule","more-info":"Entity details",overrideLimit:"This card supports up to 100 overrides. Reset an unused override before adding another.",navigate:"Open dashboard",none:"No action",navigationPath:"Dashboard path",retry:"Retry"},In={source:"\u0179r\xF3d\u0142o i uk\u0142ad",appearanceSection:"Wygl\u0105d",binsSection:"Pojemniki",entities:"Sensory odpad\xF3w lub kalendarze",title:"Tytu\u0142",layout:"Uk\u0142ad",appearance:"Wygl\u0105d",density:"Odst\u0119py",days_to_show:"Liczba dni",max_groups:"Widoczne grupy termin\xF3w",show_artwork:"Poka\u017C ilustracje pojemnik\xF3w",show_updated:"Poka\u017C czas aktualizacji \u017Ar\xF3d\u0142a",show_manage_bins:"Poka\u017C skr\xF3t Zarz\u0105dzaj pojemnikami",show_source:"Poka\u017C nazwy \u017Ar\xF3de\u0142",locale:"J\u0119zyk (opcjonalnie)",invalidLocale:"Wpisz kod j\u0119zyka, np. pl lub pl-PL, albo pozostaw pole puste.",show_strip:"Poka\u017C pasek 14 dni",evening_hour:"Przypomnienie o wystawieniu od (godzina)",compact:"Kompaktowy",hero:"Wyr\xF3\u017Cniony",schedule:"Harmonogram",overview:"Przegl\u0105d",wall:"Tablet \u015Bcienny",native:"Natywny Home Assistant",modern:"Nowoczesny",minimal:"Minimalistyczny",comfortable:"Wygodne",sourceHelp:"Wybierz jedno g\u0142\xF3wne \u017Ar\xF3d\u0142o dla ka\u017Cdego adresu. W Waste Collection Schedule wybierz sensor zbiorczy ze szczeg\xF3\u0142ami Generic (Wszystkie atrybuty w ustawieniach wizualnych). Mo\u017Cesz te\u017C u\u017Cy\u0107 kalendarza.",unsupported:"Sensor nie udost\u0119pnia danych harmonogramu. Otw\xF3rz jego ustawienia i wybierz Generic / Wszystkie atrybuty.",binsHelp:"Kolory integracji obowi\u0105zuj\u0105 do wybrania w\u0142asnych. Wsp\xF3lne definicje pojemnik\xF3w pozostaj\u0105 w Waste Collection Schedule.",rangeHelp:"Pojemniki kalendarza pochodz\u0105 z wydarze\u0144 w wybranym zakresie dat. Pojemniki bez termin\xF3w mo\u017Cna doda\u0107 w ustawieniach zaawansowanych.",calendarColors:"Kalendarze podaj\u0105 tylko nazw\u0119 i dat\u0119 odbioru, wi\u0119c ich pojemniki pozostaj\u0105 neutralne. Sensor Waste Collection Schedule dla tego samego adresu dodaje rodzaje pojemnik\xF3w i kolory podane przez \u017Ar\xF3d\u0142o.",useSensor:"U\u017Cyj sensora",noBins:"Brak pojemnik\xF3w w udost\u0119pnionym harmonogramie.",calendarLoading:"\u0141adowanie pojemnik\xF3w kalendarza\u2026",calendarFailed:"Nie uda\u0142o si\u0119 wczyta\u0107 niekt\xF3rych pojemnik\xF3w kalendarza. Sprawd\u017A encj\u0119 \u017Ar\xF3d\u0142ow\u0105 lub spr\xF3buj ponownie.",customize:"Edytuj pojemnik",displayName:"Wy\u015Bwietlana nazwa",localColor:"W\u0142asny kolor pojemnika",binPicture:"Zdj\u0119cie pojemnika (opcjonalne)",pictureHelp:"U\u017Cyj \u015Bcie\u017Cki /local/ w widoku wyr\xF3\u017Cnionym lub przegl\u0105dzie z w\u0142\u0105czonymi ilustracjami.",invalidPicture:"Wpisz lokaln\u0105 \u015Bcie\u017Ck\u0119 obrazu, np. /local/bins/papier.png.",inheritedColor:"Odziedziczony kolor karty",integrationColor:"Kolor integracji",localColorStatus:"W\u0142asny kolor",varyingColors:"Kolory integracji r\xF3\u017Cni\u0105 si\u0119 mi\u0119dzy pojemnikami.",neutralColor:"Brak koloru integracji; ilustracje pozostaj\u0105 neutralne.",resetInherited:"U\u017Cyj odziedziczonego koloru karty",resetIntegration:"U\u017Cyj koloru integracji",hide:"Ukryj ten odbi\xF3r",hidden:"Ukryty",local:"Dostosowany",integration:"Integracja",done:"Gotowe",remove:"Przywr\xF3\u0107 ustawienia tego wpisu",matching:"Zaawansowane dopasowanie i ikona",type:"ID kategorii lub dok\u0142adna nazwa kalendarza",binSource:"Encja \u017Ar\xF3d\u0142owa (opcjonalnie)",label:"Dok\u0142adna nazwa pojemnika (opcjonalnie)",icon:"Ikona (mdi:\u2026)",color:"W\u0142asny kolor (#RRGGBB)",advanced:"Ustawienia zaawansowane",advancedOverride:"Dodaj wpis dla kategorii lub brakuj\u0105cego pojemnika",overrideHelp:"U\u017Cyj dok\u0142adnego ID kategorii lub pe\u0142nej nazwy odbioru ze starszych sensor\xF3w i kalendarzy.",addOverride:"Dodaj wpis odbioru",tap:"Akcja po dotkni\u0119ciu",details:"Zobacz harmonogram","more-info":"Szczeg\xF3\u0142y encji",overrideLimit:"Karta obs\u0142uguje do 100 w\u0142asnych wpis\xF3w. Usu\u0144 nieu\u017Cywany wpis przed dodaniem kolejnego.",navigate:"Otw\xF3rz pulpit",none:"Brak akcji",navigationPath:"\u015Acie\u017Cka pulpitu",retry:"Spr\xF3buj ponownie"},Pn={source:"Bron en indeling",appearanceSection:"Weergave",binsSection:"Containers",entities:"Afvalsensoren of kalenders",title:"Titel",layout:"Indeling",appearance:"Weergave",density:"Afstand",days_to_show:"Aantal dagen",max_groups:"Zichtbare datumgroepen",show_artwork:"Toon containerillustraties",show_updated:"Toon wanneer de bron is bijgewerkt",show_manage_bins:"Toon de snelkoppeling voor containerbeheer",show_source:"Toon bronnamen",locale:"Taal instellen (optioneel)",invalidLocale:"Voer een taalcode in, zoals nl of nl-BE, of laat het veld leeg.",show_strip:"Toon de strook met 14 dagen",evening_hour:"Herinnering om containers buiten te zetten vanaf (uur)",compact:"Compact",hero:"Uitgelicht",schedule:"Schema",overview:"Overzicht",wall:"Wandtablet",native:"Standaard Home Assistant",modern:"Modern",minimal:"Minimalistisch",comfortable:"Ruim",sourceHelp:"Kies \xE9\xE9n hoofdbron per adres. Gebruik in Waste Collection Schedule de gecombineerde sensor met Generic-gegevens (Alle attributen in de visuele containerinstellingen). Je kunt ook een kalender gebruiken.",unsupported:"De sensor biedt geen gestructureerd schema. Open de sensorinstellingen en kies Generic / Alle attributen.",binsHelp:"De kleuren van de integratie gelden totdat je zelf een kleur kiest. Gedeelde containerinstellingen beheer je in Waste Collection Schedule.",rangeHelp:"De beschikbare containers komen uit kalenderafspraken in de gekozen periode. Je kunt containers zonder afspraken toevoegen bij Geavanceerde instellingen.",calendarColors:"Kalenders bevatten alleen een naam en een datum per inzameling, dus de containers houden een neutrale kleur. De Waste Collection Schedule-sensor voor hetzelfde adres geeft ook de containertypen en kleuren uit je bron door.",useSensor:"Gebruik deze sensor",noBins:"Geen containers gevonden in het opgegeven schema.",calendarLoading:"Containers uit de kalender laden\u2026",calendarFailed:"Sommige containers konden niet uit de kalender worden geladen. Controleer de bronentiteit of probeer het opnieuw.",customize:"Container bewerken",displayName:"Weergavenaam",localColor:"Eigen containerkleur",binPicture:"Containerafbeelding (optioneel)",pictureHelp:"Gebruik een /local/-afbeelding in Uitgelicht of Overzicht met containerillustraties aan.",invalidPicture:"Voer een lokaal afbeeldingspad in, bijvoorbeeld /local/bins/papier.png.",inheritedColor:"Overgenomen kaartkleur",integrationColor:"Kleur van de integratie",localColorStatus:"Eigen kleur",varyingColors:"De integratiekleuren verschillen per container.",neutralColor:"Er is geen integratiekleur beschikbaar. De illustratie houdt een neutrale kleur.",resetInherited:"Gebruik de overgenomen kaartkleur",resetIntegration:"Gebruik de kleur van de integratie",hide:"Verberg deze inzameling",hidden:"Verborgen",local:"Aangepast",integration:"Integratie",done:"Klaar",remove:"Deze aanpassing herstellen",matching:"Geavanceerde selectie en pictogram",type:"Categorie-ID of exacte kalendernaam",binSource:"Bronentiteit (optioneel)",label:"Exacte containernaam (optioneel)",icon:"Pictogram (mdi:\u2026)",color:"Eigen kleur (#RRGGBB)",advanced:"Geavanceerde instellingen",advancedOverride:"Instelling voor een categorie of ontbrekende container toevoegen",overrideHelp:"Gebruik de exacte type-ID of, voor oudere sensoren en kalenders, de volledige naam van de inzameling.",addOverride:"Inzamelinstelling toevoegen",tap:"Actie bij tikken",details:"Bekijk het inzamelschema","more-info":"Entiteitsdetails",overrideLimit:"Deze kaart ondersteunt maximaal 100 aanpassingen. Verwijder een ongebruikte aanpassing voordat je er een toevoegt.",navigate:"Dashboard openen",none:"Geen actie",navigationPath:"Dashboardpad",retry:"Opnieuw proberen"},Dn=new Map([["nl",Pn],["pl",In]]),en=i=>ke(i,Dn,Tn);var tn=te`
  * { box-sizing: border-box; }
  :host { display: block; color: var(--primary-text-color); }
  h3 { font-size: 16px; margin: 24px 0 12px; }
  label { display: block; margin: 12px 0; font-size: 14px; }
  input, select, button { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 8px; min-height: 44px; padding: 8px; max-width: 100%; }
  input:not([type="checkbox"]), select { display: block; width: 100%; margin-top: 5px; }
  fieldset { min-width: 0; border: 1px solid var(--divider-color); border-radius: 12px; margin: 12px 0; padding: 12px; }
  button { cursor: pointer; }
  button:disabled { opacity: .5; cursor: default; }
  p { font-size: 13px; color: var(--secondary-text-color); line-height: 1.5; overflow-wrap: anywhere; }
  summary { cursor: pointer; min-height: 44px; display: flex; align-items: center; }
  button:focus-visible, input:focus-visible, select:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  legend { overflow-wrap: anywhere; max-width: 100%; }
  input[type="color"] { height: 48px; cursor: pointer; }
  .check { display: flex; align-items: center; gap: 10px; min-height: 44px; }
  .check input { min-height: 0; width: 20px; height: 20px; padding: 0; flex-shrink: 0; }
  .warning { padding: 12px; border-inline-start: 3px solid var(--warning-color, #ffa600); }
  .hint { display: grid; gap: 8px; justify-items: start; padding: 4px 12px 12px; border-inline-start: 3px solid var(--info-color, #039be5); }
  .hint p { margin: 8px 0 0; }
  .bin-list { display: grid; gap: 6px; }
  .bin-row { display: flex; align-items: center; gap: 12px; padding: 10px 12px; width: 100%; text-align: start; min-height: 60px; }
  .bin-row[aria-pressed="true"] { border-color: var(--primary-color); }
  .bin-copy { min-width: 0; flex: 1; }
  .bin-copy strong, .bin-copy small { display: block; overflow-wrap: anywhere; }
  .bin-copy small { color: var(--secondary-text-color); font-size: 12px; margin-top: 4px; }
  .swatch { width: 14px; height: 30px; border-radius: 4px; flex-shrink: 0; background: var(--waste-type-color, var(--secondary-text-color)); }
  .buttons { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
`;function nn(i){return{...i,entities:y(i),layout:i.layout??"compact",appearance:i.appearance??"native",density:i.density??"comfortable",show_artwork:i.show_artwork??i.layout==="overview",show_source:i.show_source??y(i).length>1,show_strip:i.show_strip??["hero","overview"].includes(i.layout??"compact"),evening_hour:i.evening_hour??18}}function on(i,t,e){let n=Object.fromEntries(e.filter(o=>Object.prototype.hasOwnProperty.call(t,o)&&JSON.stringify(i[o])!==JSON.stringify(t[o])).map(o=>[o,t[o]]));return Object.prototype.hasOwnProperty.call(n,"entities")&&(n.entity=void 0),n}var F=class extends k{constructor(){super(...arguments);this.invalidLocale=!1;this.controller=new Y}set hass(e){let n=this.ha;this.ha=e,(!n||n.connection!==e.connection||n.config.time_zone!==e.config.time_zone)&&(this.controller.reset(),this.calendarSnapshot=void 0),(!n||n.connection!==e.connection||n.config.time_zone!==e.config.time_zone||y(this.config??{type:""}).some(o=>n.states[o]!==e.states[o]))&&this.refreshBins(),this.requestUpdate()}get hass(){return this.ha}setConfig(e){let n=this.config;this.config={...e},e.locale!==n?.locale&&(this.invalidLocale=!1),(!n||JSON.stringify(y(n))!==JSON.stringify(y(e))||n.days_to_show!==e.days_to_show)&&(this.controller.reset(),this.calendarSnapshot=void 0,this.editing=void 0,this.refreshBins()),this.editing!==void 0&&!this.config.overrides?.[this.editing]&&(this.editing=void 0)}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this.refreshBins(),6e4),this.refreshBins()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.controller.cancel()}refreshBins(){if(!(!this.isConnected||!this.ha||!this.config))try{let e=Ce({...this.config,overrides:[]});if(!y(e).some(n=>n.startsWith("calendar.")))return;this.controller.update(this.ha,e,n=>{(n.status!=="loading"||!this.calendarSnapshot)&&(this.calendarSnapshot=n)})}catch{}}changed(e){this.setConfig({...this.config,...e}),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0}))}override(e,n){let o=[...this.config?.overrides??[]];o[e]={...o[e],...n},this.changed({overrides:o})}form(e,n){let o=this.config.type.includes("badge"),r=(c,p)=>({name:c,selector:{select:{options:p.map(u=>({value:u,label:n[u]})),mode:"dropdown"}}}),a=[{name:"entities",required:!0,selector:{entity:{domain:["sensor","calendar"],multiple:!0,include_entities:Ie(this.ha,this.config)}}},{name:"title",selector:{text:{}}},r("layout",["compact","hero","schedule","overview","wall"]),r("appearance",["native","modern","minimal"]),r("density",["comfortable","compact"]),{name:"days_to_show",selector:{number:{min:1,max:366,mode:"box"}}},{name:"max_groups",selector:{number:{min:1,max:50,mode:"box"}}},{name:"evening_hour",selector:{number:{min:0,max:23,mode:"box",unit_of_measurement:"h"}}},...["show_artwork","show_updated","show_manage_bins","show_source","show_strip"].map(c=>({name:c,selector:{boolean:{}}}))].filter(c=>e.includes(c.name)&&(!o||!["layout","max_groups","show_artwork","show_manage_bins","appearance","density","show_source","show_strip"].includes(c.name)));if(!a.length)return h;let s=nn(this.config);return d`<ha-form .hass=${this.ha} .data=${s} .schema=${a}
      .computeLabel=${c=>n[c.name]}
      @value-changed=${c=>{let p=on(s,c.detail.value,a.map(u=>u.name));Object.keys(p).length&&this.changed(p)}}></ha-form>`}changeLocale(e){let n=e.value.trim(),o=N(n);this.invalidLocale=!!(n&&!o),!this.invalidLocale&&(e.value=o??"",o!==this.config?.locale&&this.changed({locale:o}))}changePicture(e,n,o){let r=n.value.trim();n.setCustomValidity(r&&!se(r)?o.invalidPicture:""),n.reportValidity()&&(n.value=r,this.override(e,{picture:r||void 0}))}editPanel(e,n,o,r){let a=this.editing;if(a===void 0||!this.config.overrides?.[a])return h;let s=this.config.overrides[a],c=Bt(s,this.config.overrides),p=n.filter(m=>Te(m,s)),u=new Set(p.map(m=>m.color)),l=u.size===1?p[0]?.color:void 0,f=c?.color?`${e.inheritedColor}: ${c.color}`:u.size>1?e.varyingColors:l?`${e.integrationColor}: ${l}`:e.neutralColor,g=s.source&&s.label?o.find(m=>Te(m,s)):void 0,v={sourceId:s.source??"",typeId:s.type,originalLabel:s.label??s.type,label:s.name??s.label??s.type},b=R(g??v,r);return d`<fieldset><legend>${b}${s.source?d` · ${_(this.ha,s.source,y(this.config))}`:h}</legend>
      <label>${e.displayName}<input .value=${s.name??""} placeholder=${c?.name??s.label??s.type}
        @input=${m=>this.override(a,{name:m.target.value||void 0})} /></label>
      <label>${e.localColor}<input type="color" .value=${s.color??c?.color??l??"#808080"}
        @input=${m=>this.override(a,{color:m.target.value})} /></label>
      <p>${s.color?`${e.localColorStatus}: ${s.color}`:f}</p>
      ${s.color?d`<button @click=${()=>this.override(a,{color:void 0})}>${c?.color?e.resetInherited:e.resetIntegration}</button>`:h}
      ${this.config.type.includes("badge")?h:d`
        <label>${e.binPicture}<input type="text" inputmode="url"
          .value=${s.picture??""} placeholder=${c?.picture??"/local/bins/paper.png"}
          aria-describedby=${`bin-picture-help-${a}`}
          @input=${m=>m.currentTarget.setCustomValidity("")}
          @change=${m=>this.changePicture(a,m.currentTarget,e)}
        ></label>
        <p id=${`bin-picture-help-${a}`}>${e.pictureHelp}</p>`}
      <label class="check"><input type="checkbox" .checked=${s.hidden??c?.hidden??!1}
        @change=${m=>this.override(a,{hidden:m.target.checked})} />${e.hide}</label>
      <details><summary>${e.matching}</summary>
        ${["type","source","label","icon","color"].map(m=>d`<label>${m==="source"?e.binSource:e[m]}<input .value=${s[m]??""}
          @change=${w=>this.override(a,{[m]:w.target.value||void 0})} /></label>`)}
      </details>
      <div class="buttons"><button @click=${()=>{this.editing=void 0}}>${e.done}</button>
        <button @click=${()=>{this.editing=void 0,this.changed({overrides:this.config.overrides.filter((m,w)=>w!==a)})}}>${e.remove}</button></div>
    </fieldset>`}render(){if(!this.config||!this.ha)return h;let e=en(V(this.config.locale,this.ha)),n=Wt(this.ha,this.config,this.calendarSnapshot?.events),o=this.config.overrides??[],r=y(this.config),a=n.map(l=>({...l,originalLabel:l.label,label:pe(l,o)?.name??l.label})),s=y(this.config).filter(l=>l.startsWith("sensor.")&&this.ha.states[l]&&!z(this.ha.states[l]).supported),c=o.map((l,f)=>({o:l,index:f})).filter(({o:l})=>!n.some(f=>l.type===(f.typeId??f.label)&&l.source===f.sourceId&&l.label===f.label)),p=c.map(({o:l})=>({sourceId:l.source??"",typeId:l.type,originalLabel:l.label??l.type,label:l.name??l.label??l.type})),u=[...a,...p];return d`<h3>${e.source}</h3>${this.form(["entities","title","layout"],e)}<p>${e.sourceHelp}</p>
      ${s.length?d`<p class="warning" role="status">${s.join(", ")}: ${e.unsupported}</p>`:h}
      ${r.some(l=>l.startsWith("calendar."))?d`<div class="hint"><p>${e.calendarColors}</p>
        ${Ut(this.ha,this.config).map(({calendar:l,sensor:f})=>d`<button
          aria-label=${`${e.useSensor}: ${_(this.ha,f,[f])} \xB7 ${_(this.ha,l,r)}`}
          @click=${()=>{this.editing=void 0,this.changed(Rt(this.ha,this.config,l,f))}}>${e.useSensor} · ${_(this.ha,f,[f])}</button>`)}</div>`:h}
      ${this.config.type.includes("badge")?h:d`<h3>${e.appearanceSection}</h3>${this.form(["appearance","density","show_artwork","show_strip","show_source","show_manage_bins"],e)}`}
      <h3>${e.binsSection}</h3><p>${e.binsHelp}</p>
      ${o.length>=100?d`<p role="status">${e.overrideLimit}</p>`:h}
      <div class="bin-list">${n.map((l,f)=>{let g=o.findIndex(m=>m.type===(l.typeId??l.label)&&m.source===l.sourceId&&m.label===l.label),v=pe(l,o),b=R(a[f],u);return d`<button class="bin-row" aria-label=${`${e.customize}: ${b} \xB7 ${_(this.ha,l.sourceId,r)}`} aria-pressed=${g>=0&&this.editing===g} ?disabled=${g<0&&o.length>=100}
          @click=${()=>{g>=0?this.editing=g:(this.changed({overrides:[...o,{type:l.typeId??l.label,source:l.sourceId,label:l.label}]}),this.editing=o.length)}}><span class="swatch" aria-hidden="true" style=${T({"--waste-type-color":v?.color??l.color})}></span>
          <span class="bin-copy"><strong>${b}</strong><small>${_(this.ha,l.sourceId,r)} · ${v?.hidden?e.hidden:v?.hidden!==void 0||v?.color||v?.name||v?.icon||v?.picture?e.local:e.integration}</small></span><span aria-hidden="true">✎</span></button>
          ${g>=0&&this.editing===g?this.editPanel(e,n,a,u):h}`})}${c.map(({o:l,index:f},g)=>d`<button class="bin-row" aria-pressed=${this.editing===f} @click=${()=>{this.editing=f}}>
        <span class="bin-copy"><strong>${R(p[g],u)}</strong><small>${l.source?_(this.ha,l.source,r):e.matching}</small></span><span aria-hidden="true">✎</span></button>
        ${this.editing===f?this.editPanel(e,n,a,u):h}`)}</div>
      ${n.length?h:d`<p>${e.noBins}</p>`}
      ${y(this.config).some(l=>l.startsWith("calendar."))?d`<p>${e.rangeHelp}</p>
        ${!this.calendarSnapshot||this.calendarSnapshot.status==="loading"?d`<p role="status">${e.calendarLoading}</p>`:this.calendarSnapshot.messages.some(l=>l.source.startsWith("calendar."))?d`<p class="warning" role="status">${e.calendarFailed} <button @click=${this.refreshBins}>${e.retry}</button></p>`:h}`:h}
      <details><summary>${e.advanced}</summary>${this.form(["days_to_show","max_groups","evening_hour","show_updated"],e)}
        <label>${e.locale}<input .value=${this.config.locale??""} spellcheck="false"
          aria-invalid=${this.invalidLocale?"true":"false"}
          aria-describedby=${this.invalidLocale?"locale-error":h}
          @change=${l=>this.changeLocale(l.target)} /></label>
        ${this.invalidLocale?d`<p id="locale-error" class="warning" role="alert">${e.invalidLocale}</p>`:h}
        <label>${e.tap}<select .value=${this.config.tap_action?.action??"details"} @change=${l=>this.changed({tap_action:{action:l.target.value}})}>
          ${["details","more-info","navigate","none"].map(l=>d`<option value=${l}>${e[l]}</option>`)}</select></label>
        ${this.config.tap_action?.action==="navigate"?d`<label>${e.navigationPath}<input .value=${this.config.tap_action.navigation_path??""} placeholder="/lovelace/waste"
          @change=${l=>this.changed({tap_action:{action:"navigate",navigation_path:l.target.value}})} /></label>`:h}
        <details><summary>${e.advancedOverride}</summary><p>${e.overrideHelp}</p><button ?disabled=${o.length>=100} @click=${()=>{this.changed({overrides:[...o,{type:"collection_name"}]}),this.editing=o.length}}>${e.addOverride}</button></details>
      </details>`}};F.properties={config:{state:!0},editing:{state:!0},calendarSnapshot:{state:!0},invalidLocale:{state:!0}},F.styles=tn;var Me=class extends F{};customElements.define("waste-pickup-planner-card",G);customElements.define("waste-pickup-planner-badge",He);customElements.define("waste-pickup-planner-card-editor",F);customElements.define("waste-pickup-planner-badge-editor",Me);var rn=window;(rn.customCards??=[]).push({type:"waste-pickup-planner-card",name:"Waste Pickup Planner",description:"Date-grouped waste collections with compact, hero and schedule layouts.",preview:!0});(rn.customBadges??=[]).push({type:"waste-pickup-planner-badge",name:"Waste Pickup Planner Badge",description:"The next collection date and types, with schedule details."});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
