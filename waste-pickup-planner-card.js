var me=globalThis,fe=me.ShadowRoot&&(me.ShadyCSS===void 0||me.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Be=Symbol(),gt=new WeakMap,ee=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Be)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(fe&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=gt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&gt.set(t,e))}return e}toString(){return this.cssText}},mt=i=>new ee(typeof i=="string"?i:i+"",void 0,Be),te=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((n,o,r)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[r+1],i[0]);return new ee(t,i,Be)},ft=(i,e)=>{if(fe)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),o=me.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=t.cssText,i.appendChild(n)}},Ue=fe?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return mt(t)})(i):i;var{is:ln,defineProperty:cn,getOwnPropertyDescriptor:dn,getOwnPropertyNames:pn,getOwnPropertySymbols:un,getPrototypeOf:hn}=Object,be=globalThis,bt=be.trustedTypes,gn=bt?bt.emptyScript:"",mn=be.reactiveElementPolyfillSupport,ne=(i,e)=>i,Re={toAttribute(i,e){switch(e){case Boolean:i=i?gn:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},vt=(i,e)=>!ln(i,e),yt={attribute:!0,type:String,converter:Re,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),be.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=yt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),o=this.getPropertyDescriptor(e,n,t);o!==void 0&&cn(this.prototype,e,o)}}static getPropertyDescriptor(e,t,n){let{get:o,set:r}=dn(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:o,set(a){let s=o?.call(this);r?.call(this,a),this.requestUpdate(e,s,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??yt}static _$Ei(){if(this.hasOwnProperty(ne("elementProperties")))return;let e=hn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ne("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ne("properties"))){let t=this.properties,n=[...pn(t),...un(t)];for(let o of n)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,o]of t)this.elementProperties.set(n,o)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let o=this._$Eu(t,n);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let o of n)t.unshift(Ue(o))}else e!==void 0&&t.push(Ue(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ft(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,n);if(o!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Re).toAttribute(t,n.type);this._$Em=e,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(e,t){let n=this.constructor,o=n._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let r=n.getPropertyOptions(o),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Re;this._$Em=o;let s=a.fromAttribute(t,r.type);this[o]=s??this._$Ej?.get(o)??s,this._$Em=null}}requestUpdate(e,t,n,o=!1,r){if(e!==void 0){let a=this.constructor;if(o===!1&&(r=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??vt)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:o,wrapped:r},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),r!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[o,r]of n){let{wrapped:a}=r,s=this[o];a!==!0||this._$AL.has(o)||s===void 0||this.C(o,void 0,r,s)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[ne("elementProperties")]=new Map,A[ne("finalized")]=new Map,mn?.({ReactiveElement:A}),(be.reactiveElementVersions??=[]).push("2.1.2");var Ge=globalThis,wt=i=>i,ye=Ge.trustedTypes,$t=ye?ye.createPolicy("lit-html",{createHTML:i=>i}):void 0,Fe="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,Ke="?"+S,fn=`<${Ke}>`,L=document,oe=()=>L.createComment(""),re=i=>i===null||typeof i!="object"&&typeof i!="function",Ze=Array.isArray,St=i=>Ze(i)||typeof i?.[Symbol.iterator]=="function",We=`[ 	
\f\r]`,ie=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xt=/-->/g,kt=/>/g,H=RegExp(`>|${We}(?:([^\\s"'>=/]+)(${We}*=${We}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_t=/'/g,Ct=/"/g,Et=/^(?:script|style|textarea|title)$/i,Ve=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),d=Ve(1),Un=Ve(2),Rn=Ve(3),E=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),At=new WeakMap,j=L.createTreeWalker(L,129);function zt(i,e){if(!Ze(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return $t!==void 0?$t.createHTML(e):e}var Tt=(i,e)=>{let t=i.length-1,n=[],o,r=e===2?"<svg>":e===3?"<math>":"",a=ie;for(let s=0;s<t;s++){let c=i[s],p,h,l=-1,f=0;for(;f<c.length&&(a.lastIndex=f,h=a.exec(c),h!==null);)f=a.lastIndex,a===ie?h[1]==="!--"?a=xt:h[1]!==void 0?a=kt:h[2]!==void 0?(Et.test(h[2])&&(o=RegExp("</"+h[2],"g")),a=H):h[3]!==void 0&&(a=H):a===H?h[0]===">"?(a=o??ie,l=-1):h[1]===void 0?l=-2:(l=a.lastIndex-h[2].length,p=h[1],a=h[3]===void 0?H:h[3]==='"'?Ct:_t):a===Ct||a===_t?a=H:a===xt||a===kt?a=ie:(a=H,o=void 0);let m=a===H&&i[s+1].startsWith("/>")?" ":"";r+=a===ie?c+fn:l>=0?(n.push(p),c.slice(0,l)+Fe+c.slice(l)+S+m):c+S+(l===-2?s:m)}return[zt(i,r+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},ae=class i{constructor({strings:e,_$litType$:t},n){let o;this.parts=[];let r=0,a=0,s=e.length-1,c=this.parts,[p,h]=Tt(e,t);if(this.el=i.createElement(p,n),j.currentNode=this.el.content,t===2||t===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(o=j.nextNode())!==null&&c.length<s;){if(o.nodeType===1){if(o.hasAttributes())for(let l of o.getAttributeNames())if(l.endsWith(Fe)){let f=h[a++],m=o.getAttribute(l).split(S),v=/([.?@])?(.*)/.exec(f);c.push({type:1,index:r,name:v[2],strings:m,ctor:v[1]==="."?we:v[1]==="?"?$e:v[1]==="@"?xe:O}),o.removeAttribute(l)}else l.startsWith(S)&&(c.push({type:6,index:r}),o.removeAttribute(l));if(Et.test(o.tagName)){let l=o.textContent.split(S),f=l.length-1;if(f>0){o.textContent=ye?ye.emptyScript:"";for(let m=0;m<f;m++)o.append(l[m],oe()),j.nextNode(),c.push({type:2,index:++r});o.append(l[f],oe())}}}else if(o.nodeType===8)if(o.data===Ke)c.push({type:2,index:r});else{let l=-1;for(;(l=o.data.indexOf(S,l+1))!==-1;)c.push({type:7,index:r}),l+=S.length-1}r++}}static createElement(e,t){let n=L.createElement("template");return n.innerHTML=e,n}};function M(i,e,t=i,n){if(e===E)return e;let o=n!==void 0?t._$Co?.[n]:t._$Cl,r=re(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(i),o._$AT(i,t,n)),n!==void 0?(t._$Co??=[])[n]=o:t._$Cl=o),o!==void 0&&(e=M(i,o._$AS(i,e.values),o,n)),e}var ve=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,o=(e?.creationScope??L).importNode(t,!0);j.currentNode=o;let r=j.nextNode(),a=0,s=0,c=n[0];for(;c!==void 0;){if(a===c.index){let p;c.type===2?p=new Z(r,r.nextSibling,this,e):c.type===1?p=new c.ctor(r,c.name,c.strings,this,e):c.type===6&&(p=new ke(r,this,e)),this._$AV.push(p),c=n[++s]}a!==c?.index&&(r=j.nextNode(),a++)}return j.currentNode=L,o}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},Z=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,o){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=M(this,e,t),re(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==E&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):St(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&re(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,o=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=ae.createElement(zt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(t);else{let r=new ve(o,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(e){let t=At.get(e.strings);return t===void 0&&At.set(e.strings,t=new ae(e)),t}k(e){Ze(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,o=0;for(let r of e)o===t.length?t.push(n=new i(this.O(oe()),this.O(oe()),this,this.options)):n=t[o],n._$AI(r),o++;o<t.length&&(this._$AR(n&&n._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=wt(e).nextSibling;wt(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},O=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,o,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=u}_$AI(e,t=this,n,o){let r=this.strings,a=!1;if(r===void 0)e=M(this,e,t,0),a=!re(e)||e!==this._$AH&&e!==E,a&&(this._$AH=e);else{let s=e,c,p;for(e=r[0],c=0;c<r.length-1;c++)p=M(this,s[n+c],t,c),p===E&&(p=this._$AH[c]),a||=!re(p)||p!==this._$AH[c],p===u?e=u:e!==u&&(e+=(p??"")+r[c+1]),this._$AH[c]=p}a&&!o&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},we=class extends O{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},$e=class extends O{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},xe=class extends O{constructor(e,t,n,o,r){super(e,t,n,o,r),this.type=5}_$AI(e,t=this){if((e=M(this,e,t,0)??u)===E)return;let n=this._$AH,o=e===u&&n!==u||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==u&&(n===u||o);o&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ke=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){M(this,e)}},Dt={M:Fe,P:S,A:Ke,C:1,L:Tt,R:ve,D:St,V:M,I:Z,H:O,N:$e,U:xe,B:we,F:ke},bn=Ge.litHtmlPolyfillSupport;bn?.(ae,Z),(Ge.litHtmlVersions??=[]).push("3.3.3");var It=(i,e,t)=>{let n=t?.renderBefore??e,o=n._$litPart$;if(o===void 0){let r=t?.renderBefore??null;n._$litPart$=o=new Z(e.insertBefore(oe(),r),r,void 0,t??{})}return o._$AI(i),o};var qe=globalThis,C=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=It(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};C._$litElement$=!0,C.finalized=!0,qe.litElementHydrateSupport?.({LitElement:C});var yn=qe.litElementPolyfillSupport;yn?.({LitElement:C});(qe.litElementVersions??=[]).push("4.2.2");function N(i){if(!(typeof i!="string"||!i.trim()))try{return Intl.getCanonicalLocales(i.trim().replaceAll("_","-"))[0]}catch{return}}function V(i,e){return N(i)??N(e?.locale?.language)??N(e?.language)??"en"}function _e(i,e,t){return e.get(i.split("-")[0].toLowerCase())??t}var Je=i=>typeof i=="string"&&/^#[\da-f]{6}$/i.test(i),Qe=i=>typeof i=="string"&&/^mdi:[a-z0-9-]+$/.test(i);function se(i){if(typeof i!="string"||!i.startsWith("/local/")||/[?#]/.test(i))return!1;try{let e=i.slice(7).split("/").map(n=>decodeURIComponent(n)),t=e[e.length-1];return e.every(n=>n&&n!=="."&&n!==".."&&!/[\\/%\u0000-\u001f\u007f]/.test(n))&&/\.(avif|gif|jpe?g|png|webp)$/i.test(t)}catch{return!1}}function b(i){return[...new Set(i.entities??(i.entity?[i.entity]:[]))]}function Ce(i){if(!i||typeof i!="object")throw new Error("Choose a waste sensor or calendar.");if(i.entities!==void 0&&(!Array.isArray(i.entities)||i.entities.some(n=>typeof n!="string")))throw new Error("entities must be an array of entity IDs.");if(i.entity&&i.entities)throw new Error("Use entity or entities, not both.");let e=b(i);if(!e.length||e.length>12||e.some(n=>!/^(sensor|calendar)\.[a-z0-9_]+$/.test(n)))throw new Error("Choose 1\u201312 sensor or calendar entities.");if(i.layout!==void 0&&!["compact","hero","schedule","overview","wall"].includes(i.layout))throw new Error("Unknown layout.");if(i.appearance!==void 0&&!["native","modern","minimal"].includes(i.appearance))throw new Error("Unknown appearance.");if(i.density!==void 0&&!["comfortable","compact"].includes(i.density))throw new Error("Unknown density.");for(let[n,o]of[["days_to_show",366],["max_groups",50]]){let r=i[n];if(r!==void 0&&(!Number.isInteger(r)||r<1||r>o))throw new Error(`${n} must be 1\u2013${o}.`)}if(i.evening_hour!==void 0&&(!Number.isInteger(i.evening_hour)||i.evening_hour<0||i.evening_hour>23))throw new Error("evening_hour must be a whole hour, 0\u201323.");for(let n of["show_artwork","show_updated","show_manage_bins","show_source","show_strip"])if(i[n]!==void 0&&typeof i[n]!="boolean")throw new Error(`${n} must be true or false.`);if(i.title!==void 0&&typeof i.title!="string")throw new Error("title must be text.");let t=N(i.locale);if(i.locale!==void 0&&!t)throw new Error("locale must be a language code such as nl or en-GB.");if(i.overrides!==void 0){if(!Array.isArray(i.overrides)||i.overrides.length>100)throw new Error("overrides must contain at most 100 types.");for(let n of i.overrides){if(!n||typeof n.type!="string"||!n.type.trim()||n.source!==void 0&&(typeof n.source!="string"||!/^(sensor|calendar)\.[a-z0-9_]+$/.test(n.source))||n.label!==void 0&&(typeof n.label!="string"||!n.label.trim())||n.name!==void 0&&(typeof n.name!="string"||!n.name.trim())||n.hidden!==void 0&&typeof n.hidden!="boolean"||n.color!==void 0&&!Je(n.color)||n.icon!==void 0&&!Qe(n.icon))throw new Error("Invalid type override. Use an exact type ID or name, mdi icon, and #RRGGBB color.");if(n.picture!==void 0&&!se(n.picture))throw new Error("Use a local picture path such as /local/bins/paper.png.")}}if(i.tap_action){if(!["details","more-info","navigate","none"].includes(i.tap_action.action))throw new Error("Unsupported tap action.");if(i.tap_action.action==="navigate"&&(typeof i.tap_action.navigation_path!="string"||!/^\/(?!\/)/.test(i.tap_action.navigation_path)||/[\\\u0000-\u001f]/.test(i.tap_action.navigation_path)))throw new Error("Navigation requires a local path beginning with /.")}return{...i,...t?{locale:t}:{},entities:i.entities?[...i.entities]:void 0,layout:i.layout??"compact",days_to_show:i.days_to_show??30,max_groups:i.max_groups??5}}function Ae(i){if(typeof i!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(i))return!1;let e=new Date(`${i}T12:00:00Z`);return Number.isFinite(e.getTime())&&e.toISOString().slice(0,10)===i}function J(i,e){let t=new Intl.DateTimeFormat("en-CA",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(i),n=o=>t.find(r=>r.type===o).value;return`${n("year")}-${n("month")}-${n("day")}`}function Pt(i,e){let t=new Intl.DateTimeFormat("en-GB",{timeZone:e,hour:"numeric",hourCycle:"h23"}).formatToParts(i).find(n=>n.type==="hour").value;return Number(t)%24}function vn(i,e,t,n=18){let o=B(e,i);return o===0?"today":o===1&&t>=n?"tonight":"upcoming"}function Ht(i,e,t,n=18){if(i.length){if(t>=n){let o=i.findIndex(r=>B(e,r.date)===1);if(o>=0)return{group:i[o],index:o,moment:"tonight"}}return{group:i[0],index:0,moment:vn(i[0].date,e,t,n)}}}function ce(i,e){let t=new Date(`${i}T12:00:00Z`);return t.setUTCDate(t.getUTCDate()+e),t.toISOString().slice(0,10)}function B(i,e){return Math.round((Date.parse(`${e}T12:00:00Z`)-Date.parse(`${i}T12:00:00Z`))/864e5)}var q=(i,e)=>i.charAt(0).toLocaleUpperCase(e)+i.slice(1);function U(i,e,t){let n=B(e,i);return q(n<=1&&n>=0?new Intl.RelativeTimeFormat(t,{numeric:"auto"}).format(n,"day"):new Intl.DateTimeFormat(t,{weekday:"long",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`)),t)}function le(i,e,t){return new Intl.RelativeTimeFormat(t,{numeric:"auto"}).format(B(e,i),"day")}function Se(i,e){return new Intl.DateTimeFormat(e,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`))}function Ye(i,e,t){let n=B(e,i);return q(n>=0&&n<=1?Se(i,t):le(i,e,t),t)}function Xe(i,e,t){let n=B(e,i);if(n>=0&&n<=1)return q(le(i,e,t),t);let o=new Intl.DateTimeFormat(t,{weekday:"long",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`));return q(`${o} \xB7 ${le(i,e,t)}`,t)}function et(i,e,t){let n=new Intl.DateTimeFormat(t,{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(`${i}T12:00:00Z`)),o=B(e,i);return o>=0&&o<=1?`${q(le(i,e,t),t)} \xB7 ${n}`:`${q(n,t)} \xB7 ${le(i,e,t)}`}function jt(i,e,t){return new Intl.DateTimeFormat(e,{dateStyle:"medium",timeStyle:"short",timeZone:t}).format(new Date(i))}var Ee=i=>i!==null&&typeof i=="object"&&!Array.isArray(i)?i:void 0,nt=i=>typeof i=="string"&&i.trim()?i:void 0;function tt(i,e,t){let n=i.date??t,o=nt(i.type);if(!(!Ae(n)||!o))return{sourceId:e,entityId:e,date:n,label:o,typeId:nt(i.type_id),icon:Qe(i.icon)?i.icon:void 0,color:Je(i.color)?i.color:void 0,colorSource:["source","customize","default"].includes(String(i.color_source))?i.color_source:void 0}}function z(i){let e=i.attributes,t="upcoming"in e?e.upcoming:"upcoming_pickups"in e?e.upcoming_pickups:"next_pickup"in e?e.next_pickup===null?[]:[e.next_pickup]:void 0;if(!Array.isArray(t))return{events:[],supported:!1,invalid:t!==void 0};let n=[],o=t.length>2e3;for(let a of t.slice(0,2e3)){if(n.length>=2e3){o=!0;break}let s=Ee(a);if(!s||!Ae(s.date)){o=!0;continue}if(Array.isArray(s.collections)){s.collections.length>100&&(o=!0);for(let c of s.collections.slice(0,100)){let p=Ee(c),h=p&&tt(p,i.entity_id,s.date);h?n.push(h):o=!0}}else if(Array.isArray(s.types)){s.types.length>100&&(o=!0);for(let c of s.types.slice(0,100)){let p=tt({...s,type:c,color:void 0,color_source:void 0,type_id:void 0},i.entity_id);p?n.push(p):o=!0}}else{let c=tt(s,i.entity_id);c?n.push(c):o=!0}}let r=typeof e.last_update=="string"&&/^\d{4}-\d{2}-\d{2}T/.test(e.last_update)&&/(?:Z|[+-]\d{2}:\d{2})$/.test(e.last_update)&&Number.isFinite(Date.parse(e.last_update))?e.last_update:void 0;return{events:n.slice(0,2e3),supported:!0,invalid:o||n.length>2e3,fetchedAt:r}}function Lt(i,e,t){if(!Array.isArray(i)||i.length>1e4)throw new Error("Invalid calendar response.");return i.flatMap(n=>{let o=Ee(n),r=Ee(o?.start),a=nt(o?.summary);if(!r||!a)return[];let s;return Ae(r.date)?s=r.date:typeof r.dateTime=="string"&&/(?:Z|[+-]\d{2}:\d{2})$/.test(r.dateTime)&&Number.isFinite(Date.parse(r.dateTime))&&(s=J(new Date(r.dateTime),t)),s?[{sourceId:e,entityId:e,date:s,label:a}]:[]})}var Mt=new WeakMap;function it(i,e,t,n){let o=Mt.get(i.connection);o||(o=new Map,Mt.set(i.connection,o));let r=JSON.stringify([e,t,n]),a=i.states[e]?.last_updated,s=o.get(r);if(s?.pending){if(s.stamp===a)return s.promise;let l=()=>it(i,e,t,n);return s.promise.then(l,l)}if(s&&s.stamp===a&&s.expires>Date.now())return s.promise;for(let[l,f]of o)!f.pending&&f.expires<=Date.now()&&o.delete(l);if(!o.has(r)&&o.size>=100){let l=[...o].find(([,f])=>!f.pending);if(l)o.delete(l[0]);else return Promise.reject(new Error("Too many calendar requests are pending."))}let c=new URLSearchParams({start:`${t}T00:00:00+14:00`,end:`${n}T00:00:00-12:00`}),p=i.callApi("GET",`calendars/${encodeURIComponent(e)}?${c}`),h={promise:p,expires:1/0,pending:!0,stamp:a};return o.set(r,h),p.then(()=>{h.pending=!1,h.expires=Date.now()+6e4},()=>{o.get(r)===h&&o.delete(r)}),p}function k(i,e,t=[e]){let n=r=>{let a=i?.states[r]?.attributes.friendly_name;return typeof a=="string"&&a.trim()?a.trim():r},o=n(e);return t.some(r=>r!==e&&n(r)===o)?`${o} \xB7 ${e}`:o}function Ot(i){let e;try{e=new Intl.Collator(i)}catch{e=new Intl.Collator("en")}return(t,n)=>e.compare(t.label,n.label)||(t.sourceId<n.sourceId?-1:t.sourceId>n.sourceId?1:0)}function de(i="en"){let e=Ot(i);return(t,n)=>(t.date<n.date?-1:t.date>n.date?1:0)||e(t,n)}var x=i=>JSON.stringify([i.sourceId,i.typeId??i.originalLabel??i.label,i.originalLabel??i.label]);function R(i,e){let t=e.filter(a=>a.sourceId===i.sourceId&&a.label===i.label&&x(a)!==x(i));if(!t.length)return i.label;let n=i.originalLabel??i.label,r=t.some(a=>(a.originalLabel??a.label)===n)?i.typeId??n:n;return r===i.label?i.label:`${i.label} \xB7 ${r}`}var Te=(i,e)=>e.type===(i.typeId??i.originalLabel??i.label)&&(e.source===void 0||e.source===i.sourceId)&&(e.label===void 0||e.label===(i.originalLabel??i.label)),ze=i=>+(i.source!==void 0)+ +(i.label!==void 0)*2;function Nt(i){let e=new Map;for(let t of i)e.has(ze(t))||e.set(ze(t),t);return i.length?[...e.entries()].sort(([t],[n])=>t-n).reduce((t,[,n])=>({...t,...Object.fromEntries(Object.entries(n).filter(([,o])=>o!==void 0))}),{}):void 0}function pe(i,e=[]){return Nt(e.filter(t=>Te(i,t)))}function Bt(i,e=[]){return Nt(e.filter(t=>t.type===i.type&&ze(t)<ze(i)&&(t.source===void 0||t.source===i.source)&&(t.label===void 0||t.label===i.label)))}function De(i,e){return[...new Set([...b(e),...Object.values(i.states).filter(t=>t.entity_id.startsWith("calendar.")||t.entity_id.startsWith("sensor.")&&(()=>{let n=z(t);return n.supported&&!n.invalid})()).map(t=>t.entity_id)])]}function wn(i,e,t){let n=i.entities?.[e]?.device_id;return!!n&&(n===t||i.devices?.[n]?.via_device_id===t)}function Ut(i,e){let t=b(e);return t.filter(n=>n.startsWith("calendar.")).flatMap(n=>{let o=i.entities?.[n]?.device_id;if(!o)return[];let r=Object.values(i.states).filter(a=>a.entity_id.startsWith("sensor.")&&!["unavailable","unknown"].includes(a.state)&&!t.includes(a.entity_id)&&wn(i,a.entity_id,o)).map(a=>({id:a.entity_id,result:z(a)})).filter(({result:a})=>a.supported&&!a.invalid&&a.events.length>0).map(({id:a,result:s})=>({id:a,types:new Set(s.events.map(c=>c.typeId??c.label)).size})).sort((a,s)=>s.types-a.types||a.id.localeCompare(s.id))[0];return r?[{calendar:n,sensor:r.id}]:[]})}function Rt(i,e,t,n){let o=i.states[n]?z(i.states[n]).events:[],r=e.overrides??[];return{entity:void 0,entities:b(e).map(a=>a===t?n:a),overrides:r.map(a=>{if(a.source!==t||!a.label)return a;let s=[...new Map(o.filter(p=>p.label===a.label).map(p=>[x(p),p])).values()],c=s[0]?.typeId??s[0]?.label;return s.length!==1||r.some(p=>p.source===n&&p.label===a.label)?a:{...a,type:c,source:n}})}}function Wt(i,e,t=[]){let n=new Map;for(let r of b(e)){let a=i.states[r];if(!(!a||!r.startsWith("sensor.")))for(let s of z(a).events)n.has(x(s))||n.set(x(s),s)}let o=new Set(b(e));for(let r of t)r.sourceId.startsWith("calendar.")&&o.has(r.sourceId)&&!n.has(x(r))&&n.set(x(r),r);return[...n.values()].sort(Ot(V(e.locale,i)))}function Gt(i,e="en"){let t=new Map;for(let n of i){let o=t.get(x(n));(!o||n.date<o.date)&&t.set(x(n),n)}return[...t.values()].sort(de(e))}function Ft(i,e,t,n){let o=new Map;for(let r of i){if(r.date<t||r.date>=n)continue;let a=pe(r,e.overrides);if(a?.hidden)continue;let s=JSON.stringify([x(r),r.date,r.color,r.colorSource,r.icon]);o.has(s)||o.set(s,{...r,originalLabel:r.originalLabel??r.label,label:a?.name??r.label,color:a?.color??r.color,colorSource:a?.color?"customize":r.colorSource,icon:a?.icon??r.icon,...a?.picture?{picture:a.picture}:{}})}return[...o.values()].sort(de(e.locale))}function ot(i){let e=new Map;for(let t of i){let n=e.get(t.date)??[];n.push(t),e.set(t.date,n)}return[...e].map(([t,n])=>({date:t,events:n}))}function W(i){return i.colorSource==="source"||i.colorSource==="customize"?i.color:void 0}var Q=class{constructor(){this.generation=0;this.cache=new Map}reset(){this.generation++,this.cache.clear(),this.connection=void 0,this.timeZone=void 0}cancel(){this.generation++}async update(e,t,n){(this.connection!==e.connection||this.timeZone!==e.config.time_zone)&&(this.cache.clear(),this.connection=e.connection,this.timeZone=e.config.time_zone);let o=++this.generation,r=e.config.time_zone,a=J(new Date,r),s=ce(a,t.days_to_show),c={rangeStart:a,rangeEnd:s,timeZone:r,messages:[]};n({...c,status:"loading",events:[]});let p=0,h=0,l=0,f=[],m=[];if(await Promise.all(b(t).map(async y=>{let g="sourceLoadFailed";try{let w=e.states[y];if(!w||w.state==="unavailable"||y.startsWith("calendar.")&&w.state==="unknown")throw g="sourceUnavailable",new Error(g);let K,D;if(y.startsWith("calendar."))K=Lt(await it(e,y,a,s),y,r);else{let I=z(w);if(!I.supported)throw g="sourceUnsupported",new Error(g);if(I.invalid)throw g="sourceInvalid",new Error(g);K=I.events,D=I.fetchedAt}if(o!==this.generation)return;this.cache.set(y,{events:K,fetchedAt:D}),D&&m.push(D),f.push(...K),h++}catch{if(o!==this.generation)return;p++,c.messages.push({source:y,reason:g});let w=this.cache.get(y);w&&(l++,f.push(...w.events),w.fetchedAt&&m.push(w.fetchedAt))}})),o!==this.generation)return;let v=Ft(f,t,a,s);n({...c,events:v,status:p?l||h?"stale":"unavailable":v.length?"ready":"empty",fetchedAt:m.sort((y,g)=>Date.parse(y)-Date.parse(g))[0]})}};var Kt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ie=i=>(...e)=>({_$litDirective$:i,values:e}),Y=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:ki}=Dt;var $n={},Zt=(i,e=$n)=>i._$AH=e;var Vt=Ie(class extends Y{constructor(){super(...arguments),this.key=u}render(i,e){return this.key=i,e}update(i,[e,t]){return e!==this.key&&(Zt(i),this.key=e),t}});var qt="important",xn=" !"+qt,T=Ie(class extends Y{constructor(i){if(super(i),i.type!==Kt.ATTRIBUTE||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((e,t)=>{let n=i[t];return n==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(i,[e]){let{style:t}=i.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?t.removeProperty(n):t[n]=null);for(let n in e){let o=e[n];if(o!=null){this.ft.add(n);let r=typeof o=="string"&&o.endsWith(xn);n.includes("-")||r?t.setProperty(n,r?o.slice(0,-11):o,r?qt:""):t[n]=o}}return E}});var kn={title:"Waste collection",next:"Next collection",putOutTonight:"Put out tonight",collectedTomorrow:"Collected tomorrow",comingDays:"Coming days",schedule:"Collection schedule",close:"Close",loading:"Loading schedule\u2026",empty:"No collections in this date range",partialEmpty:"No dates from the available sources",unavailable:"Schedule unavailable",stale:"Some sources are unavailable. Dates may be out of date.",staleBadge:"Out of date",collections:(i,e)=>`${i} collections`,updated:"Provider updated",details:"View schedule",manageBins:"Manage bins",today:"Today",more:"more",previousPage:"Previous page",nextPage:"Next page",yourBins:"Your bins",upcoming:"Upcoming collections",clearFilter:"Show all bins",filterHint:"Select a bin to filter the schedule",ready:"Schedule available",sources:"Sources",binPage:"Bin pages",sourceUnavailable:"Source unavailable. Check the entity in Home Assistant.",sourceUnsupported:"Select a sensor with Generic details or a calendar.",sourceInvalid:"Invalid collection records. Check the source integration.",sourceLoadFailed:"Could not load this source. Check the entity and connection in Home Assistant."},_n={title:"M\xFCllabfuhr",next:"N\xE4chste Abholung",putOutTonight:"Heute Abend rausstellen",collectedTomorrow:"Wird morgen abgeholt",comingDays:"N\xE4chste Tage",schedule:"Abfuhrkalender",close:"Schlie\xDFen",loading:"Abfuhrkalender wird geladen\u2026",empty:"Keine Abholungen in diesem Zeitraum",partialEmpty:"Keine Abholtermine aus den verf\xFCgbaren Quellen",unavailable:"Abfuhrkalender nicht verf\xFCgbar",stale:"Einige Quellen sind nicht verf\xFCgbar. Die Termine sind m\xF6glicherweise veraltet.",staleBadge:"Veraltet",collections:i=>`${i} Abholungen`,updated:"Quelle aktualisiert",details:"Abfuhrkalender anzeigen",manageBins:"Tonnen verwalten",today:"Heute",more:"weitere",previousPage:"Vorherige Seite",nextPage:"N\xE4chste Seite",yourBins:"Deine Tonnen",upcoming:"Anstehende Abholungen",clearFilter:"Alle Tonnen anzeigen",filterHint:"W\xE4hle eine Tonne aus, um die Abholtermine zu filtern",ready:"Abfuhrkalender verf\xFCgbar",sources:"Quellen",binPage:"Seiten der Tonnen\xFCbersicht",sourceUnavailable:"Quelle nicht verf\xFCgbar. Pr\xFCfe die Entit\xE4t in Home Assistant.",sourceUnsupported:"W\xE4hle einen Sensor mit Generic-Details oder einen Kalender aus.",sourceInvalid:"Ung\xFCltige Abholdaten. Pr\xFCfe die Integration der Quelle.",sourceLoadFailed:"Die Quelle konnte nicht geladen werden. Pr\xFCfe die Entit\xE4t und die Verbindung in Home Assistant."},Cn={title:"Odbi\xF3r odpad\xF3w",next:"Najbli\u017Cszy odbi\xF3r",putOutTonight:"Wystaw dzi\u015B wieczorem",collectedTomorrow:"Odbi\xF3r jutro",comingDays:"Najbli\u017Csze dni",schedule:"Harmonogram odbioru",close:"Zamknij",loading:"\u0141adowanie harmonogramu\u2026",empty:"Brak odbior\xF3w w tym zakresie dat",partialEmpty:"Brak termin\xF3w z dost\u0119pnych \u017Ar\xF3de\u0142",unavailable:"Harmonogram niedost\u0119pny",stale:"Niekt\xF3re \u017Ar\xF3d\u0142a s\u0105 niedost\u0119pne. Terminy mog\u0105 by\u0107 nieaktualne.",staleBadge:"Nieaktualne",collections:(i,e)=>`${i} ${e==="few"?"frakcje":"frakcji"}`,updated:"Aktualizacja \u017Ar\xF3d\u0142a",details:"Zobacz harmonogram",manageBins:"Zarz\u0105dzaj pojemnikami",today:"Dzisiaj",more:"wi\u0119cej",previousPage:"Poprzednia strona",nextPage:"Nast\u0119pna strona",yourBins:"Twoje pojemniki",upcoming:"Nadchodz\u0105ce odbiory",clearFilter:"Poka\u017C wszystkie pojemniki",filterHint:"Wybierz pojemnik, aby filtrowa\u0107 harmonogram",ready:"Harmonogram dost\u0119pny",sources:"\u0179r\xF3d\u0142a",binPage:"Strony pojemnik\xF3w",sourceUnavailable:"\u0179r\xF3d\u0142o niedost\u0119pne. Sprawd\u017A encj\u0119 w Home Assistant.",sourceUnsupported:"Wybierz sensor z danymi Generic lub kalendarz.",sourceInvalid:"Nieprawid\u0142owe dane odbior\xF3w. Sprawd\u017A integracj\u0119 \u017Ar\xF3d\u0142ow\u0105.",sourceLoadFailed:"Nie uda\u0142o si\u0119 wczyta\u0107 \u017Ar\xF3d\u0142a. Sprawd\u017A encj\u0119 i po\u0142\u0105czenie w Home Assistant."},An={title:"Afvalinzameling",next:"Volgende inzameling",putOutTonight:"Zet vanavond buiten",collectedTomorrow:"Morgen opgehaald",comingDays:"Komende dagen",schedule:"Inzamelschema",close:"Sluiten",loading:"Inzamelschema laden\u2026",empty:"Geen inzamelingen in deze periode",partialEmpty:"Geen inzameldata uit de beschikbare bronnen",unavailable:"Inzamelschema niet beschikbaar",stale:"Sommige bronnen zijn niet beschikbaar. De datums kunnen verouderd zijn.",staleBadge:"Verouderd",collections:i=>`${i} inzamelingen`,updated:"Bron bijgewerkt",details:"Bekijk het inzamelschema",manageBins:"Containers beheren",today:"Vandaag",more:"meer",previousPage:"Vorige pagina",nextPage:"Volgende pagina",yourBins:"Je containers",upcoming:"Komende inzamelingen",clearFilter:"Toon alle containers",filterHint:"Selecteer een container om het schema te filteren",ready:"Inzamelschema beschikbaar",sources:"Bronnen",binPage:"Containerpagina\u2019s",sourceUnavailable:"Bron niet beschikbaar. Controleer de entiteit in Home Assistant.",sourceUnsupported:"Selecteer een sensor met Generic-gegevens of een kalender.",sourceInvalid:"Ongeldige inzamelgegevens. Controleer de bronintegratie.",sourceLoadFailed:"Kan deze bron niet laden. Controleer de entiteit en de verbinding in Home Assistant."},Sn=new Map([["de",_n],["nl",An],["pl",Cn]]),_=i=>_e(i,Sn,kn);function Jt(i,e){return _(e).collections(new Intl.NumberFormat(e).format(i),new Intl.PluralRules(e).select(i))}var rt=(i,e)=>`${i.source}: ${_(e)[i.reason]}`;function En(i){let e=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(i.trim())?.[1];if(e){let n=e.length===3?[...e].map(o=>o+o).join(""):e;return[0,2,4].map(o=>parseInt(n.slice(o,o+2),16))}let t=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(i.trim());return t?[Number(t[1]),Number(t[2]),Number(t[3])]:void 0}var Qt=([i,e,t])=>{let[n,o,r]=[i,e,t].map(a=>{let s=a/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4});return .2126*n+.7152*o+.0722*r},zn="#1f1f1f",Tn=Qt([31,31,31]);function Dn(i){let e=En(i);if(!e)return"#fff";let t=Qt(e),n=1.05/(t+.05);return(t+.05)/(Tn+.05)>n?zn:"#fff"}var Pe=i=>{let e=W(i);return d`<span class=${`swatch${e?"":" neutral"}`} aria-hidden="true"
    style=${T(e?{"--waste-type-color":e,"--waste-icon-color":Dn(e)}:{})}><ha-icon
    .icon=${i.icon??"mdi:trash-can-outline"}></ha-icon></span>`},at=(i,e,t=6)=>d`<div class="chips">
    ${i.slice(0,t).map(n=>d`<span class="chip">${Pe(n)}<span>${n.label}</span></span>`)}
    ${i.length>t?d`<span class="chip overflow">+${new Intl.NumberFormat(e).format(i.length-t)} ${_(e).more}</span>`:u}
  </div>`,st=i=>d`<div class="bins" aria-hidden="true">
    ${i.slice(0,3).map(e=>d`<div
          class="bin"
          style=${T({"--waste-type-color":W(e)})}
        >
          ${se(e.picture)?Vt(e.picture,d`<img class="bin-picture" src=${e.picture}
            alt="" decoding="async"
            @load=${t=>t.currentTarget.setAttribute("data-loaded","")}
            @error=${t=>t.currentTarget.removeAttribute("data-loaded")}
          >`):u}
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
  </div>`,He=i=>{let{group:e,today:t,locale:n,moment:o}=i,r=_(n),a=o==="tonight";return d`<div class=${`primary${i.className?` ${i.className}`:""}${a?" tonight":""}`}>
    <div class="copy">
      <div class="eyebrow">${a?d`<ha-icon aria-hidden="true" icon="mdi:weather-night"></ha-icon>`:u}${r.next}</div>
      <span class="date">${a?r.putOutTonight:U(e.date,t,n)}</span>${at(e.events,n)}
      <p class="full-date">${a?`${r.collectedTomorrow} \xB7 ${Se(e.date,n)}`:Ye(e.date,t,n)}</p>
    </div>
    ${i.artwork?st(e.events):u}
  </div>`},ue=(i,e,t,n=14)=>{let o=new Map;for(let h of i)o.set(h.date,[...o.get(h.date)??[],h]);let r=new Intl.DateTimeFormat(t,{weekday:"narrow",timeZone:"UTC"}),a=new Intl.DateTimeFormat(t,{day:"numeric",timeZone:"UTC"}),s=3,c=new Intl.DateTimeFormat(t,{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),p=Array.from({length:n},(h,l)=>ce(e,l)).filter(h=>o.has(h));return d`${p.length?d`<div class="sr-only"><p>${_(t).comingDays}</p><ul>${p.map(h=>d`<li>${c.format(new Date(`${h}T12:00:00Z`))}: ${o.get(h).map(l=>l.label).join(", ")}</li>`)}</ul></div>`:u}
  <div class="strip" aria-hidden="true">
    ${Array.from({length:n},(h,l)=>{let f=ce(e,l),m=o.get(f)??[],v=new Date(`${f}T12:00:00Z`),y=m.length-s;return d`<div class=${`strip-day${l===0?" today":""}${m.length?" has-pickup":""}`}>
        <span class="strip-weekday">${r.format(v)}</span>
        <span class="strip-date">${a.format(v)}</span>
        <span class="strip-dots">${m.slice(0,y>0?s-1:s).map(g=>{let w=W(g);return d`<span class=${`strip-dot${w?"":" neutral"}`} style=${T(w?{"--waste-type-color":w}:{})}></span>`})}${y>0?d`<span class="strip-more">+${new Intl.NumberFormat(t).format(y+1)}</span>`:u}</span>
      </div>`})}
  </div>`},Yt=i=>{let{group:e,later:t,today:n,locale:o}=i,r=_(o),a=i.moment==="tonight",s=e.events.length>6?5:6;return d`<div class=${`wall-now${a?" tonight":""}`}>
      <div class="eyebrow">${a?d`<ha-icon aria-hidden="true" icon="mdi:weather-night"></ha-icon>`:u}${r.next}</div>
      <span class="wall-date">${a?r.putOutTonight:U(e.date,n,o)}</span>
      <p class="full-date">${a?`${r.collectedTomorrow} \xB7 ${Se(e.date,o)}`:Ye(e.date,n,o)}</p>
    </div>
    <ul class="wall-bins">
      ${e.events.slice(0,s).map(c=>{let p=W(c);return d`<li class=${`wall-bin${p?"":" neutral"}`} style=${T(p?{"--waste-type-color":p}:{})}>${Pe(c)}<span>${c.label}</span></li>`})}
      ${e.events.length>s?d`<li class="wall-bin neutral overflow">+${new Intl.NumberFormat(o).format(e.events.length-s)} ${r.more}</li>`:u}
    </ul>
    ${t.length?d`<ol class="wall-later">${t.map(c=>d`<li>
      <span class="sr-only">${et(c.date,n,o)}</span>
      <span class="wall-later-date" aria-hidden="true">${Xe(c.date,n,o)}</span>
      ${at(c.events,o,3)}
    </li>`)}</ol>`:u}`},X=(i,e,t,n=6)=>d`${i.map(o=>{let r=new Date(`${o.date}T12:00:00Z`);return d`<div class="group">
      <div class="day" aria-hidden="true">
        ${new Intl.DateTimeFormat(t,{month:"short",timeZone:"UTC"}).format(r)}<strong
          >${new Intl.DateTimeFormat(t,{day:"numeric",timeZone:"UTC"}).format(r)}</strong
        >
      </div>
      <div class="group-body">
        <div class="group-date"><span class="sr-only">${et(o.date,e,t)}</span><span
          aria-hidden="true">${Xe(o.date,e,t)}</span></div>
        ${at(o.events,t,n)}
      </div>
    </div>`})}`;var Xt=te`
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
`;async function lt(i){return customElements.get("ha-form")||await(await(await window.loadCardHelpers()).createCardElement({type:"button"})).constructor.getConfigElement(),document.createElement(i)}function en(i){let{events:e,groups:t,today:n,locale:o}=i,r=_(o),a=i.lead?.group,s=Gt(e,o),c=12,p=Math.max(1,Math.ceil(s.length/c)),h=Math.min(i.page,p-1),l=s.find(m=>x(m)===i.selected),f=l?t.map(m=>({...m,events:m.events.filter(v=>x(v)===i.selected)})).filter(m=>m.events.length):t.slice((i.lead?.index??0)+1);return d`
    ${a?He({group:a,today:n,locale:o,moment:i.lead.moment,artwork:i.artwork,className:"overview-next"}):u}
    ${i.strip?ue(e,n,o,i.strip):u}
    <div class="section-heading"><h3>${r.yourBins}</h3><small>${new Intl.NumberFormat(o).format(s.length)}</small></div>
    <p class="filter-hint">${r.filterHint}</p>
    <div class="bin-grid">${s.slice(h*c,(h+1)*c).map(m=>d`
      <button class="bin-tile" aria-pressed=${!!(l&&x(m)===i.selected)}
        @click=${()=>i.select(x(m)===i.selected?void 0:x(m))}>
        ${i.artwork?st([m]):Pe(m)}
        <span class="tile-copy"><strong>${R(m,s)}</strong>${i.showSource?d`<small class="source-name">${k(i.hass,m.sourceId,i.sources)}</small>`:u}
          <span class="tile-date">${U(m.date,n,o)}</span></span>
        <span class="tile-color" aria-hidden="true" style=${T({backgroundColor:W(m)})}></span>
      </button>`)}</div>
    ${p>1?d`<nav class="pages" aria-label=${r.binPage}><button ?disabled=${h===0} @click=${()=>i.changePage(h-1)}>${r.previousPage}</button>
      <span aria-live="polite">${new Intl.NumberFormat(o).format(h+1)} / ${new Intl.NumberFormat(o).format(p)}</span><button ?disabled=${h+1===p} @click=${()=>i.changePage(h+1)}>${r.nextPage}</button></nav>`:u}
    ${f.length||l?d`
      <div class="section-heading"><h3>${r.upcoming}</h3>${l?d`<button class="filter-reset" @click=${()=>i.select(void 0)}>${r.clearFilter}</button>`:u}</div>
      ${l?d`<p class="filter-hint" role="status">${R(l,s)}${i.showSource?d` · ${k(i.hass,l.sourceId,i.sources)}`:u}</p>`:u}
      <div class="overview-schedule">${X(f.slice(0,i.maxGroups),n,o)}</div>`:u}`}var G=class extends C{constructor(){super(...arguments);this.badge=!1;this.detailsOpen=!1;this.detailsPage=0;this.binPage=0;this.controller=new Q;this.visible=()=>{document.visibilityState==="visible"&&this.refresh()}}set hass(t){let n=this.ha;this.ha=t,(!n||n.connection!==t.connection||n.config.time_zone!==t.config.time_zone)&&(this.snapshot=void 0,this.selectedBin=void 0,this.binPage=0),(!n||n.connection!==t.connection||n.config.time_zone!==t.config.time_zone||b(this.config??{type:""}).some(o=>n.states[o]!==t.states[o]))&&this.refresh(),(!n||n.locale?.language!==t.locale?.language||n.language!==t.language)&&this.requestUpdate()}get hass(){return this.ha}setConfig(t){let n=Ce(t),o=this.config,r=!o||JSON.stringify(b(o).sort())!==JSON.stringify(b(n).sort());r&&this.controller.reset(),(r||o?.days_to_show!==n.days_to_show||JSON.stringify(o?.overrides)!==JSON.stringify(n.overrides))&&(this.snapshot=void 0,this.selectedBin=void 0,this.binPage=0,this.detailsPage=0),this.config=n,this.refresh(),this.requestUpdate()}static getConfigElement(){return lt("waste-pickup-planner-card-editor")}static getStubConfig(t){let n=De(t,{type:""});return{type:"custom:waste-pickup-planner-card",entity:n.find(o=>o.startsWith("sensor."))??n[0]??"sensor.waste_schedule",layout:"compact"}}getCardSize(){return this.config?.layout==="overview"?8:this.config?.layout==="wall"?7:this.config?.layout==="schedule"?Math.min(this.config.max_groups+1,8):this.config?.layout==="hero"?5:3}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.visible),this.timer=setInterval(()=>this.refresh(),6e4),this.refresh()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),document.removeEventListener("visibilitychange",this.visible),this.controller.cancel(),this.detailsOpen=!1}refresh(){if(!this.isConnected||!this.ha||!this.config)return;let t=new Date;this.day=J(t,this.ha.config.time_zone);let n=Pt(t,this.ha.config.time_zone);n!==this.hour&&(this.hour=n,this.requestUpdate()),this.snapshot?.rangeStart!==this.day&&(this.snapshot=void 0),this.controller.update(this.ha,this.config,o=>{(o.status!=="loading"||!this.snapshot)&&(this.snapshot=o)})}async activate(){let t=this.config;if(!t)return;let n=t.tap_action?.action??"details";n!=="none"&&(n==="more-info"?this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:b(t)[0]},bubbles:!0,composed:!0})):n==="navigate"?(history.pushState(null,"",t.tap_action.navigation_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))):(this.detailsPage=0,this.detailsOpen=!0,await this.updateComplete,this.isConnected&&this.detailsOpen&&this.renderRoot.querySelector("dialog")?.showModal()))}manageBins(){history.pushState(null,"","/config/integrations/integration/waste_collection_schedule"),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}sourceDetails(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async changeDetailsPage(t){this.detailsPage=t,await this.updateComplete;let n=this.renderRoot.querySelector("dialog");n?.querySelector(".close")?.focus({preventScroll:!0}),n?.scrollTo(0,0)}keepDetailsFocus(t){if(t.key!=="Tab")return;let n=t.currentTarget,o=Array.from(n.querySelectorAll("button:not([disabled])")),r=o[0],a=o[o.length-1];if(!r||!a)return;let s=n.getRootNode().activeElement;(t.shiftKey&&s===r||!t.shiftKey&&s===a)&&(t.preventDefault(),(t.shiftKey?a:r).focus())}render(){if(!this.config)return u;let t=V(this.config.locale,this.ha),n=_(t),o=this.snapshot,r=[...o?.events??[]].sort(de(t)),a=ot(r),s=o?.rangeStart??this.day??"2000-01-01",c=Ht(a,s,this.hour??0,this.config.evening_hour??18),p=c?.group,h=c?a.slice(c.index+1):[],l=this.config.layout==="overview"&&o?.events.some($=>x($)===this.selectedBin)?this.selectedBin:void 0,f=l?r.filter($=>x($)===l):r,m=b(this.config),v=this.config.show_source??m.length>1,y=this.config.title??n.title,g=o?.status??"loading",w=g==="empty"?n.empty:g==="stale"?n.partialEmpty:g==="unavailable"?n.unavailable:n.loading,K=p?p.events.length>2?Jt(p.events.length,t):p.events.map($=>$.label).join(" \xB7 "):w,D=c?.moment??"upcoming",I=p?D==="tonight"?n.putOutTonight:U(p.date,s,t):w,Me=this.config.show_strip??["hero","overview"].includes(this.config.layout??"compact"),Oe=Math.min(14,this.config.days_to_show??30),ct=g==="stale"?d`<p class="notice" role="status">${n.stale}</p>`:u,he=100,ge=Math.max(1,Math.ceil(f.length/he)),P=Math.min(this.detailsPage,ge-1),dt=this.detailsOpen?d`<dialog aria-label=${n.schedule} @keydown=${this.keepDetailsFocus} @close=${()=>{this.detailsOpen=!1}}>
      <div class="heading">
        <h2>${y}</h2>
        <button
          class="close"
          aria-label=${n.close}
          @click=${()=>this.renderRoot.querySelector("dialog")?.close()}
        >
          ✕
        </button>
      </div>
      ${f.length?X(ot(f.slice(P*he,(P+1)*he)),s,t,he):d`<p class="state">${w}</p>`}${ct}${o?.messages.map($=>d`<p class="state">${rt($,t)}</p>`)}
      ${ge>1?d`<nav class="pages" aria-label=${n.schedule}>
        <button ?disabled=${P===0} @click=${()=>this.changeDetailsPage(P-1)}>${n.previousPage}</button>
        <span aria-live="polite">${new Intl.NumberFormat(t).format(P+1)} / ${new Intl.NumberFormat(t).format(ge)}</span>
        <button ?disabled=${P+1===ge} @click=${()=>this.changeDetailsPage(P+1)}>${n.nextPage}</button>
      </nav>`:u}
    </dialog>`:u;if(this.badge){let $=p?p.events.slice(0,6).map(sn=>sn.label).join(" \xB7 ")+(p.events.length>6?` \xB7 +${new Intl.NumberFormat(t).format(p.events.length-6)} ${n.more}`:""):w,ut=`${y}: ${I}. ${$}${g==="stale"?`. ${n.stale}`:""}`,ht=d`<ha-icon aria-hidden="true"
        .icon=${g==="stale"||g==="unavailable"?"mdi:alert-circle-outline":"mdi:trash-can-outline"}></ha-icon>
        <span class="badge-copy"><strong>${p?I:y}</strong>
        <small>${g==="stale"?`${n.staleBadge} \xB7 `:""}${K}</small></span>`;return this.config.tap_action?.action==="none"?d`<div class="badge" role="img" aria-label=${ut} title=${$}>${ht}</div>`:d`<button class="badge" aria-label=${ut} title=${$} @click=${this.activate}>${ht}</button>${dt}`}let Ne=this.config.tap_action?.action!=="none"&&this.config.layout!=="overview",pt=this.config.tap_action?.action==="more-info"||this.config.tap_action?.action==="navigate"?y:n.details;return d`<ha-card data-appearance=${this.config.appearance??"native"} data-density=${this.config.density??"comfortable"}
        ><section class=${`surface ${this.config.layout}${Ne?" tappable":""}`}>
          ${Ne?d`<button class="surface-action" @click=${this.activate}>
            <span class="sr-only">${pt}</span></button>`:u}
          ${this.config.title!==void 0?d`<div class="heading">
            <h2>${y}</h2>
            <ha-icon aria-hidden="true" icon="mdi:calendar-outline"></ha-icon>
          </div>`:u}
          ${p?this.config.layout==="overview"?en({events:r,groups:a,today:s,locale:t,lead:c,artwork:this.config.show_artwork??!0,strip:Me?Oe:0,showSource:v,sources:m,hass:this.ha,maxGroups:this.config.max_groups,selected:l,page:this.binPage,select:$=>{this.selectedBin=$,this.detailsPage=0},changePage:$=>{this.binPage=$}}):this.config.layout==="wall"?Yt({group:p,later:h.slice(0,this.config.max_groups-1),today:s,locale:t,moment:D}):this.config.layout==="schedule"?d`${Me?ue(r,s,t,Oe):u}${X(a.slice(0,this.config.max_groups),s,t)}`:d`${He({group:p,today:s,locale:t,moment:D,artwork:this.config.layout==="hero"&&!!this.config.show_artwork})}
                    ${Me?ue(r,s,t,Oe):u}
                    ${this.config.layout==="hero"&&h.length?d`<div class="upcoming">${X(h.slice(0,this.config.max_groups-1),s,t)}</div>`:u}`:d`<p class="state" role="status">${w}</p>`}
          ${ct}${g==="unavailable"?o?.messages.map($=>d`<p class="state">${rt($,t)}</p>`):u}
          ${this.config.show_updated&&o?.fetchedAt?d`<p class="updated">${n.updated}: ${jt(o.fetchedAt,t,o.timeZone)}</p>`:u}
          ${this.config.layout==="overview"?d`${g==="ready"?u:d`<div class=${`source-status ${g}`} role="status">
            <ha-icon aria-hidden="true" .icon=${g==="stale"||g==="unavailable"?"mdi:alert-circle-outline":"mdi:calendar-outline"}></ha-icon>
            <span>${g==="stale"?n.staleBadge:w}</span>
          </div>`}<div class="source-links" aria-label=${n.sources}>${m.map($=>d`<button @click=${()=>this.sourceDetails($)}>${k(this.ha,$,m)} <span aria-hidden="true">↗</span></button>`)}</div>`:u}
        </section>
        ${this.config.tap_action?.action==="none"||Ne?u:d`<button class="action" @click=${this.activate}><span>${pt}</span><ha-icon aria-hidden="true" icon="mdi:chevron-right"></ha-icon></button>`}
        ${this.config.show_manage_bins?d`<button class="action" @click=${this.manageBins}><span>${n.manageBins}</span><ha-icon aria-hidden="true" icon="mdi:cog-outline"></ha-icon></button>`:u}</ha-card
      >${dt}`}};G.styles=Xt,G.properties={snapshot:{state:!0},detailsOpen:{state:!0},detailsPage:{state:!0},selectedBin:{state:!0},binPage:{state:!0}};var je=class extends G{constructor(){super(...arguments);this.badge=!0}static getConfigElement(){return lt("waste-pickup-planner-badge-editor")}static getStubConfig(t){return{...super.getStubConfig(t),type:"custom:waste-pickup-planner-badge"}}};var In={source:"Source and layout",appearanceSection:"Appearance",binsSection:"Bins",entities:"Waste sensors or calendars",title:"Title",layout:"Layout",appearance:"Appearance",density:"Density",days_to_show:"Days to show",max_groups:"Visible date groups",show_artwork:"Show bin artwork",show_updated:"Show provider update time",show_manage_bins:"Show Manage bins shortcut",show_source:"Show source names",locale:"Language override (optional)",invalidLocale:"Enter a language code such as nl or en-GB, or leave the field blank.",show_strip:"Show the 14-day strip",evening_hour:"Put-out reminder from (hour)",compact:"Compact",hero:"Hero",schedule:"Schedule",overview:"Overview",wall:"Wall tablet",native:"Native Home Assistant",modern:"Modern",minimal:"Minimal",comfortable:"Comfortable",sourceHelp:"Select one authoritative source per address. For Waste Collection Schedule, choose the combined sensor with Generic details (All attributes in visual bin controls). Calendars also work.",unsupported:"No structured schedule is exposed. Open the sensor settings and choose Generic / All attributes.",binsHelp:"Integration colors apply until you choose an override. Shared bin definitions stay in Waste Collection Schedule.",rangeHelp:"Calendar bin choices come from events in the selected date range. Bins without records can be added in Advanced.",calendarColors:"Calendars only give a name and date for each pickup, so their bins stay neutral. The Waste Collection Schedule sensor for the same address adds bin types and the colors your source provides.",useSensor:"Use the sensor instead",noBins:"No bins found in the supplied schedule.",calendarLoading:"Loading calendar bins\u2026",calendarFailed:"Some calendar bins could not be loaded. Check the source entity or try again.",customize:"Edit bin",displayName:"Display name",localColor:"Local bin color",binPicture:"Bin picture (optional)",pictureHelp:"Use a /local/ image path in Hero or Overview with bin artwork enabled.",invalidPicture:"Enter a local image path such as /local/bins/paper.png.",inheritedColor:"Inherited card color",integrationColor:"Integration color",localColorStatus:"Local color",varyingColors:"Integration colors vary by bin.",neutralColor:"No integration color is available; artwork stays neutral.",resetInherited:"Use inherited card color",resetIntegration:"Use integration color",hide:"Hide this collection",hidden:"Hidden",local:"Customized",integration:"Integration",done:"Done",remove:"Reset this override",matching:"Advanced matching and icon",type:"Category ID or exact collection name",binSource:"Source entity (optional)",label:"Exact bin name (optional)",icon:"Icon (mdi:\u2026)",color:"Local color (#RRGGBB)",advanced:"Advanced settings",advancedOverride:"Add a category or missing bin override",overrideHelp:"Use the exact type ID, or the complete collection name for older sensors and calendars.",addOverride:"Add collection override",tap:"Tap action",details:"View schedule","more-info":"Entity details",overrideLimit:"This card supports up to 100 overrides. Reset an unused override before adding another.",navigate:"Open dashboard",none:"No action",navigationPath:"Dashboard path",retry:"Retry"},Pn={source:"Quelle und Layout",appearanceSection:"Darstellung",binsSection:"Tonnen",entities:"Abfallsensoren oder Kalender",title:"Titel",layout:"Layout",appearance:"Darstellung",density:"Abst\xE4nde",days_to_show:"Anzahl der Tage",max_groups:"Sichtbare Abholtermine",show_artwork:"Tonnenbilder anzeigen",show_updated:"Letzte Aktualisierung der Quelle anzeigen",show_manage_bins:"Verkn\xFCpfung zur Tonnenverwaltung anzeigen",show_source:"Quellennamen anzeigen",locale:"Sprache \xFCberschreiben (optional)",invalidLocale:"Gib einen Sprachcode wie de oder de-AT ein oder lass das Feld leer.",show_strip:"14-Tage-\xDCbersicht anzeigen",evening_hour:"Uhrzeit f\xFCr die Erinnerung zum Rausstellen",compact:"Kompakt",hero:"Hervorgehoben",schedule:"Abfuhrkalender",overview:"\xDCbersicht",wall:"Wandtablet",native:"Home Assistant (Standard)",modern:"Modern",minimal:"Minimalistisch",comfortable:"Ger\xE4umig",sourceHelp:"W\xE4hle pro Adresse eine Hauptquelle. Verwende in Waste Collection Schedule den kombinierten Sensor mit Generic-Details (Alle Attribute in den visuellen Tonneneinstellungen). Du kannst auch einen Kalender verwenden.",unsupported:"Der Sensor liefert keine strukturierten Abholdaten. \xD6ffne die Sensoreinstellungen und w\xE4hle Generic / Alle Attribute.",binsHelp:"Die Farben der Integration gelten, bis du eigene Farben festlegst. Gemeinsame Tonneneinstellungen verwaltest du in Waste Collection Schedule.",rangeHelp:"Die verf\xFCgbaren Tonnen richten sich nach den Kalendereintr\xE4gen im gew\xE4hlten Zeitraum. Tonnen ohne Termine kannst du in den erweiterten Einstellungen hinzuf\xFCgen.",calendarColors:"Kalender liefern pro Abholung nur einen Namen und ein Datum. Deshalb bleiben ihre Tonnen farblich neutral. Der Sensor von Waste Collection Schedule f\xFCr dieselbe Adresse liefert auch die Abfallarten und die Farben deiner Quelle.",useSensor:"Stattdessen den Sensor verwenden",noBins:"Im Abfuhrkalender wurden keine Tonnen gefunden.",calendarLoading:"Tonnen aus dem Kalender werden geladen\u2026",calendarFailed:"Einige Tonnen konnten nicht aus dem Kalender geladen werden. Pr\xFCfe die Entit\xE4t der Quelle oder versuche es erneut.",customize:"Tonne bearbeiten",displayName:"Anzeigename",localColor:"Eigene Tonnenfarbe",binPicture:"Tonnenbild (optional)",pictureHelp:"Verwende einen Bildpfad unter /local/ im hervorgehobenen Layout oder in der \xDCbersicht. Aktiviere dazu die Tonnenbilder.",invalidPicture:"Gib einen lokalen Bildpfad wie /local/bins/papier.png ein.",inheritedColor:"\xDCbernommene Kartenfarbe",integrationColor:"Farbe der Integration",localColorStatus:"Eigene Farbe",varyingColors:"Die Farben der Integration unterscheiden sich je nach Tonne.",neutralColor:"Die Integration liefert keine Farbe. Das Tonnenbild bleibt neutral.",resetInherited:"\xDCbernommene Kartenfarbe verwenden",resetIntegration:"Farbe der Integration verwenden",hide:"Diese Abholung ausblenden",hidden:"Ausgeblendet",local:"Angepasst",integration:"Integration",done:"Fertig",remove:"Diese Anpassung zur\xFCcksetzen",matching:"Erweiterte Zuordnung und Symbol",type:"Kategorie-ID oder genauer Name der Abholung",binSource:"Entit\xE4t der Quelle (optional)",label:"Genauer Name der Tonne (optional)",icon:"Symbol (mdi:\u2026)",color:"Eigene Farbe (#RRGGBB)",advanced:"Erweiterte Einstellungen",advancedOverride:"Anpassung f\xFCr eine Kategorie oder fehlende Tonne hinzuf\xFCgen",overrideHelp:"Verwende die genaue Typ-ID oder bei \xE4lteren Sensoren und Kalendern den vollst\xE4ndigen Namen der Abholung.",addOverride:"Anpassung f\xFCr eine Abholung hinzuf\xFCgen",tap:"Aktion beim Antippen",details:"Abfuhrkalender anzeigen","more-info":"Entit\xE4tsdetails",overrideLimit:"Diese Karte unterst\xFCtzt bis zu 100 Anpassungen. Setze eine ungenutzte Anpassung zur\xFCck, bevor du eine weitere hinzuf\xFCgst.",navigate:"Dashboard \xF6ffnen",none:"Keine Aktion",navigationPath:"Dashboard-Pfad",retry:"Erneut versuchen"},Hn={source:"\u0179r\xF3d\u0142o i uk\u0142ad",appearanceSection:"Wygl\u0105d",binsSection:"Pojemniki",entities:"Sensory odpad\xF3w lub kalendarze",title:"Tytu\u0142",layout:"Uk\u0142ad",appearance:"Wygl\u0105d",density:"Odst\u0119py",days_to_show:"Liczba dni",max_groups:"Widoczne grupy termin\xF3w",show_artwork:"Poka\u017C ilustracje pojemnik\xF3w",show_updated:"Poka\u017C czas aktualizacji \u017Ar\xF3d\u0142a",show_manage_bins:"Poka\u017C skr\xF3t Zarz\u0105dzaj pojemnikami",show_source:"Poka\u017C nazwy \u017Ar\xF3de\u0142",locale:"J\u0119zyk (opcjonalnie)",invalidLocale:"Wpisz kod j\u0119zyka, np. pl lub pl-PL, albo pozostaw pole puste.",show_strip:"Poka\u017C pasek 14 dni",evening_hour:"Przypomnienie o wystawieniu od (godzina)",compact:"Kompaktowy",hero:"Wyr\xF3\u017Cniony",schedule:"Harmonogram",overview:"Przegl\u0105d",wall:"Tablet \u015Bcienny",native:"Natywny Home Assistant",modern:"Nowoczesny",minimal:"Minimalistyczny",comfortable:"Wygodne",sourceHelp:"Wybierz jedno g\u0142\xF3wne \u017Ar\xF3d\u0142o dla ka\u017Cdego adresu. W Waste Collection Schedule wybierz sensor zbiorczy ze szczeg\xF3\u0142ami Generic (Wszystkie atrybuty w ustawieniach wizualnych). Mo\u017Cesz te\u017C u\u017Cy\u0107 kalendarza.",unsupported:"Sensor nie udost\u0119pnia danych harmonogramu. Otw\xF3rz jego ustawienia i wybierz Generic / Wszystkie atrybuty.",binsHelp:"Kolory integracji obowi\u0105zuj\u0105 do wybrania w\u0142asnych. Wsp\xF3lne definicje pojemnik\xF3w pozostaj\u0105 w Waste Collection Schedule.",rangeHelp:"Pojemniki kalendarza pochodz\u0105 z wydarze\u0144 w wybranym zakresie dat. Pojemniki bez termin\xF3w mo\u017Cna doda\u0107 w ustawieniach zaawansowanych.",calendarColors:"Kalendarze podaj\u0105 tylko nazw\u0119 i dat\u0119 odbioru, wi\u0119c ich pojemniki pozostaj\u0105 neutralne. Sensor Waste Collection Schedule dla tego samego adresu dodaje rodzaje pojemnik\xF3w i kolory podane przez \u017Ar\xF3d\u0142o.",useSensor:"U\u017Cyj sensora",noBins:"Brak pojemnik\xF3w w udost\u0119pnionym harmonogramie.",calendarLoading:"\u0141adowanie pojemnik\xF3w kalendarza\u2026",calendarFailed:"Nie uda\u0142o si\u0119 wczyta\u0107 niekt\xF3rych pojemnik\xF3w kalendarza. Sprawd\u017A encj\u0119 \u017Ar\xF3d\u0142ow\u0105 lub spr\xF3buj ponownie.",customize:"Edytuj pojemnik",displayName:"Wy\u015Bwietlana nazwa",localColor:"W\u0142asny kolor pojemnika",binPicture:"Zdj\u0119cie pojemnika (opcjonalne)",pictureHelp:"U\u017Cyj \u015Bcie\u017Cki /local/ w widoku wyr\xF3\u017Cnionym lub przegl\u0105dzie z w\u0142\u0105czonymi ilustracjami.",invalidPicture:"Wpisz lokaln\u0105 \u015Bcie\u017Ck\u0119 obrazu, np. /local/bins/papier.png.",inheritedColor:"Odziedziczony kolor karty",integrationColor:"Kolor integracji",localColorStatus:"W\u0142asny kolor",varyingColors:"Kolory integracji r\xF3\u017Cni\u0105 si\u0119 mi\u0119dzy pojemnikami.",neutralColor:"Brak koloru integracji; ilustracje pozostaj\u0105 neutralne.",resetInherited:"U\u017Cyj odziedziczonego koloru karty",resetIntegration:"U\u017Cyj koloru integracji",hide:"Ukryj ten odbi\xF3r",hidden:"Ukryty",local:"Dostosowany",integration:"Integracja",done:"Gotowe",remove:"Przywr\xF3\u0107 ustawienia tego wpisu",matching:"Zaawansowane dopasowanie i ikona",type:"ID kategorii lub dok\u0142adna nazwa odbioru",binSource:"Encja \u017Ar\xF3d\u0142owa (opcjonalnie)",label:"Dok\u0142adna nazwa pojemnika (opcjonalnie)",icon:"Ikona (mdi:\u2026)",color:"W\u0142asny kolor (#RRGGBB)",advanced:"Ustawienia zaawansowane",advancedOverride:"Dodaj wpis dla kategorii lub brakuj\u0105cego pojemnika",overrideHelp:"U\u017Cyj dok\u0142adnego ID kategorii lub pe\u0142nej nazwy odbioru ze starszych sensor\xF3w i kalendarzy.",addOverride:"Dodaj wpis odbioru",tap:"Akcja po dotkni\u0119ciu",details:"Zobacz harmonogram","more-info":"Szczeg\xF3\u0142y encji",overrideLimit:"Karta obs\u0142uguje do 100 w\u0142asnych wpis\xF3w. Usu\u0144 nieu\u017Cywany wpis przed dodaniem kolejnego.",navigate:"Otw\xF3rz pulpit",none:"Brak akcji",navigationPath:"\u015Acie\u017Cka pulpitu",retry:"Spr\xF3buj ponownie"},jn={source:"Bron en indeling",appearanceSection:"Weergave",binsSection:"Containers",entities:"Afvalsensoren of kalenders",title:"Titel",layout:"Indeling",appearance:"Weergave",density:"Afstand",days_to_show:"Aantal dagen",max_groups:"Zichtbare datumgroepen",show_artwork:"Toon containerillustraties",show_updated:"Toon wanneer de bron is bijgewerkt",show_manage_bins:"Toon de snelkoppeling voor containerbeheer",show_source:"Toon bronnamen",locale:"Taal instellen (optioneel)",invalidLocale:"Voer een taalcode in, zoals nl of nl-BE, of laat het veld leeg.",show_strip:"Toon de strook met 14 dagen",evening_hour:"Herinnering om containers buiten te zetten vanaf (uur)",compact:"Compact",hero:"Uitgelicht",schedule:"Schema",overview:"Overzicht",wall:"Wandtablet",native:"Standaard Home Assistant",modern:"Modern",minimal:"Minimalistisch",comfortable:"Ruim",sourceHelp:"Kies \xE9\xE9n hoofdbron per adres. Gebruik in Waste Collection Schedule de gecombineerde sensor met Generic-gegevens (Alle attributen in de visuele containerinstellingen). Je kunt ook een kalender gebruiken.",unsupported:"De sensor biedt geen gestructureerd schema. Open de sensorinstellingen en kies Generic / Alle attributen.",binsHelp:"De kleuren van de integratie gelden totdat je zelf een kleur kiest. Gedeelde containerinstellingen beheer je in Waste Collection Schedule.",rangeHelp:"De beschikbare containers komen uit kalenderafspraken in de gekozen periode. Je kunt containers zonder afspraken toevoegen bij Geavanceerde instellingen.",calendarColors:"Kalenders bevatten alleen een naam en een datum per inzameling, dus de containers houden een neutrale kleur. De Waste Collection Schedule-sensor voor hetzelfde adres geeft ook de containertypen en kleuren uit je bron door.",useSensor:"Gebruik deze sensor",noBins:"Geen containers gevonden in het opgegeven schema.",calendarLoading:"Containers uit de kalender laden\u2026",calendarFailed:"Sommige containers konden niet uit de kalender worden geladen. Controleer de bronentiteit of probeer het opnieuw.",customize:"Container bewerken",displayName:"Weergavenaam",localColor:"Eigen containerkleur",binPicture:"Containerafbeelding (optioneel)",pictureHelp:"Gebruik een /local/-afbeelding in Uitgelicht of Overzicht met containerillustraties aan.",invalidPicture:"Voer een lokaal afbeeldingspad in, bijvoorbeeld /local/bins/papier.png.",inheritedColor:"Overgenomen kaartkleur",integrationColor:"Kleur van de integratie",localColorStatus:"Eigen kleur",varyingColors:"De integratiekleuren verschillen per container.",neutralColor:"Er is geen integratiekleur beschikbaar. De illustratie houdt een neutrale kleur.",resetInherited:"Gebruik de overgenomen kaartkleur",resetIntegration:"Gebruik de kleur van de integratie",hide:"Verberg deze inzameling",hidden:"Verborgen",local:"Aangepast",integration:"Integratie",done:"Klaar",remove:"Deze aanpassing herstellen",matching:"Geavanceerde selectie en pictogram",type:"Categorie-ID of exacte naam van de inzameling",binSource:"Bronentiteit (optioneel)",label:"Exacte containernaam (optioneel)",icon:"Pictogram (mdi:\u2026)",color:"Eigen kleur (#RRGGBB)",advanced:"Geavanceerde instellingen",advancedOverride:"Instelling voor een categorie of ontbrekende container toevoegen",overrideHelp:"Gebruik de exacte type-ID of, voor oudere sensoren en kalenders, de volledige naam van de inzameling.",addOverride:"Inzamelinstelling toevoegen",tap:"Actie bij tikken",details:"Bekijk het inzamelschema","more-info":"Entiteitsdetails",overrideLimit:"Deze kaart ondersteunt maximaal 100 aanpassingen. Verwijder een ongebruikte aanpassing voordat je er een toevoegt.",navigate:"Dashboard openen",none:"Geen actie",navigationPath:"Dashboardpad",retry:"Opnieuw proberen"},Ln=new Map([["de",Pn],["nl",jn],["pl",Hn]]),tn=i=>_e(i,Ln,In);var nn=te`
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
`;function on(i){return{...i,entities:b(i),layout:i.layout??"compact",appearance:i.appearance??"native",density:i.density??"comfortable",show_artwork:i.show_artwork??i.layout==="overview",show_source:i.show_source??b(i).length>1,show_strip:i.show_strip??["hero","overview"].includes(i.layout??"compact"),evening_hour:i.evening_hour??18}}function rn(i,e,t){let n=Object.fromEntries(t.filter(o=>Object.prototype.hasOwnProperty.call(e,o)&&JSON.stringify(i[o])!==JSON.stringify(e[o])).map(o=>[o,e[o]]));return Object.prototype.hasOwnProperty.call(n,"entities")&&(n.entity=void 0),n}var F=class extends C{constructor(){super(...arguments);this.invalidLocale=!1;this.controller=new Q}set hass(t){let n=this.ha;this.ha=t,(!n||n.connection!==t.connection||n.config.time_zone!==t.config.time_zone)&&(this.controller.reset(),this.calendarSnapshot=void 0),(!n||n.connection!==t.connection||n.config.time_zone!==t.config.time_zone||b(this.config??{type:""}).some(o=>n.states[o]!==t.states[o]))&&this.refreshBins(),this.requestUpdate()}get hass(){return this.ha}setConfig(t){let n=this.config;this.config={...t},t.locale!==n?.locale&&(this.invalidLocale=!1),(!n||JSON.stringify(b(n))!==JSON.stringify(b(t))||n.days_to_show!==t.days_to_show)&&(this.controller.reset(),this.calendarSnapshot=void 0,this.editing=void 0,this.refreshBins()),this.editing!==void 0&&!this.config.overrides?.[this.editing]&&(this.editing=void 0)}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this.refreshBins(),6e4),this.refreshBins()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),this.controller.cancel()}refreshBins(){if(!(!this.isConnected||!this.ha||!this.config))try{let t=Ce({...this.config,overrides:[]});if(!b(t).some(n=>n.startsWith("calendar.")))return;this.controller.update(this.ha,t,n=>{(n.status!=="loading"||!this.calendarSnapshot)&&(this.calendarSnapshot=n)})}catch{}}changed(t){this.setConfig({...this.config,...t}),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0}))}override(t,n){let o=[...this.config?.overrides??[]];o[t]={...o[t],...n},this.changed({overrides:o})}form(t,n){let o=this.config.type.includes("badge"),r=(c,p)=>({name:c,selector:{select:{options:p.map(h=>({value:h,label:n[h]})),mode:"dropdown"}}}),a=[{name:"entities",required:!0,selector:{entity:{domain:["sensor","calendar"],multiple:!0,include_entities:De(this.ha,this.config)}}},{name:"title",selector:{text:{}}},r("layout",["compact","hero","schedule","overview","wall"]),r("appearance",["native","modern","minimal"]),r("density",["comfortable","compact"]),{name:"days_to_show",selector:{number:{min:1,max:366,mode:"box"}}},{name:"max_groups",selector:{number:{min:1,max:50,mode:"box"}}},{name:"evening_hour",selector:{number:{min:0,max:23,mode:"box",unit_of_measurement:"h"}}},...["show_artwork","show_updated","show_manage_bins","show_source","show_strip"].map(c=>({name:c,selector:{boolean:{}}}))].filter(c=>t.includes(c.name)&&(!o||!["layout","max_groups","show_artwork","show_manage_bins","appearance","density","show_source","show_strip"].includes(c.name)));if(!a.length)return u;let s=on(this.config);return d`<ha-form .hass=${this.ha} .data=${s} .schema=${a}
      .computeLabel=${c=>n[c.name]}
      @value-changed=${c=>{let p=rn(s,c.detail.value,a.map(h=>h.name));Object.keys(p).length&&this.changed(p)}}></ha-form>`}changeLocale(t){let n=t.value.trim(),o=N(n);this.invalidLocale=!!(n&&!o),!this.invalidLocale&&(t.value=o??"",o!==this.config?.locale&&this.changed({locale:o}))}changePicture(t,n,o){let r=n.value.trim();n.setCustomValidity(r&&!se(r)?o.invalidPicture:""),n.reportValidity()&&(n.value=r,this.override(t,{picture:r||void 0}))}editPanel(t,n,o,r){let a=this.editing;if(a===void 0||!this.config.overrides?.[a])return u;let s=this.config.overrides[a],c=Bt(s,this.config.overrides),p=n.filter(g=>Te(g,s)),h=new Set(p.map(g=>g.color)),l=h.size===1?p[0]?.color:void 0,f=c?.color?`${t.inheritedColor}: ${c.color}`:h.size>1?t.varyingColors:l?`${t.integrationColor}: ${l}`:t.neutralColor,m=s.source&&s.label?o.find(g=>Te(g,s)):void 0,v={sourceId:s.source??"",typeId:s.type,originalLabel:s.label??s.type,label:s.name??s.label??s.type},y=R(m??v,r);return d`<fieldset><legend>${y}${s.source?d` · ${k(this.ha,s.source,b(this.config))}`:u}</legend>
      <label>${t.displayName}<input .value=${s.name??""} placeholder=${c?.name??s.label??s.type}
        @input=${g=>this.override(a,{name:g.target.value||void 0})} /></label>
      <label>${t.localColor}<input type="color" .value=${s.color??c?.color??l??"#808080"}
        @input=${g=>this.override(a,{color:g.target.value})} /></label>
      <p>${s.color?`${t.localColorStatus}: ${s.color}`:f}</p>
      ${s.color?d`<button @click=${()=>this.override(a,{color:void 0})}>${c?.color?t.resetInherited:t.resetIntegration}</button>`:u}
      ${this.config.type.includes("badge")?u:d`
        <label>${t.binPicture}<input type="text" inputmode="url"
          .value=${s.picture??""} placeholder=${c?.picture??"/local/bins/paper.png"}
          aria-describedby=${`bin-picture-help-${a}`}
          @input=${g=>g.currentTarget.setCustomValidity("")}
          @change=${g=>this.changePicture(a,g.currentTarget,t)}
        ></label>
        <p id=${`bin-picture-help-${a}`}>${t.pictureHelp}</p>`}
      <label class="check"><input type="checkbox" .checked=${s.hidden??c?.hidden??!1}
        @change=${g=>this.override(a,{hidden:g.target.checked})} />${t.hide}</label>
      <details><summary>${t.matching}</summary>
        ${["type","source","label","icon","color"].map(g=>d`<label>${g==="source"?t.binSource:t[g]}<input .value=${s[g]??""}
          @change=${w=>this.override(a,{[g]:w.target.value||void 0})} /></label>`)}
      </details>
      <div class="buttons"><button @click=${()=>{this.editing=void 0}}>${t.done}</button>
        <button @click=${()=>{this.editing=void 0,this.changed({overrides:this.config.overrides.filter((g,w)=>w!==a)})}}>${t.remove}</button></div>
    </fieldset>`}render(){if(!this.config||!this.ha)return u;let t=tn(V(this.config.locale,this.ha)),n=Wt(this.ha,this.config,this.calendarSnapshot?.events),o=this.config.overrides??[],r=b(this.config),a=n.map(l=>({...l,originalLabel:l.label,label:pe(l,o)?.name??l.label})),s=b(this.config).filter(l=>l.startsWith("sensor.")&&this.ha.states[l]&&!z(this.ha.states[l]).supported),c=o.map((l,f)=>({o:l,index:f})).filter(({o:l})=>!n.some(f=>l.type===(f.typeId??f.label)&&l.source===f.sourceId&&l.label===f.label)),p=c.map(({o:l})=>({sourceId:l.source??"",typeId:l.type,originalLabel:l.label??l.type,label:l.name??l.label??l.type})),h=[...a,...p];return d`<h3>${t.source}</h3>${this.form(["entities","title","layout"],t)}<p>${t.sourceHelp}</p>
      ${s.length?d`<p class="warning" role="status">${s.join(", ")}: ${t.unsupported}</p>`:u}
      ${r.some(l=>l.startsWith("calendar."))?d`<div class="hint"><p>${t.calendarColors}</p>
        ${Ut(this.ha,this.config).map(({calendar:l,sensor:f})=>d`<button
          aria-label=${`${t.useSensor}: ${k(this.ha,f,[f])} \xB7 ${k(this.ha,l,r)}`}
          @click=${()=>{this.editing=void 0,this.changed(Rt(this.ha,this.config,l,f))}}>${t.useSensor} · ${k(this.ha,f,[f])}</button>`)}</div>`:u}
      ${this.config.type.includes("badge")?u:d`<h3>${t.appearanceSection}</h3>${this.form(["appearance","density","show_artwork","show_strip","show_source","show_manage_bins"],t)}`}
      <h3>${t.binsSection}</h3><p>${t.binsHelp}</p>
      ${o.length>=100?d`<p role="status">${t.overrideLimit}</p>`:u}
      <div class="bin-list">${n.map((l,f)=>{let m=o.findIndex(g=>g.type===(l.typeId??l.label)&&g.source===l.sourceId&&g.label===l.label),v=pe(l,o),y=R(a[f],h);return d`<button class="bin-row" aria-label=${`${t.customize}: ${y} \xB7 ${k(this.ha,l.sourceId,r)}`} aria-pressed=${m>=0&&this.editing===m} ?disabled=${m<0&&o.length>=100}
          @click=${()=>{m>=0?this.editing=m:(this.changed({overrides:[...o,{type:l.typeId??l.label,source:l.sourceId,label:l.label}]}),this.editing=o.length)}}><span class="swatch" aria-hidden="true" style=${T({"--waste-type-color":v?.color??l.color})}></span>
          <span class="bin-copy"><strong>${y}</strong><small>${k(this.ha,l.sourceId,r)} · ${v?.hidden?t.hidden:v?.hidden!==void 0||v?.color||v?.name||v?.icon||v?.picture?t.local:t.integration}</small></span><span aria-hidden="true">✎</span></button>
          ${m>=0&&this.editing===m?this.editPanel(t,n,a,h):u}`})}${c.map(({o:l,index:f},m)=>d`<button class="bin-row" aria-pressed=${this.editing===f} @click=${()=>{this.editing=f}}>
        <span class="bin-copy"><strong>${R(p[m],h)}</strong><small>${l.source?k(this.ha,l.source,r):t.matching}</small></span><span aria-hidden="true">✎</span></button>
        ${this.editing===f?this.editPanel(t,n,a,h):u}`)}</div>
      ${n.length?u:d`<p>${t.noBins}</p>`}
      ${b(this.config).some(l=>l.startsWith("calendar."))?d`<p>${t.rangeHelp}</p>
        ${!this.calendarSnapshot||this.calendarSnapshot.status==="loading"?d`<p role="status">${t.calendarLoading}</p>`:this.calendarSnapshot.messages.some(l=>l.source.startsWith("calendar."))?d`<p class="warning" role="status">${t.calendarFailed} <button @click=${this.refreshBins}>${t.retry}</button></p>`:u}`:u}
      <details><summary>${t.advanced}</summary>${this.form(["days_to_show","max_groups","evening_hour","show_updated"],t)}
        <label>${t.locale}<input .value=${this.config.locale??""} spellcheck="false"
          aria-invalid=${this.invalidLocale?"true":"false"}
          aria-describedby=${this.invalidLocale?"locale-error":u}
          @change=${l=>this.changeLocale(l.target)} /></label>
        ${this.invalidLocale?d`<p id="locale-error" class="warning" role="alert">${t.invalidLocale}</p>`:u}
        <label>${t.tap}<select .value=${this.config.tap_action?.action??"details"} @change=${l=>this.changed({tap_action:{action:l.target.value}})}>
          ${["details","more-info","navigate","none"].map(l=>d`<option value=${l}>${t[l]}</option>`)}</select></label>
        ${this.config.tap_action?.action==="navigate"?d`<label>${t.navigationPath}<input .value=${this.config.tap_action.navigation_path??""} placeholder="/lovelace/waste"
          @change=${l=>this.changed({tap_action:{action:"navigate",navigation_path:l.target.value}})} /></label>`:u}
        <details><summary>${t.advancedOverride}</summary><p>${t.overrideHelp}</p><button ?disabled=${o.length>=100} @click=${()=>{this.changed({overrides:[...o,{type:"collection_name"}]}),this.editing=o.length}}>${t.addOverride}</button></details>
      </details>`}};F.properties={config:{state:!0},editing:{state:!0},calendarSnapshot:{state:!0},invalidLocale:{state:!0}},F.styles=nn;var Le=class extends F{};customElements.define("waste-pickup-planner-card",G);customElements.define("waste-pickup-planner-badge",je);customElements.define("waste-pickup-planner-card-editor",F);customElements.define("waste-pickup-planner-badge-editor",Le);var an=window;(an.customCards??=[]).push({type:"waste-pickup-planner-card",name:"Waste Pickup Planner",description:"Date-grouped waste collections with compact, hero and schedule layouts.",preview:!0});(an.customBadges??=[]).push({type:"waste-pickup-planner-badge",name:"Waste Pickup Planner Badge",description:"The next collection date and types, with schedule details."});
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
