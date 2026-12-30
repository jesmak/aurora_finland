/*! aurora-finland-card 2.0.1 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e5, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e5;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e5) => {
  const o6 = 1 === t3.length ? t3[0] : e5.reduce((e6, s4, o7) => e6 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o7 + 1], t3[0]);
  return new n(o6, t3, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e5 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e5 = "";
  for (const s4 of t4.cssRules) e5 += s4.cssText;
  return r(e5);
})(t3) : t3;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i5 = t3;
  switch (s4) {
    case Boolean:
      i5 = null !== t3;
      break;
    case Number:
      i5 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t3);
      } catch (t4) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t3, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i5 of s4) this.createProperty(i5, t4[i5]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i5 = this._$Eu(t4, s4);
      void 0 !== i5 && this._$Eh.set(i5, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t3, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i5) {
    this._$AK(t3, i5);
  }
  _$ET(t3, s4) {
    const i5 = this.constructor.elementProperties.get(t3), e5 = this.constructor._$Eu(t3, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t3);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t4 = i5.getPropertyOptions(e5), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t4.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i5, e5 = false, h3) {
    if (void 0 !== t3) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t3]), i5 ?? (i5 = r6.getPropertyOptions(t3)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r6._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t3) && (this._$Ej.set(t3, r6 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r6) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e5 && this._$Em !== t3 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i5] of t4) {
        const { wrapped: t5 } = i5, e5 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t3, i5) => {
  const s4 = t3.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t3[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t4 of r6.getAttributeNames()) if (t4.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t4).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t4));
        if (y2.test(r6.tagName)) {
          const t4 = r6.textContent.split(o3), i6 = t4.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t4[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r6.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i5, s4 = t3, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o6 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t3), h3._$AT(t3, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t3, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t3?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t3) : 6 === r6.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e5;
  }
  p(t3) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i5 = this) {
    t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i5, _$litType$: s4 } = t3, e5 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t4 = new R(e5, this), s5 = t4.u(this.options);
      t4.p(i5), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i5 = C.get(t3.strings);
    return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t3) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t3 = M(this, t3, i5, 0), o6 = !a2(t3) || t3 !== this._$AH && t3 !== E, o6 && (this._$AH = t3);
    else {
      const e6 = t3;
      let n5, r6;
      for (t3 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t3 = A : t3 !== A && (t3 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e5 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i5, s4, e5, h3) {
    super(t3, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t3, i5 = this) {
    if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i5, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t3, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t3 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t3.firstChild), t3;
  }
  update(t3) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t3 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t3 = Object.create(t3)).wrapped = true), s4.set(r6.name, t3), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o6, void 0, t3, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e5.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t3) {
  return (e5, o6) => "object" == typeof o6 ? r4(t3, e5, o6) : ((t4, e6, o7) => {
    const r6 = e6.hasOwnProperty(o7);
    return e6.constructor.createProperty(o7, t4), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
  })(t3, e5, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Aurora Finland",
    description: "The aurora's visibility at a place, tonight's clouds and Kp, and the night's activity",
    choose_entity: "Select a visibility sensor in the card's settings",
    no_entity: "Visibility sensor not found",
    wrong_entity: "The selected sensor is not a visibility sensor",
    unavailable: "The visibility estimate is not available right now"
  },
  error: {
    invalid_configuration: "Invalid configuration",
    removed_options: "These options are gone and must be removed from the card. {options}. The card's height now follows from its other options.",
    invalid_layout: "layout must be full or line",
    invalid_icon_mode: "icon_mode must be auto or custom",
    invalid_icon: "icon must be text, such as mdi:star",
    invalid_icon_color: "icon_color must be true or false",
    invalid_chart_rows: "chart_rows must be a whole number from 1 to 8",
    invalid_height: "height must be a positive number of pixels"
  },
  card: {
    title: "Aurora",
    close: "Close"
  },
  state: {
    unlikely: "Unlikely",
    possible: "Possible",
    likely: "Likely"
  },
  view: {
    overhead: "Overhead, look up",
    north: "In the north, about {elevation}\xB0",
    not_visible: "Not visible from here"
  },
  dark: {
    until: "dark until {end}",
    from: "dark from {start}",
    now: "dark now",
    light: "not dark tonight"
  },
  line: {
    overhead: "Overhead",
    north: "In the north, {elevation}\xB0",
    until: "Dark until {end}",
    from: "Dark from {start}",
    now: "Dark",
    light: "Not dark tonight"
  },
  compass: {
    north: "N",
    east: "E",
    south: "S",
    west: "W"
  },
  tonight: {
    clouds: "Clouds",
    clouds_tonight: "Clouds tonight",
    clouds_next: "Clouds tonight",
    clearest: "{least} % at {hour}",
    no_clearest: "clearest \u2013",
    kp: "Highest Kp",
    kp_tonight: "Kp tonight",
    kp_next: "Kp tonight",
    kp_hours: "{start}\u2013{end}",
    next_hour: "Next hour",
    next_hour_long: "Next hour at most",
    at_most: "at most"
  },
  level: {
    low: "Low",
    increased: "Increased",
    moderate: "Moderate",
    high: "High",
    very_high: "Very high"
  },
  timeline: {
    tonight: "Tonight",
    last: "Last night",
    title: "activity against the lower limit",
    held: "activity {percent} % of the lower limit",
    activity: "activity",
    clouds: "clouds",
    kp: "Kp's peak",
    play: "Replay the night",
    pause: "Pause",
    now: "Now",
    empty: "No data",
    failed: "The history is not available right now"
  },
  map: {
    label: "The stations' activity on a map",
    station: "R-index {value}, lower limit {lower}",
    no_reading: "No reading",
    place: "Activity {percent} % of the lower limit"
  },
  held: {
    at: "as it was at {time}",
    no_data: "No data"
  },
  tip: {
    time: "{time}",
    activity: "Activity {percent} % of the lower limit",
    clouds: "Cloud cover {percent} %",
    kp: "Kp {value}"
  },
  editor: {
    layout: "Layout",
    layout_full: "Full",
    layout_line: "Line",
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden.",
    icon_mode: "Icon",
    icon_mode_auto: "Automatic",
    icon_mode_custom: "Custom",
    icon: "Custom icon",
    icon_helper: "Left empty, no icon is shown",
    icon_color: "Colour the icon by state",
    entity: "Visibility sensor",
    entity_helper: "The place's visibility sensor, through which the card finds its other sensors",
    shown: "Details shown",
    show_map: "Station map",
    show_sky: "The sky and where to look",
    show_tonight: "The night's clouds and Kp, and the next hour",
    show_timeline: "The night's timeline",
    chart_rows: "Height of the timeline, in rows",
    chart_rows_helper: "Rows mean the rows of a sections view",
    show_clouds: "Clouds on the timeline",
    show_kp: "Kp's peak on the timeline"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Aurora Finland",
    description: "Revontulten n\xE4kyvyys paikassa, t\xE4m\xE4n y\xF6n pilvet ja Kp sek\xE4 y\xF6n aktiivisuus",
    choose_entity: "Valitse n\xE4kyvyysarvio kortin asetuksista",
    no_entity: "N\xE4kyvyysarviota ei l\xF6ydy",
    wrong_entity: "Valittu anturi ei ole n\xE4kyvyysarvio",
    unavailable: "N\xE4kyvyysarvio ei ole juuri nyt saatavilla"
  },
  error: {
    invalid_configuration: "Virheellinen konfiguraatio",
    removed_options: "N\xE4m\xE4 asetukset on poistettu, ja ne on otettava pois kortilta. {options}. Kortin korkeus m\xE4\xE4r\xE4ytyy nyt sen muista asetuksista.",
    invalid_layout: "Asettelun (layout) on oltava full tai line",
    invalid_icon_mode: "Kuvakkeen (icon_mode) on oltava auto tai custom",
    invalid_icon: "Kuvakkeen (icon) on oltava teksti\xE4, esimerkiksi mdi:star",
    invalid_icon_color: "Kuvakkeen v\xE4rityksen (icon_color) on oltava true tai false",
    invalid_chart_rows: "Aikajanan korkeuden (chart_rows) on oltava kokonaisluku v\xE4lilt\xE4 1\u20138",
    invalid_height: "Korkeuden (height) on oltava positiivinen luku pikselein\xE4"
  },
  card: {
    title: "Revontulet",
    close: "Sulje"
  },
  state: {
    unlikely: "Ep\xE4todenn\xE4k\xF6ist\xE4",
    possible: "Mahdollista",
    likely: "Todenn\xE4k\xF6ist\xE4"
  },
  view: {
    overhead: "Yl\xE4puolella, katso yl\xF6s",
    north: "Pohjoisessa, noin {elevation}\xB0",
    not_visible: "Eiv\xE4t n\xE4y t\xE4\xE4lt\xE4"
  },
  dark: {
    until: "pime\xE4\xE4 klo {end} asti",
    from: "pime\xE4\xE4 klo {start} alkaen",
    now: "nyt on pime\xE4\xE4",
    light: "ei pime\xE4\xE4 t\xE4n\xE4 y\xF6n\xE4"
  },
  line: {
    overhead: "Yl\xE4puolella",
    north: "Pohjoisessa, {elevation}\xB0",
    until: "Pime\xE4\xE4 klo {end} asti",
    from: "Pime\xE4\xE4 klo {start}",
    now: "Pime\xE4\xE4",
    light: "Ei pime\xE4\xE4 t\xE4n\xE4 y\xF6n\xE4"
  },
  compass: {
    north: "P",
    east: "I",
    south: "E",
    west: "L"
  },
  tonight: {
    clouds: "Pilvet",
    clouds_tonight: "Pilvet t\xE4n\xE4 y\xF6n\xE4",
    clouds_next: "Pilvet ensi y\xF6n\xE4",
    clearest: "{least} % klo {hour}",
    no_clearest: "selkein \u2013",
    kp: "Suurin Kp",
    kp_tonight: "Kp t\xE4n\xE4 y\xF6n\xE4",
    kp_next: "Kp ensi y\xF6n\xE4",
    kp_hours: "klo {start}\u2013{end}",
    next_hour: "Seuraava tunti",
    next_hour_long: "Enint\xE4\xE4n 1 h sis\xE4ll\xE4",
    at_most: "enint\xE4\xE4n"
  },
  level: {
    low: "Matala",
    increased: "Kohonnut",
    moderate: "Kohtalainen",
    high: "Korkea",
    very_high: "Hyvin korkea"
  },
  timeline: {
    tonight: "T\xE4m\xE4 y\xF6",
    last: "Viime y\xF6",
    title: "aktiivisuus alarajaan verrattuna",
    held: "aktiivisuus {percent} % alarajasta",
    activity: "aktiivisuus",
    clouds: "pilvet",
    kp: "Kp-huippu",
    play: "Toista y\xF6",
    pause: "Pys\xE4yt\xE4",
    now: "Nyt",
    empty: "Ei tietoja",
    failed: "Historia ei ole juuri nyt saatavilla"
  },
  map: {
    label: "Asemien aktiivisuus kartalla",
    station: "R-luku {value}, alaraja {lower}",
    no_reading: "Ei mittausta",
    place: "Aktiivisuus {percent} % alarajasta"
  },
  held: {
    at: "tilanne klo {time}",
    no_data: "Ei tietoa"
  },
  tip: {
    time: "klo {time}",
    activity: "Aktiivisuus {percent} % alarajasta",
    clouds: "Pilvipeite {percent} %",
    kp: "Kp {value}"
  },
  editor: {
    layout: "Asettelu",
    layout_full: "T\xE4ysi",
    layout_line: "Rivi",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan.",
    icon_mode: "Kuvake",
    icon_mode_auto: "Automaattinen",
    icon_mode_custom: "Oma",
    icon: "Oma kuvake",
    icon_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 kuvaketta ei n\xE4ytet\xE4",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    entity: "N\xE4kyvyysarvio",
    entity_helper: "Paikan n\xE4kyvyysarvio, jonka kautta kortti l\xF6yt\xE4\xE4 paikan muut anturit",
    shown: "N\xE4ytett\xE4v\xE4t tiedot",
    show_map: "Asemakartta",
    show_sky: "Taivas ja katselusuunta",
    show_tonight: "Y\xF6n pilvet ja Kp sek\xE4 seuraava tunti",
    show_timeline: "Y\xF6n aikajana",
    chart_rows: "Aikajanan korkeus rivein\xE4",
    chart_rows_helper: "Riveill\xE4 tarkoitetaan osiot-n\xE4kym\xE4n rivej\xE4",
    show_clouds: "Pilvet aikajanalla",
    show_kp: "Kp-huippu aikajanalla"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key) ?? key;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/format.ts
function languageOf(hass) {
  return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}
function zoneOf(hass) {
  return hass?.locale?.time_zone === "server" ? hass.config?.time_zone : void 0;
}
var made = /* @__PURE__ */ new Map();
function once(key, make) {
  const known = made.get(key) ?? make();
  made.set(key, known);
  return known;
}
function cycle(format) {
  switch (format) {
    case "12":
      return { hour12: true };
    case "24":
      return { hourCycle: "h23" };
    case "system":
      return new Intl.DateTimeFormat(void 0, { hour: "numeric" }).resolvedOptions().hour12 ? { hour12: true } : { hourCycle: "h23" };
    default:
      return {};
  }
}
function formatTime(hass, at, minutes) {
  const language = languageOf(hass);
  const zone = zoneOf(hass);
  const format = hass?.locale?.time_format;
  return once(
    `time|${language}|${zone}|${format}|${minutes}`,
    () => new Intl.DateTimeFormat(language, {
      hour: "numeric",
      ...minutes ? { minute: "2-digit" } : {},
      ...cycle(format),
      timeZone: zone
    })
  ).format(at);
}
function formatClock(hass, at) {
  return formatTime(hass, at, true);
}
function formatHour(hass, at) {
  return formatTime(hass, at, false);
}
function formatNumber(hass, value, digits) {
  const language = languageOf(hass);
  return once(`number|${language}|${digits}`, () => new Intl.NumberFormat(language, { maximumFractionDigits: digits })).format(value);
}

// src/aurora.ts
var DOMAIN = "aurora_finland";
var WINDOW_START_HOUR = 12;
var WINDOW_END_HOUR = 8;
var HOUR_MS = 36e5;
function isVisibility(entry) {
  return entry?.platform === DOMAIN && entry.translation_key === "visibility";
}
function visibilitySensors(hass) {
  return Object.values(hass.entities ?? {}).filter(isVisibility).map((entry) => entry.entity_id).sort();
}
function placeSensors(hass, visibility) {
  const entries = Object.values(hass.entities ?? {}).filter((entry) => entry?.platform === DOMAIN);
  const place = hass.entities?.[visibility]?.device_id;
  const sensors = { visibility, stations: [], unplaced: [] };
  if (!place) {
    return sensors;
  }
  for (const entry of entries) {
    if (!entry?.device_id) {
      continue;
    }
    if (entry.device_id === place && entry.translation_key === "kp_tonight") {
      sensors.kp = entry.entity_id;
    } else if (entry.device_id === place && entry.translation_key === "clouds_tonight") {
      sensors.clouds = entry.entity_id;
    } else if (entry.translation_key === "r_index" && hass.devices?.[entry.device_id]?.via_device_id === place) {
      const state = hass.states[entry.entity_id];
      const latitude = number(state?.attributes.latitude);
      const longitude = number(state?.attributes.longitude);
      const lower = number(state?.attributes.lower_limit);
      const device = hass.devices[entry.device_id];
      if (latitude !== void 0 && longitude !== void 0 && lower !== void 0 && lower > 0) {
        const name = device?.name_by_user || device?.name || entry.entity_id;
        sensors.stations.push({ name, entity: entry.entity_id, latitude, longitude, lower });
      } else {
        sensors.unplaced.push(entry.entity_id);
      }
    }
  }
  sensors.stations.sort((a3, b3) => b3.latitude - a3.latitude);
  return sensors;
}
function number(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return void 0;
}
function time(value) {
  if (typeof value !== "string") {
    return void 0;
  }
  const at = Date.parse(value);
  return Number.isNaN(at) ? void 0 : at;
}
function nightWindow(now, timeZone) {
  const today = clock(now, timeZone);
  const day = today.day + (today.hour < WINDOW_START_HOUR ? -1 : 0);
  return {
    start: atClock(today.year, today.month, day, WINDOW_START_HOUR, timeZone),
    end: atClock(today.year, today.month, day + 1, WINDOW_END_HOUR, timeZone)
  };
}
function atClock(year, month, day, hour, timeZone) {
  const wall = Date.UTC(year, month - 1, day, hour);
  return wall - offset(wall - offset(wall, timeZone), timeZone);
}
function nightsSeen(rows, current) {
  const nights = [];
  for (const attributes of [...(rows ?? []).map((row) => row.a), current?.attributes]) {
    const start = time(attributes?.dark_start);
    const end = time(attributes?.dark_end);
    const last = nights[nights.length - 1];
    if (start !== void 0 && end !== void 0 && (last?.start !== start || last.end !== end)) {
      nights.push({ start, end });
    }
  }
  return nights;
}
function darkIn(nights, window2) {
  return nights.filter((night) => night.end > window2.start && night.start < window2.end).pop();
}
function nightOver(now, window2, visibility) {
  const start = time(visibility?.attributes.dark_start);
  return now >= window2.end || start !== void 0 && start >= window2.end;
}
function ratioSeries(rows, current) {
  const points = (rows ?? []).flatMap((row) => {
    const value = number(row.a?.ratio);
    return value === void 0 ? [] : [{ at: row.lu * 1e3, value }];
  });
  const now = number(current?.attributes.ratio);
  const updated = time(current?.last_updated);
  if (now !== void 0 && updated !== void 0 && (points.length === 0 || points[points.length - 1].at < updated)) {
    points.push({ at: updated, value: now });
  }
  return points;
}
function stateSeries(rows, current) {
  const points = (rows ?? []).flatMap((row) => {
    const value = number(row.s);
    return value === void 0 ? [] : [{ at: row.lu * 1e3, value }];
  });
  const now = number(current?.state);
  const updated = time(current?.last_updated);
  if (now !== void 0 && updated !== void 0 && (points.length === 0 || points[points.length - 1].at < updated)) {
    points.push({ at: updated, value: now });
  }
  return points;
}
function valueAt(points, at) {
  let found;
  for (const point of points) {
    if (point.at > at) {
      break;
    }
    found = point.value;
  }
  return found;
}
function rowAt(rows, at) {
  let found;
  for (const row of rows) {
    if (row.lu * 1e3 > at) {
      break;
    }
    found = row;
  }
  return found;
}
function cloudHours(rows, current) {
  const cover = /* @__PURE__ */ new Map();
  for (const hours of [...(rows ?? []).map((row) => row.a?.hours), current?.attributes.hours]) {
    for (const hour of Array.isArray(hours) ? hours : []) {
      const item = hour;
      const at = time(item?.time);
      const value = number(item?.cloud_coverage);
      if (at !== void 0 && value !== void 0) {
        cover.set(at, value);
      }
    }
  }
  return [...cover].map(([at, value]) => ({ at, cover: value })).sort((a3, b3) => a3.at - b3.at);
}
function clearestInDark(hours, night) {
  const dark = night ? hours.filter((hour) => hour.at + HOUR_MS > night.start && hour.at < night.end) : [];
  const covers = dark.map((hour) => hour.cover);
  const least = Math.min(...covers);
  return least < Math.max(...covers) ? dark.find((hour) => hour.cover === least) : void 0;
}
function offset(at, timeZone) {
  const { year, month, day, hour, minute, second } = clock(at, timeZone);
  return Date.UTC(year, month - 1, day, hour, minute, second) - Math.floor(at / 1e3) * 1e3;
}
function clock(at, timeZone) {
  const format = once(
    `clock|${timeZone}`,
    () => new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    })
  );
  const parts = format.formatToParts(at);
  const part = (type) => Number(parts.find((item) => item.type === type)?.value);
  return {
    year: part("year"),
    month: part("month"),
    day: part("day"),
    hour: part("hour"),
    minute: part("minute"),
    second: part("second")
  };
}

// src/const.ts
var CARD_VERSION = "2.0.1";

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function shownField(offered, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } }
  };
}
var TYPING_MS = 350;
function typedOnly(after, before, texts) {
  const a3 = after ?? {};
  const b3 = before ?? {};
  const changed = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])].filter((key) => JSON.stringify(a3[key]) !== JSON.stringify(b3[key]));
  return changed.length > 0 && changed.every((key) => texts.includes(key));
}
var Typing = class {
  constructor(host, send) {
    this.send = send;
    host.addEventListener("focusout", () => {
      if (this.pending !== void 0) this.now();
    });
  }
  /** A change made: a typed one waits, any other goes now. */
  changed(typed) {
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
    else this.now();
  }
  now() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.send();
  }
};

// src/types.ts
var LAYOUTS = ["full", "line"];
var ICON_MODES = ["auto", "custom"];
var CHART_ROWS = { least: 1, most: 8, preferred: 1 };
var PARTS = ["show_map", "show_sky", "show_tonight", "show_timeline"];
var DEFAULTS = {
  show_map: false,
  show_sky: true,
  show_tonight: true,
  show_timeline: true,
  show_clouds: true,
  show_kp: true
};
function shows(config, part) {
  const value = config?.[part];
  return typeof value === "boolean" ? value : DEFAULTS[part];
}
function iconModeOf(config) {
  return config.icon_mode ?? (config.icon ? "custom" : "auto");
}

// src/editor.ts
var FORM_DEFAULTS = { ...DEFAULTS, layout: "full", icon_color: true, chart_rows: CHART_ROWS.preferred };
var AuroraFinlandCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:aurora-finland-card", entity: "" };
    this.typing = new Typing(this, () => this.send());
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass) {
      return A;
    }
    const shown = PARTS.filter((part) => shows(this.config, part));
    return b2`<ha-form
            .hass=${this.hass}
            .data=${{ ...FORM_DEFAULTS, ...this.config, icon_mode: iconModeOf(this.config), shown }}
            .schema=${this.schema(this.hass)}
            .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
            .computeHelper=${(entry) => helperOf((key) => this.text(key), entry.name, this.text("card.title"))}
            @value-changed=${this.valueChanged}
        ></ha-form>`;
  }
  schema(hass) {
    const text = (key) => this.text(key);
    const custom = iconModeOf(this.config) === "custom";
    return [
      layoutField(LAYOUTS, text),
      { name: "title", selector: { text: {} } },
      dropdown("icon_mode", ICON_MODES, text),
      ...custom ? [{ name: "icon", selector: { icon: {} } }] : [],
      ...custom && !this.config.icon?.trim() ? [] : [{ name: "icon_color", selector: { boolean: {} } }],
      { name: "entity", required: true, selector: { entity: { include_entities: this.sensorList(hass) } } },
      shownField(PARTS, (part) => this.text(`editor.${part}`)),
      ...shows(this.config, "show_timeline") ? [
        { name: "chart_rows", selector: { number: { min: CHART_ROWS.least, max: CHART_ROWS.most, step: 1, mode: "box" } } },
        { name: "show_clouds", selector: { boolean: {} } },
        { name: "show_kp", selector: { boolean: {} } }
      ] : []
    ];
  }
  /** The visibility sensors, looked up again only when the entity registry changes, not at every state change. */
  sensorList(hass) {
    if (!this.sensors || this.sensors.registry !== hass.entities) {
      this.sensors = { registry: hass.entities, list: visibilitySensors(hass) };
    }
    return this.sensors.list;
  }
  valueChanged(event) {
    event.stopPropagation();
    const { shown, ...value } = event.detail.value;
    if (Array.isArray(shown)) {
      for (const part of PARTS) {
        value[part] = shown.includes(part);
      }
    }
    const order = [...Object.keys(this.config).filter((key) => key in value), ...Object.keys(value)];
    const config = Object.fromEntries(order.map((key) => [key, value[key]]));
    if (config.icon_mode === "auto") {
      delete config.icon_mode;
      delete config.icon;
    }
    for (const [key, set] of Object.entries(config)) {
      if (set === void 0 || set === null || set === "" || set === FORM_DEFAULTS[key]) {
        delete config[key];
      }
    }
    const waits = typedOnly(config, this.config, ["title", "chart_rows"]);
    this.config = config;
    this.typing.changed(waits);
  }
  send() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  text(key) {
    return translate(languageOf(this.hass), key);
  }
};
__decorateClass([
  n4({ attribute: false })
], AuroraFinlandCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], AuroraFinlandCardEditor.prototype, "config", 2);
if (!customElements.get("aurora-finland-card-editor")) {
  customElements.define("aurora-finland-card-editor", AuroraFinlandCardEditor);
}

// src/finland.ts
var FINLAND = [
  [24.16, 65.81],
  [23.91, 66.15],
  [23.7, 66.25],
  [23.7, 66.48],
  [23.87, 66.58],
  [23.99, 66.81],
  [23.64, 67.13],
  [23.63, 67.23],
  [23.77, 67.33],
  [23.73, 67.42],
  [23.45, 67.46],
  [23.54, 67.61],
  [23.5, 67.88],
  [23.64, 67.95],
  [23.32, 68.13],
  [23.18, 68.14],
  [23.1, 68.26],
  [22.85, 68.37],
  [22, 68.52],
  [20.92, 68.91],
  [20.9, 68.98],
  [20.62, 69.04],
  [20.68, 69.07],
  [21.07, 69.04],
  [21.07, 69.21],
  [21.27, 69.27],
  [21.59, 69.27],
  [22.3, 68.86],
  [22.41, 68.72],
  [23.32, 68.65],
  [23.71, 68.71],
  [23.85, 68.81],
  [24.94, 68.59],
  [25.09, 68.64],
  [25.25, 68.82],
  [25.58, 68.89],
  [25.75, 68.99],
  [25.77, 69.28],
  [26.01, 69.65],
  [26.53, 69.92],
  [27.13, 69.91],
  [27.59, 70.04],
  [27.89, 70.06],
  [28.41, 69.82],
  [29.14, 69.67],
  [29.33, 69.47],
  [28.85, 69.18],
  [28.97, 69.02],
  [28.41, 68.9],
  [28.78, 68.81],
  [28.47, 68.49],
  [28.69, 68.19],
  [29.34, 68.06],
  [29.99, 67.67],
  [29.94, 67.55],
  [29.24, 67.1],
  [29.07, 66.89],
  [29.9, 66.09],
  [30.09, 65.79],
  [30.1, 65.68],
  [29.72, 65.62],
  [29.82, 65.57],
  [29.61, 65.25],
  [29.81, 65.2],
  [29.83, 65.15],
  [29.6, 64.97],
  [29.78, 64.8],
  [30.11, 64.73],
  [29.99, 64.52],
  [30.11, 64.37],
  [30.49, 64.24],
  [30.53, 64.08],
  [30.21, 63.8],
  [29.99, 63.74],
  [31.18, 63.21],
  [31.53, 62.89],
  [31.19, 62.48],
  [29.25, 61.29],
  [27.8, 60.54],
  [27.46, 60.46],
  [27.21, 60.54],
  [26.53, 60.41],
  [26.57, 60.62],
  [26.38, 60.42],
  [26.2, 60.41],
  [25.96, 60.47],
  [26.04, 60.34],
  [25.76, 60.27],
  [25.66, 60.33],
  [25.16, 60.19],
  [24.6, 60.11],
  [24.45, 60.02],
  [23.46, 59.99],
  [23.02, 59.82],
  [23.2, 60.02],
  [22.99, 60.1],
  [22.91, 60.21],
  [22.75, 60.06],
  [22.46, 60.03],
  [22.58, 60.38],
  [22.26, 60.4],
  [21.85, 60.51],
  [21.81, 60.59],
  [21.61, 60.53],
  [21.44, 60.6],
  [21.36, 60.97],
  [21.57, 61.48],
  [21.5, 61.55],
  [21.61, 61.59],
  [21.26, 61.99],
  [21.34, 62.28],
  [21.17, 62.41],
  [21.1, 62.62],
  [21.47, 63.03],
  [21.65, 63.04],
  [21.55, 63.2],
  [21.9, 63.21],
  [22.32, 63.31],
  [22.24, 63.44],
  [22.35, 63.44],
  [22.32, 63.5],
  [22.4, 63.49],
  [22.53, 63.65],
  [22.76, 63.68],
  [23.6, 64.04],
  [24.28, 64.52],
  [24.56, 64.8],
  [24.94, 64.88],
  [25.29, 64.86],
  [25.23, 64.95],
  [25.37, 65.01],
  [25.26, 65.14],
  [25.35, 65.48],
  [25.24, 65.55],
  [24.67, 65.67],
  [24.58, 65.76],
  [24.63, 65.86],
  [24.4, 65.78],
  [24.16, 65.81]
];

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookPills = /* @__PURE__ */ (() => i`
    .look-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .look-pill {
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        border: 1px solid var(--divider-color);
        background: none;
        color: var(--primary-text-color);
        border-radius: 999px;
        padding: 3px 10px;
        white-space: nowrap;
        cursor: pointer;
    }

    .look-pill.on {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .look-pill:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    @media (hover: hover) {
        .look-pill:not(.on):hover {
            border-color: var(--secondary-text-color);
        }
    }
`)();
var lookLine = /* @__PURE__ */ (() => i`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. A panel view and some themes set the border's width to a 0
       without a unit, which makes the sum invalid, so the least height fills the card where a line has no disc. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
        min-height: min(56px, 100%);
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();
function lineRest(parts, fit) {
  const icon = (part) => {
    const title = part.title ?? part.long ?? "";
    return b2`<ha-icon
            class="look-rest-icon ${part.tone ?? ""}"
            icon=${part.icon ?? ""}
            title=${title}
            aria-label=${title}
        ></ha-icon>`;
  };
  const worded = parts.filter((part) => part.long);
  return b2`<span class="look-line-rest">
        <span class="look-rest-long" aria-hidden=${fit.rest === "words" ? "false" : "true"}
            >${parts.filter((part) => !part.long && part.icon).map(icon)}${worded.map(
    (part, index) => b2`${index ? " \xB7 " : ""}<span class=${part.tone ?? ""} title=${part.title ?? A}>${part.long}</span>`
  )}</span
        >
        <span class="look-rest-short" aria-hidden=${fit.rest === "icons" ? "false" : "true"}>
            ${parts.filter((part) => part.icon && !part.minor).map(
    (part) => part.long || part.short !== void 0 ? b2`<span
                              class="look-rest-item ${part.tone ?? ""}"
                              title=${part.title ?? part.long ?? ""}
                              aria-label=${part.title ?? part.long ?? ""}
                              ><ha-icon icon=${part.icon}></ha-icon>${part.short ?? A}</span
                          >` : icon(part)
  )}
        </span>
    </span>`;
}
var SLACK_PX = 0.01;
var LABEL_ROOM_PX = 24;
function measureLine(root, drawn) {
  const cut = (part) => !!part && part.scrollWidth > part.clientWidth + SLACK_PX;
  const empty = (part) => !part || !part.textContent?.trim() && !part.childElementCount;
  const main = root.querySelector(".look-line-main");
  const text = root.querySelector(".look-line-label");
  let label = true;
  if (text && main) {
    if (drawn.label) {
      label = !cut(main);
    } else {
      const free = root.querySelector(".look-line-rest")?.clientWidth ?? 0;
      label = !cut(main) && free >= text.offsetWidth + LABEL_ROOM_PX;
    }
  }
  const long = root.querySelector(".look-rest-long");
  const short = root.querySelector(".look-rest-short");
  const rest = empty(long) || !cut(long) ? "words" : !empty(short) && !cut(short) ? "icons" : "none";
  return { rest, label };
}
var lookPlot = /* @__PURE__ */ (() => i`
    .look-plot {
        position: relative;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--plot-border, color-mix(in srgb, var(--secondary-text-color) 22%, transparent));
        border-radius: var(--plot-radius, 7px);
        background: var(--plot-ground, color-mix(in srgb, var(--secondary-text-color) 6%, transparent));
    }

    .look-plate {
        position: absolute;
        padding: 0 3px;
        border-radius: 3px;
        font-size: 10.5px;
        line-height: 15px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
        pointer-events: none;
    }

    .look-plate.look-legend {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 5px;
        font-size: 11px;
        line-height: 18px;
    }

    .look-axis-in {
        position: absolute;
        inset: auto 3px 3px;
        height: 15px;
        pointer-events: none;
    }

    .look-axis-in > .look-plate {
        bottom: 0;
        transform: translateX(-50%);
    }

    .look-axis-in > .look-plate:first-child {
        transform: none;
    }

    .look-axis-in > .look-plate:last-child {
        transform: translateX(-100%);
    }
`)();
var lookTip = /* @__PURE__ */ (() => i`
    .look-tip {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        white-space: nowrap;
        pointer-events: none;
    }

    .look-tip[hidden] {
        display: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
function nothingToShow(icon, text, { middle = false, beside = false } = {}) {
  return message(`${middle ? "look-middle" : ""} ${middle && beside ? "look-beside" : ""}`.trim(), icon, text, []);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        /* The dialog itself takes the focus after a press on nothing in it, and a key then outlines all of it. */
        outline: none;
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const lowest = window.innerHeight - dialog.offsetHeight - DIALOG_EDGE_PX;
  dialog.style.top = `${Math.max(Math.min(box.top, lowest), DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/size.ts
var ROW = 56;
var ROW_GAP = 8;
var SIDES = 34;
var HEADER = 46;
var GAP = 12;
var CHART_REST = 42;
function overview(config) {
  const map = shows(config, "show_map");
  const sky = shows(config, "show_sky");
  const tonight = shows(config, "show_tonight");
  if (map) {
    return { least: tonight ? sky ? 278 : 190 : 206, most: 300 };
  }
  if (tonight) {
    return sky ? { least: 190, most: 230 } : { least: 78, most: 110 };
  }
  return sky ? { least: 92, most: 170 } : { least: 0, most: 0 };
}
function chartHeight(config) {
  return shows(config, "show_timeline") ? CHART_REST + (config.chart_rows ?? CHART_ROWS.preferred) * (ROW + ROW_GAP) : 0;
}
function leastHeight(config) {
  const parts = [HEADER, overview(config).least, chartHeight(config)].filter(Boolean);
  return SIDES + parts.reduce((sum, height) => sum + height, 0) + GAP * (parts.length - 1);
}
function rowsOf(config) {
  if (config.layout === "line") {
    return 1;
  }
  return Math.ceil((Math.max(config.height ?? 0, leastHeight(config)) + ROW_GAP) / (ROW + ROW_GAP));
}
function heightPx(config, inSections) {
  return config.height && !inSections && config.layout !== "line" ? Math.max(config.height, leastHeight(config)) : rowsOf(config) * (ROW + ROW_GAP) - ROW_GAP;
}
function overviewPx(config, height) {
  const { least, most } = overview(config);
  return Math.min(least + height - leastHeight(config), most);
}
function validChartRows(rows) {
  return rows === void 0 || rows === null || Number.isInteger(rows) && Number(rows) >= CHART_ROWS.least && Number(rows) <= CHART_ROWS.most;
}
function validHeight(height) {
  return height === void 0 || height === null || typeof height === "number" && Number.isFinite(height) && height > 0;
}
var REMOVED_OPTIONS = ["height_mode", "max_height", "row_step"];
function removedOptions(config) {
  return REMOVED_OPTIONS.filter((name) => name in config);
}

// src/styles.ts
var styles = [
  lookHeader,
  lookPills,
  lookPlot,
  lookTip,
  lookLine,
  lookDialog,
  lookMessage,
  i`
        :host {
            display: block;
            --aurora-unlikely: var(--state-icon-color, #44739e);
            --aurora-possible: var(--warning-color, #ffa600);
            --aurora-likely: var(--success-color, #43a047);
            --aurora-none: var(--disabled-text-color, #888);
            --aurora-sky: color-mix(in srgb, var(--secondary-text-color) 18%, var(--card-background-color, #fff));
        }

        ha-card {
            position: relative;
            /* ha-card's own transition covers every property, so a change in the card's height would slide. */
            transition: none;
            box-sizing: border-box;
            overflow: hidden;
            container: aurora / inline-size;
        }
        ha-card.dark {
            --aurora-sky: color-mix(in srgb, var(--primary-background-color) 60%, black);
        }

        .unlikely {
            --tone: var(--aurora-unlikely);
        }
        .possible {
            --tone: var(--aurora-possible);
        }
        .likely {
            --tone: var(--aurora-likely);
        }
        .none {
            --tone: var(--aurora-none);
        }

        .tinted > .card,
        .tinted > .look-line {
            --look-state: var(--tone);
        }

        /* The parts' heights and gaps are what size.ts adds up. */
        .card {
            --pad: 16px;
            box-sizing: border-box;
            height: 100%;
            padding: var(--pad);
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 12px;
        }
        /* A container query measures the card inside its border, so this is a card under 400 px. */
        @container aurora (max-width: 397px) {
            .card {
                --pad: 12px;
            }
            .card .tile {
                padding-inline: 8px;
            }
            .card .tile-value {
                font-size: 22px;
            }
            .card .tile-value.word {
                font-size: 16px;
            }
        }
        .card > * {
            flex: none;
            min-width: 0;
        }

        .cut {
            display: block;
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        button {
            font: inherit;
            color: inherit;
            cursor: pointer;
        }
        .look-line {
            cursor: pointer;
            -webkit-touch-callout: none;
            user-select: none;
        }
        button:focus-visible,
        .look-line:focus-visible,
        .plot:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        /* ---- The header ---- */

        .top {
            display: flex;
        }
        .head {
            flex: 1 1 auto;
            min-width: 0;
            height: 46px;
        }
        /* As high as a pill that chooses, as it takes a tap. */
        .pill {
            flex: none;
            padding: 3px 9px;
            border: 1px solid transparent;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            background: color-mix(in srgb, var(--tone) 15%, transparent);
        }

        .icon-button {
            flex: none;
            display: grid;
            place-items: center;
            padding: 0;
            border: 0;
            border-radius: 50%;
            background: none;
            color: var(--secondary-text-color);
            cursor: pointer;
            --mdc-icon-size: 20px;
            line-height: 0;
        }
        .close {
            width: 40px;
            height: 40px;
            margin: -4px -8px -4px 4px;
        }

        /* ---- The map, the sky and the tonight figures ---- */

        .overview {
            display: flex;
            align-items: stretch;
            gap: 16px;
        }
        .overview svg {
            display: block;
            flex: none;
        }
        .alone {
            position: relative;
            margin: auto;
        }
        .map {
            position: relative;
            flex: none;
        }
        .side {
            flex: 1 1 0;
            min-width: 0;
            max-width: 173px;
            margin-inline-start: auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }
        .tiles {
            flex: 1 1 0;
            align-self: stretch;
            min-width: 0;
            min-height: 0;
            display: grid;
            gap: 8px;
            grid-auto-rows: minmax(0, 1fr);
        }
        /* Equally wide where every text fits, otherwise the widest takes the room it needs. */
        .tiles.row {
            grid-auto-flow: column;
            grid-auto-columns: minmax(max-content, 1fr);
        }
        .tile {
            box-sizing: border-box;
            min-width: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            /* 6 px above and below, so three fit in a column under the sky. */
            padding: 6px 10px;
            border: 0;
            border-radius: 12px;
            text-align: start;
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            white-space: nowrap;
        }
        .tile-name,
        .tile-detail {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }
        .tile-line {
            display: flex;
            align-items: baseline;
            gap: 4px;
            line-height: 30px;
        }
        .tile-line .tile-detail {
            margin-inline-start: auto;
        }
        .tile-value {
            flex: none;
            font-size: 24px;
            line-height: 30px;
        }
        .tile-value.word {
            font-size: 18px;
        }

        svg text {
            font-family: inherit;
            font-size: 10.5px;
            fill: var(--secondary-text-color);
            text-anchor: middle;
        }
        .dome {
            fill: var(--aurora-sky);
            stroke: var(--divider-color);
        }
        .ring {
            fill: none;
            stroke: var(--secondary-text-color);
            stroke-dasharray: 2 3;
            opacity: 0.35;
        }
        .zenith {
            fill: var(--secondary-text-color);
        }
        .arc {
            fill: none;
            stroke: var(--tone);
            stroke-width: 7;
            stroke-linecap: round;
            opacity: 0.85;
        }
        .over {
            fill: var(--tone);
        }

        .land {
            fill: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--primary-text-color) 30%, transparent);
            stroke-width: 0.8;
        }
        .station {
            fill: var(--tone);
        }
        .place circle {
            fill: transparent;
            stroke: var(--primary-text-color);
            stroke-width: 1.5;
        }
        .place circle + circle {
            fill: var(--primary-text-color);
            stroke: none;
        }

        /* ---- The timeline ---- */

        .card > .timeline {
            flex: 1 0 auto;
            display: flex;
            flex-direction: column;
        }
        /* 24 px of its own and 8 px of the gap over it, so a button's hover stays off the plot. */
        .timeline-head {
            flex: none;
            display: flex;
            align-items: center;
            gap: 6px;
            height: 32px;
            margin-top: -8px;
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }
        .timeline-head .cut {
            flex: 1 1 auto;
        }
        .timeline-head b {
            font-weight: 500;
            color: var(--primary-text-color);
        }
        .play {
            width: 28px;
            height: 28px;
        }
        .timeline-head .play {
            margin-inline-end: -4px;
        }
        /* The sea south-east of Finland is empty of stations. */
        .map-play {
            position: absolute;
            right: 0;
            bottom: 0;
        }
        .plot {
            flex: 1 1 0;
            min-height: 64px;
            cursor: crosshair;
            /* A finger drawn sideways moves along the night, up and down it still scrolls the page. */
            touch-action: pan-y;
        }
        .plot svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
        }
        .plot line,
        .plot polyline {
            vector-effect: non-scaling-stroke;
        }
        .night {
            fill: var(--aurora-sky);
            opacity: 0.7;
        }
        .cloud {
            fill: var(--primary-text-color);
            opacity: 0.2;
        }
        .cloud.past {
            opacity: 0.1;
        }
        .limit {
            stroke: var(--secondary-text-color);
            stroke-dasharray: 4 3;
        }
        .area {
            fill: var(--aurora-likely);
            opacity: 0.16;
        }
        .activity {
            fill: none;
            stroke: var(--aurora-likely);
            stroke-width: 1.6;
        }
        .now {
            stroke: var(--primary-text-color);
            opacity: 0.6;
        }
        .hover {
            stroke: var(--secondary-text-color);
            opacity: 0.6;
        }
        .cursor {
            stroke: var(--primary-color);
            stroke-width: 1.5;
        }
        .peak {
            position: absolute;
            top: 0;
            height: 3px;
            background: var(--aurora-possible);
        }
        .plot .scale {
            left: 3px;
            transform: translateY(-50%);
        }
        .plot .look-legend {
            top: 6px;
            right: 3px;
        }
        .look-legend i {
            display: inline-block;
            width: 10px;
            height: 3px;
            margin-inline-end: 4px;
            vertical-align: middle;
            background: var(--aurora-likely);
        }
        .look-legend i.clouds {
            width: 8px;
            height: 8px;
            background: var(--secondary-text-color);
            opacity: 0.6;
        }
        .look-legend i.kp {
            background: var(--aurora-possible);
        }
        .axis {
            flex: none;
            position: relative;
            height: 18px;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }
        .axis span {
            position: absolute;
            transform: translateX(-50%);
            white-space: nowrap;
        }
        .axis span:first-child {
            transform: none;
        }
        .axis span:last-child {
            transform: translateX(-100%);
        }

        /* Over the pointer, to its right, or to its left on the card's right half so it stays inside the card. */
        .look-tip {
            transform: translate(10px, calc(-100% - 10px));
        }
        .look-tip.left {
            transform: translate(calc(-100% - 10px), calc(-100% - 10px));
        }
        .look-tip b {
            font-weight: 600;
        }

        /* A problem on the line. */
        ha-card > .look-message {
            height: 100%;
            padding: 0 12px;
        }

        /* ---- The line and the whole card over it ---- */

        .look-line:focus-visible {
            outline-offset: -2px;
            border-radius: var(--ha-card-border-radius, 12px);
        }
        /* As wide as the card and as high as the window lets it be. */
        .look-dialog {
            padding: 0;
            max-width: none;
            max-height: calc(100dvh - 16px);
            overflow: auto;
        }
        .look-dialog > * {
            flex: none;
            width: 100%;
        }
        /* The dialog is its card's frame. Set on the card, as the dialog's own background reads the same variable. */
        :host([in-dialog]) ha-card {
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        @media (hover: hover) {
            .icon-button:hover {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .look-line:hover,
            .tile:hover {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .pill:hover {
                border-color: var(--secondary-text-color);
            }
        }
    `
];

// src/aurora-finland-card.ts
var TICK_MS = 6e4;
var RETRY_MS = 6e4;
var REPLAY_MS = 4e3;
var REPLAY_FRAME_MS = 50;
var KEY_STEP_MS = 10 * 6e4;
var POINT_STEP_MS = 5 * 6e4;
var TAP_TIP_MS = 3e3;
var STATE_ICONS = { unlikely: "mdi:weather-night", possible: "mdi:aurora", likely: "mdi:aurora" };
var LEVELS = ["low", "increased", "moderate", "high", "very_high"];
var LINE_OPTIONS = ["layout", "height"];
var MAP = { west: 19.8, east: 32.2, south: 57.9, north: 70.3, narrowing: Math.cos(64 * Math.PI / 180), margin: 4 };
var SKY = { small: 80, map: 150, tiles: 170, narrowTiles: 130 };
var AuroraFinlandCard = class extends i4 {
  constructor() {
    super(...arguments);
    this.playing = false;
    this.tick = 0;
    this.narrow = false;
    this.lineFit = { rest: "words", label: true };
    this.historyFailed = false;
    this.retryAt = 0;
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measure());
    this.togglePlay = () => {
      if (this.playing) {
        this.stop();
        return;
      }
      const { start, end } = this.span();
      const step = Math.max(6e4, (end - start) * REPLAY_FRAME_MS / REPLAY_MS);
      this.cursor ?? (this.cursor = start);
      this.playing = true;
      this.player = setInterval(() => {
        const next = (this.cursor ?? start) + step;
        if (next >= end) {
          this.release();
        } else {
          this.cursor = next;
        }
      }, REPLAY_FRAME_MS);
    };
    /** The arrow keys move the moment held, from now back at first. */
    this.moveAlong = (event) => {
      const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (direction) {
        event.preventDefault();
        const { start, end } = this.span();
        this.hold(Math.max((this.cursor ?? end) + direction * KEY_STEP_MS, start));
      }
    };
    /** Back to now from a moment held. */
    this.release = () => {
      this.stop();
      this.cursor = void 0;
    };
    this.escape = (event) => {
      if (event.key === "Escape" && this.cursor !== void 0) {
        this.release();
      }
    };
    this.hideTip = (event) => {
      if (event.pointerType === "mouse") {
        this.tip = void 0;
      }
    };
    this.openWhole = () => {
      const dialog = this.renderRoot.querySelector(".look-dialog");
      if (!dialog || dialog.open || !this.config) {
        return;
      }
      const inner = document.createElement("aurora-finland-card");
      inner.toggleAttribute("in-dialog", true);
      inner.setConfig(Object.fromEntries(Object.entries(this.config).filter(([key]) => !LINE_OPTIONS.includes(key))));
      inner.hass = this.hass;
      this.inner = inner;
      dialog.replaceChildren(inner);
      dialog.showModal();
      this.follow();
      this.dialogResizes?.observe(dialog);
      window.addEventListener("resize", this.follow);
      window.addEventListener("scroll", this.follow, true);
      void inner.updateComplete.then(this.follow);
    };
    /** Keeps the dialog over the card through scrolls and resizes. */
    this.follow = () => {
      const dialog = this.renderRoot.querySelector("dialog[open]");
      const card = this.renderRoot.querySelector("ha-card");
      if (dialog && card) {
        placeDialog(dialog, card);
      }
    };
    this.dialogResizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(this.follow);
    this.wholeClosed = () => {
      this.stopFollowing();
      this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
      this.inner = void 0;
      this.renderRoot.querySelector(".look-line")?.focus();
    };
  }
  static getConfigElement() {
    return document.createElement("aurora-finland-card-editor");
  }
  /** Offers the first place there is when the card is added from the picker. */
  static getStubConfig(hass) {
    return { entity: hass ? visibilitySensors(hass)[0] ?? "" : "" };
  }
  setConfig(config) {
    const fail = (key, values) => {
      throw new Error(fill(translate(browserLanguage(), `error.${key}`), values));
    };
    if (config.entity != null && typeof config.entity !== "string") {
      fail("invalid_configuration");
    }
    if (config.icon != null && typeof config.icon !== "string") {
      fail("invalid_icon");
    }
    if (config.icon_color != null && typeof config.icon_color !== "boolean") {
      fail("invalid_icon_color");
    }
    const removed = removedOptions(config);
    if (removed.length) {
      fail("removed_options", { options: removed.join(", ") });
    }
    if (!LAYOUTS.includes(config.layout ?? "full")) {
      fail("invalid_layout");
    }
    if (!ICON_MODES.includes(config.icon_mode ?? "auto")) {
      fail("invalid_icon_mode");
    }
    if (!validChartRows(config.chart_rows)) {
      fail("invalid_chart_rows");
    }
    if (!validHeight(config.height)) {
      fail("invalid_height");
    }
    this.config = {
      ...config,
      entity: config.entity ?? "",
      icon: config.icon?.trim() || void 0,
      title: config.title === void 0 || config.title === null ? void 0 : String(config.title)
    };
  }
  // ---- The height ----
  /** In units of 50 px, for a masonry view. */
  getCardSize() {
    return Math.ceil(heightPx(this.config ?? {}, false) / 50);
  }
  /** The rows follow from the configuration, so a sections view's layout tab can't change them. */
  getGridOptions() {
    const rows = rowsOf(this.config ?? {});
    return { columns: 12, min_columns: this.isLine() ? 6 : 12, max_columns: 12, rows, min_rows: rows, max_rows: rows };
  }
  // ---- The card's life ----
  connectedCallback() {
    super.connectedCallback();
    this.tick++;
    this.ticker = setInterval(() => this.tick++, TICK_MS);
    window.addEventListener("keydown", this.escape);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.ticker);
    window.removeEventListener("keydown", this.escape);
    clearTimeout(this.tipTimer);
    this.tip = void 0;
    this.hovered = void 0;
    this.release();
    this.history = void 0;
    this.resizes?.disconnect();
    this.observed = void 0;
    this.stopFollowing();
    this.renderRoot.querySelector("dialog[open]")?.close();
  }
  shouldUpdate(changed) {
    if ([...changed.keys()].some((key) => key !== "hass") || !this.config || !this.hass) {
      return true;
    }
    const previous = changed.get("hass");
    if (!previous) {
      return true;
    }
    const sensors = this.sensors();
    const stations = [...sensors.stations.map((station) => station.entity), ...sensors.unplaced];
    const entities = [sensors.visibility, sensors.kp, sensors.clouds, ...stations];
    return entities.some((entity) => entity && previous.states[entity] !== this.hass?.states[entity]) || ["entities", "devices", "locale", "language", "themes"].some((key) => previous[key] !== this.hass?.[key]);
  }
  willUpdate(changed) {
    if (changed.has("hass") || changed.has("config") || changed.has("tick")) {
      this.readHistory();
      this.followLive();
    }
  }
  updated(changed) {
    if (this.inner && changed.has("hass")) {
      this.inner.hass = this.hass;
    }
    const card = this.renderRoot.querySelector("ha-card") ?? void 0;
    if (card !== this.observed && this.isConnected) {
      this.resizes?.disconnect();
      if (card) {
        this.resizes?.observe(card, { box: "border-box" });
      }
      this.observed = card;
    }
    this.measure();
  }
  measure() {
    if (this.isLine()) {
      const fit = measureLine(this.renderRoot, this.lineFit);
      if (fit.rest !== this.lineFit.rest) {
        this.lineFit = fit;
      }
      return;
    }
    const width = this.renderRoot.querySelector("ha-card")?.offsetWidth;
    if (width) {
      this.narrow = width < 400;
    }
  }
  isLine() {
    return this.config?.layout === "line";
  }
  // ---- Drawing ----
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    const { config } = this;
    const height = heightPx(config, this.layout === "grid");
    const classes = [this.hass.themes?.darkMode ? "dark" : "", config.icon_color === false ? "" : "tinted"].join(" ");
    const card = (content) => b2`<ha-card class=${classes} style="height: ${height}px">${content}</ha-card>`;
    if (!((this.hass.states[config.entity]?.state ?? "") in STATE_ICONS)) {
      return card(this.trouble());
    }
    const seen = this.seen();
    if (this.isLine()) {
      return b2`${card(this.line(seen))}
                <dialog
                    class="look-dialog"
                    aria-label=${this.heading() || this.text("card.title")}
                    @close=${this.wholeClosed}
                    @pointerdown=${closeBeside}
                    @click=${closeBeside}
                ></dialog>`;
    }
    const sensors = this.sensors();
    const now = Date.now();
    const night = nightWindow(now, zoneOf(this.hass));
    const overview2 = overviewPx(config, height);
    return card(
      b2`<div class="card ${seen.level}">
                    ${this.header(seen)}
                    ${overview2 ? b2`<div class="overview" style="height: ${overview2}px">
                                  ${this.overview(sensors, seen, night, overview2)}
                              </div>` : A}
                    ${shows(config, "show_timeline") ? this.timeline(sensors, night, now) : A}
                </div>
                ${this.tip ? b2`<div class="look-tip ${this.tip.left ? "left" : ""}" style="left: ${this.tip.x}px; top: ${this.tip.y}px">
                              <b>${this.tip.title}</b>${this.tip.lines.map((line) => b2`<div>${line}</div>`)}
                          </div>` : A}`
    );
  }
  /** The card without an estimate to show, with only its own icon and title over the reason. */
  trouble() {
    const { entity, title } = this.config;
    const icon = iconModeOf(this.config) === "custom" && this.config.icon;
    const beside = this.isLine();
    const message2 = this.reason(entity, beside);
    if (beside) {
      return message2;
    }
    const own = title?.trim();
    const header = icon || own ? b2`<div class="look-header">
                      ${icon ? b2`<div class="look-disc"><ha-icon .icon=${icon}></ha-icon></div>` : A}
                      ${own ? b2`<span class="look-title" title=${own}>${own}</span>` : A}
                  </div>` : A;
    return b2`<div class="card">${header} ${message2}</div>`;
  }
  reason(entity, beside) {
    const { states, entities } = this.hass;
    if (!entity) {
      return problem("setup", this.text("common.choose_entity"), { beside });
    }
    if (!states[entity]) {
      return problem("missing", this.text("common.no_entity"), { ids: [entity], beside });
    }
    return isVisibility(entities?.[entity]) ? problem("unavailable", this.text("common.unavailable"), { beside }) : problem("missing", this.text("common.wrong_entity"), { ids: [entity], beside });
  }
  /** The visibility now, or as it was at the moment held, where the history has it. */
  seen() {
    const entity = this.hass.states[this.config.entity];
    if (this.cursor === void 0) {
      return seenOf(entity.state, entity.attributes);
    }
    const then = rowAt(this.history?.visibility ?? [], this.cursor);
    return then && then.s in STATE_ICONS ? seenOf(then.s, then.a ?? {}) : { level: "none", view: "" };
  }
  header(seen) {
    const title = this.heading();
    const where = seen.level === "none" ? "" : seen.view === "north" && seen.elevation !== void 0 ? this.text("view.north", { elevation: String(Math.round(seen.elevation)) }) : this.text(seen.view === "overhead" ? "view.overhead" : "view.not_visible");
    const when = this.cursor === void 0 ? this.darkness("dark") : this.text("held.at", { time: this.clock(this.cursor) });
    const sub = [where, when].filter(Boolean).join(" \xB7 ");
    const level = this.text(seen.level === "none" ? "held.no_data" : `state.${seen.level}`);
    return b2`<div class="top">
            <div class="head">
                <div class="look-header">
                    ${this.disc(seen.level)}
                    <span class="look-title" title=${title}>${title}</span>
                    <button class="pill" @click=${() => this.moreInfo(this.config.entity)}>${level}</button>
                </div>
                <div class="look-sub cut" title=${sub}>${sub}</div>
            </div>
            ${this.hasAttribute("in-dialog") ? b2`<button
                          class="icon-button close"
                          title=${this.text("card.close")}
                          aria-label=${this.text("card.close")}
                          @click=${() => this.closest("dialog")?.close()}
                      >
                          <ha-icon icon="mdi:close"></ha-icon>
                      </button>` : A}
        </div>`;
  }
  disc(level) {
    const icon = iconModeOf(this.config) === "custom" ? this.config.icon : STATE_ICONS[level] ?? "mdi:help-circle-outline";
    return icon ? b2`<div class="look-disc"><ha-icon .icon=${icon}></ha-icon></div>` : A;
  }
  /** A title of only spaces is none. */
  heading() {
    return this.config?.title ? this.config.title.trim() : this.text("card.title");
  }
  /** The place's name, its device's, as the integration names the device after the place. */
  placeName() {
    const device = this.hass.devices?.[this.hass.entities?.[this.config.entity]?.device_id ?? ""];
    return device?.name_by_user || device?.name || String(this.hass.states[this.config.entity]?.attributes.friendly_name ?? "");
  }
  /** When it is dark, in the words of the header (`dark`) or the line (`line`). */
  darkness(texts) {
    const { dark, dark_start, dark_end } = this.hass.states[this.config.entity].attributes;
    const start = time(dark_start);
    const end = time(dark_end);
    if (dark === true) {
      return end === void 0 ? this.text(`${texts}.now`) : this.text(`${texts}.until`, { end: this.clock(end) });
    }
    return start === void 0 ? this.text(`${texts}.light`) : this.text(`${texts}.from`, { start: this.clock(start) });
  }
  moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  // ---- The map, the sky and the night's figures ----
  /** The map at the left with the sky over the figures at the right. Without the map the sky takes its place. */
  overview(sensors, seen, night, height) {
    const map = shows(this.config, "show_map");
    const sky = shows(this.config, "show_sky");
    const tonight = shows(this.config, "show_tonight");
    const alone = (drawing) => b2`<div class="alone">${drawing}</div>`;
    if (!tonight) {
      return b2`${map ? alone(this.map(sensors, height)) : A} ${sky ? alone(this.sky(seen, map ? SKY.map : height)) : A}`;
    }
    const figures = this.figures(sensors, night);
    if (!map && !sky) {
      return this.tiles(figures, true);
    }
    return b2`${map ? this.map(sensors, height) : alone(this.sky(seen, this.narrow ? SKY.narrowTiles : SKY.tiles))}
            <div class="side">${map && sky ? this.sky(seen, SKY.small) : A} ${this.tiles(figures, false)}</div>`;
  }
  /** The sky seen from below: the rim is the horizon, the centre straight up, north at the top. */
  sky({ level, view, elevation }, size) {
    const c4 = size / 2;
    const r6 = c4 - 12;
    const at = (angle) => r6 * (1 - angle / 90);
    let aurora = A;
    if (view === "north" && elevation !== void 0) {
      const radius = at(elevation);
      const x2 = radius * Math.sin(1.1);
      const y3 = c4 - radius * Math.cos(1.1);
      aurora = w`<path class="arc" d="M ${c4 - x2} ${y3} A ${radius} ${radius} 0 0 1 ${c4 + x2} ${y3}" />`;
    } else if (view === "overhead") {
      aurora = w`<g class="over" transform="rotate(-12 ${c4} ${c4})">
                <ellipse cx=${c4} cy=${c4 - r6 * 0.1} rx=${r6 * 0.85} ry=${r6 * 0.28} opacity="0.35" />
                <ellipse cx=${c4} cy=${c4 + r6 * 0.26} rx=${r6 * 0.7} ry=${r6 * 0.12} opacity="0.55" />
            </g>`;
    }
    const label = (key, dx, dy) => w`<text x=${c4 + dx * (r6 + 7)} y=${c4 + dy * (r6 + 7) + 3.7}>${this.text(`compass.${key}`)}</text>`;
    return b2`<svg class="sky ${level}" width=${size} height=${size} aria-hidden="true">
            <circle class="dome" cx=${c4} cy=${c4} r=${r6} />
            <circle class="ring" cx=${c4} cy=${c4} r=${at(30)} />
            <circle class="ring" cx=${c4} cy=${c4} r=${at(60)} />
            ${aurora}
            <circle class="zenith" cx=${c4} cy=${c4} r="2" />
            ${label("north", 0, -1)} ${label("south", 0, 1)} ${label("east", 1, 0)} ${label("west", -1, 0)}
        </svg>`;
  }
  /** The night's clouds and highest Kp, where the place has the sensors for them, and the next hour's activity. */
  figures(sensors, window2) {
    const visibility = this.hass.states[this.config.entity];
    const which = nightOver(Date.now(), window2, visibility) ? "next" : "tonight";
    const figures = [];
    if (sensors.clouds) {
      const clouds = this.hass.states[sensors.clouds];
      const mean = number(clouds?.state);
      const start = time(visibility.attributes.dark_start);
      const end = time(visibility.attributes.dark_end);
      const night = start !== void 0 && end !== void 0 ? { start, end } : void 0;
      const clearest = clearestInDark(cloudHours(void 0, clouds), night);
      const detail = clearest ? this.text("tonight.clearest", { least: String(Math.round(clearest.cover)), hour: formatHour(this.hass, clearest.at) }) : this.text("tonight.no_clearest");
      figures.push({
        entity: sensors.clouds,
        name: this.text(`tonight.clouds_${which}`),
        short: this.text("tonight.clouds"),
        value: mean === void 0 ? "\u2013" : `${Math.round(mean)} %`,
        detail,
        rowDetail: detail
      });
    }
    if (sensors.kp) {
      const kp = this.hass.states[sensors.kp];
      const value = number(kp?.state);
      const start = time(kp?.attributes.start);
      const end = time(kp?.attributes.end);
      const hours = value === void 0 || start === void 0 || end === void 0 ? void 0 : this.text("tonight.kp_hours", { start: formatHour(this.hass, start), end: formatHour(this.hass, end) });
      figures.push({
        entity: sensors.kp,
        name: this.text(`tonight.kp_${which}`),
        short: this.text("tonight.kp"),
        value: value === void 0 ? "\u2013" : formatNumber(this.hass, value, 2),
        detail: hours,
        rowDetail: hours ?? "\u2013"
      });
    }
    const level = String(visibility.attributes.next_hour_level ?? "");
    figures.push({
      entity: this.config.entity,
      name: this.text("tonight.next_hour_long"),
      short: this.text("tonight.next_hour"),
      value: LEVELS.includes(level) ? this.text(`level.${level}`) : "\u2013",
      word: true,
      rowDetail: this.text("tonight.at_most")
    });
    return figures;
  }
  tiles(figures, row) {
    return b2`<div class="tiles ${row ? "row" : ""}">
            ${figures.map((figure) => {
      const value = b2`<span class="tile-value ${figure.word ? "word" : ""}">${figure.value}</span>`;
      return b2`<button
                    class="tile"
                    title=${[figure.name, figure.value, figure.detail].filter(Boolean).join(" \xB7 ")}
                    @click=${() => this.moreInfo(figure.entity)}
                >
                    ${row ? b2`<span class="tile-name">${figure.short}</span>${value}<span class="tile-detail"
                                      >${figure.rowDetail}</span
                                  >` : b2`<span class="tile-name cut">${figure.name}</span>
                                  <span class="tile-line"
                                      >${value}
                                      ${figure.detail ? b2`<span class="tile-detail cut">${figure.detail}</span>` : A}</span
                                  >`}
                </button>`;
    })}
        </div>`;
  }
  /**
   * The stations, coloured by their R-index against their lower limit at the moment shown, and the place among them.
   * Without the timeline the night is replayed from here.
   */
  map(sensors, height) {
    const scale = (height - 2 * MAP.margin) / (MAP.north - MAP.south);
    const x2 = (longitude) => (longitude - MAP.west) * MAP.narrowing * scale;
    const y3 = (latitude) => MAP.margin + (MAP.north - latitude) * scale;
    const width = Math.ceil(x2(MAP.east));
    const outline = FINLAND.map(([longitude, latitude]) => `${x2(longitude).toFixed(1)},${y3(latitude).toFixed(1)}`).join(" ");
    return b2`<div class="map">
            <svg width=${width} height=${height} role="img" aria-label=${this.text("map.label")}>
                <polygon class="land" points=${outline} />
                ${sensors.stations.map((station) => this.station(station, x2, y3))} ${this.place(x2, y3)}
            </svg>
            ${shows(this.config, "show_timeline") ? A : this.playButton("map-play")}
        </div>`;
  }
  station(station, x2, y3) {
    const value = this.cursor === void 0 ? number(this.hass.states[station.entity]?.state) : valueAt(this.history?.stations[station.entity] ?? [], this.cursor);
    const ratio = value === void 0 ? 0 : value / station.lower;
    const text = value === void 0 ? this.text("map.no_reading") : this.text("map.station", { value: String(Math.round(value)), lower: String(station.lower) });
    const tip = (event) => this.showTip(event, station.name, [text]);
    return w`<circle class="station ${value === void 0 ? "none" : ratioClass(ratio)}" cx=${x2(station.longitude)}
            cy=${y3(station.latitude)} r=${3 + Math.min(ratio, 2) * 2.5} opacity=${value === void 0 ? 1 : 0.35 + Math.min(ratio, 1) * 0.55}
            @pointerenter=${tip} @pointerdown=${tip} @pointerleave=${this.hideTip} />`;
  }
  /** The place itself among the stations, with its activity at the moment shown. Left out when it is off the map. */
  place(x2, y3) {
    const { attributes } = this.hass.states[this.config.entity];
    const latitude = number(attributes.latitude);
    const longitude = number(attributes.longitude);
    if (latitude === void 0 || longitude === void 0) {
      return A;
    }
    if (longitude < MAP.west || longitude > MAP.east || latitude < MAP.south || latitude > MAP.north) {
      return A;
    }
    const ratio = this.cursor === void 0 ? number(attributes.ratio) : valueAt(this.history?.ratio ?? [], this.cursor);
    const lines = ratio === void 0 ? [] : [this.text("map.place", { percent: String(Math.round(ratio * 100)) })];
    const tip = (event) => this.showTip(event, this.placeName(), lines);
    return w`<g class="place" @pointerenter=${tip} @pointerdown=${tip} @pointerleave=${this.hideTip}>
            <circle cx=${x2(longitude)} cy=${y3(latitude)} r="5" /><circle cx=${x2(longitude)} cy=${y3(latitude)} r="1.6" />
        </g>`;
  }
  // ---- The timeline ----
  timeline(sensors, window2, now) {
    const { states } = this.hass;
    const visibility = states[this.config.entity];
    const x2 = (at) => 100 * (Math.min(Math.max(at, window2.start), window2.end) - window2.start) / (window2.end - window2.start);
    const points = (this.history?.ratio ?? []).filter((point) => point.at >= window2.start && point.at <= now);
    const top = Math.max(1.6, ...points.map((point) => point.value)) * 1.12;
    const y3 = (value) => 100 - 100 * value / top;
    const dark = darkIn([...this.history?.nights ?? [], ...nightsSeen(void 0, visibility)], window2);
    const clouds = shows(this.config, "show_clouds") && sensors.clouds ? cloudHours(this.history?.clouds, states[sensors.clouds]).filter((hour) => hour.at >= window2.start && hour.at < window2.end) : [];
    const kp = shows(this.config, "show_kp") && sensors.kp ? states[sensors.kp] : void 0;
    const peak = { start: time(kp?.attributes.start) ?? 0, end: time(kp?.attributes.end) ?? 0, value: number(kp?.state) };
    const peaks = peak.value !== void 0 && peak.end > window2.start && peak.start < window2.end;
    const slot = 100 * HOUR_MS / (window2.end - window2.start);
    const steps = points.flatMap((point, index) => {
      const next = points[index + 1]?.at ?? now;
      return [`${x2(point.at).toFixed(2)},${y3(point.value).toFixed(2)}`, `${x2(next).toFixed(2)},${y3(point.value).toFixed(2)}`];
    });
    const upright = (name2, at) => w`<line class=${name2} x1=${x2(at)} x2=${x2(at)} y1="0" y2="100" />`;
    const moment = (event) => {
      const box = event.currentTarget.getBoundingClientRect();
      const share = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
      const at = window2.start + share * (window2.end - window2.start);
      return Math.round(at / POINT_STEP_MS) * POINT_STEP_MS;
    };
    const move = (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const at = moment(event);
      if (at === this.hovered) {
        return;
      }
      this.hovered = at;
      const activity = at <= now ? valueAt(points, at) : void 0;
      const cover = clouds.find((hour) => at >= hour.at && at < hour.at + HOUR_MS)?.cover;
      this.showTip(event, this.text("tip.time", { time: this.clock(at) }), [
        ...activity === void 0 ? [] : [this.text("tip.activity", { percent: String(Math.round(activity * 100)) })],
        ...cover === void 0 ? [] : [this.text("tip.clouds", { percent: String(Math.round(cover)) })],
        ...peaks && at >= peak.start && at < peak.end ? [this.text("tip.kp", { value: formatNumber(this.hass, peak.value, 2) })] : []
      ]);
    };
    const leave = (event) => {
      this.hovered = void 0;
      this.hideTip(event);
    };
    const held = this.cursor === void 0 ? void 0 : valueAt(points, this.cursor);
    const name = this.cursor === void 0 ? this.text("timeline.title") : this.text("timeline.held", { percent: held === void 0 ? "\u2013" : String(Math.round(held * 100)) });
    const night = this.text(nightOver(now, window2, visibility) ? "timeline.last" : "timeline.tonight");
    const when = this.cursor === void 0 ? night : this.text("tip.time", { time: this.clock(this.cursor) });
    const message2 = points.length ? A : this.noActivity();
    return b2`<div class="timeline">
            <div class="timeline-head">
                <span class="cut" title="${when} · ${name}"><b>${when}</b> · ${name}</span>
                ${this.cursor !== void 0 && !this.playing ? b2`<button class="look-pill" @click=${this.release}>${this.text("timeline.now")}</button>` : A}
                ${shows(this.config, "show_map") ? this.playButton() : A}
            </div>
            <div
                class="look-plot plot"
                role="slider"
                tabindex="0"
                aria-label=${this.text("timeline.title")}
                aria-valuemin=${window2.start}
                aria-valuemax=${Math.min(now, window2.end)}
                aria-valuenow=${this.cursor ?? Math.min(now, window2.end)}
                aria-valuetext="${when} · ${name}"
                @pointermove=${move}
                @pointerleave=${leave}
                @click=${(event) => this.hold(moment(event))}
                @keydown=${this.moveAlong}
            >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    ${dark ? w`<rect class="night" x=${x2(dark.start)} width=${x2(dark.end) - x2(dark.start)} y="0" height="100" />` : A}
                    ${clouds.map((hour) => {
      const bar = hour.cover * 0.3;
      return w`<rect class="cloud ${hour.at + HOUR_MS <= now ? "past" : ""}" x=${x2(hour.at) + slot * 0.06}
                            width=${slot * 0.88} y=${100 - bar} height=${bar} />`;
    })}
                    ${message2 === A ? w`<line class="limit" x1="0" x2="100" y1=${y3(1)} y2=${y3(1)} />` : A}
                    ${steps.length ? w`<polygon class="area" points="${x2(points[0].at)},100 ${steps.join(" ")} ${x2(now)},100" />
                                <polyline class="activity" points=${steps.join(" ")} />` : A}
                    ${now < window2.end ? upright("now", now) : A}
                    ${this.hovered === void 0 ? A : upright("hover", this.hovered)}
                    ${this.cursor === void 0 ? A : upright("cursor", this.cursor)}
                </svg>
                ${peaks ? b2`<i class="peak" style="left: ${x2(peak.start)}%; width: ${x2(peak.end) - x2(peak.start)}%"></i>` : A}
                ${message2 === A ? b2`<span class="look-plate scale" style="top: ${y3(1)}%">100 %</span>` : message2}
                ${steps.length || clouds.length || peaks ? b2`<span class="look-plate look-legend">
                              ${steps.length ? b2`<span><i></i>${this.text("timeline.activity")}</span>` : A}
                              ${clouds.length ? b2`<span><i class="clouds"></i>${this.text("timeline.clouds")}</span>` : A}
                              ${peaks ? b2`<span><i class="kp"></i>${this.text("timeline.kp")}</span>` : A}
                          </span>` : A}
            </div>
            <div class="axis">${hoursOf(window2).map((at) => b2`<span style="left: ${x2(at)}%">${formatHour(this.hass, at)}</span>`)}</div>
        </div>`;
  }
  /** Why the timeline has no activity, once its history has been read or has failed to be. */
  noActivity() {
    const at = { middle: true, beside: (this.config.chart_rows ?? CHART_ROWS.preferred) === 1 };
    if (this.historyFailed) {
      return nothingToShow("mdi:cloud-off-outline", this.text("timeline.failed"), at);
    }
    return this.history?.read ? nothingToShow("mdi:chart-line", this.text("timeline.empty"), at) : A;
  }
  playButton(classes = "") {
    const label = this.text(this.playing ? "timeline.pause" : "timeline.play");
    return b2`<button class="icon-button play ${classes}" title=${label} aria-label=${label} @click=${this.togglePlay}>
            <ha-icon .icon=${this.playing ? "mdi:pause" : "mdi:play"}></ha-icon>
        </button>`;
  }
  /** The part of the night shown that has gone by. */
  span() {
    const { start, end } = nightWindow(Date.now(), zoneOf(this.hass));
    return { start, end: Math.min(Date.now(), end) };
  }
  /** Holds the card at a moment gone by. One still to come lets it go. */
  hold(at) {
    this.stop();
    this.cursor = at >= Date.now() ? void 0 : at;
  }
  /** Stops a replay where it is, so the card stays held at that moment. */
  stop() {
    clearInterval(this.player);
    this.player = void 0;
    this.playing = false;
  }
  /** A tip for a mouse follows it. A tapped one stays a while, as lifting the finger counts as leaving. */
  showTip(event, title, lines) {
    const card = this.renderRoot.querySelector("ha-card")?.getBoundingClientRect();
    if (!card) {
      return;
    }
    const x2 = event.clientX - card.left;
    this.tip = { title, lines, x: x2, y: event.clientY - card.top, left: x2 > card.width / 2 };
    clearTimeout(this.tipTimer);
    if (event.pointerType !== "mouse") {
      this.tipTimer = setTimeout(() => this.tip = void 0, TAP_TIP_MS);
    }
  }
  // ---- The line ----
  line(seen) {
    const main = this.text(`state.${seen.level}`);
    const north = seen.view === "north" && seen.elevation !== void 0;
    const elevation = String(Math.round(seen.elevation ?? 0));
    const rest = north ? { long: this.text("line.north", { elevation }), short: `${elevation}\xB0`, icon: "mdi:compass-outline" } : seen.view === "overhead" ? { long: this.text("line.overhead"), icon: "mdi:arrow-up" } : { long: this.darkness("line"), icon: "mdi:weather-night" };
    const label = [this.heading(), main, rest.long].filter(Boolean).join(", ");
    return b2`<div
            class="look-line look-line-inset look-fit-${this.lineFit.rest} ${seen.level}"
            role="button"
            tabindex="0"
            aria-haspopup="dialog"
            aria-label=${label}
            title=${label}
            @click=${this.openWhole}
            @keydown=${(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.openWhole();
      }
    }}
        >
            ${this.disc(seen.level)}
            <span class="look-line-main">${main}</span>
            ${lineRest([rest], this.lineFit)}
        </div>`;
  }
  stopFollowing() {
    this.dialogResizes?.disconnect();
    window.removeEventListener("resize", this.follow);
    window.removeEventListener("scroll", this.follow, true);
  }
  // ---- The sensors and their history ----
  /** The place's sensors, looked up again only when the registry or the card's sensor changes. */
  sensors() {
    const hass = this.hass;
    const from = (unplaced) => [
      hass.entities,
      hass.devices,
      this.config?.entity,
      ...unplaced.map((entity) => hass.states[entity])
    ];
    const known = this.found;
    if (known && from(known.sensors.unplaced).every((item, index) => item === known.from[index])) {
      return known.sensors;
    }
    const sensors = placeSensors(hass, this.config.entity);
    this.found = { from: from(sensors.unplaced), sensors };
    return sensors;
  }
  /** Reads the night's history once per window, sensor and map setting. Live states are added as they come. */
  readHistory() {
    const hass = this.hass;
    if (!hass?.callWS || !this.config || this.isLine() || Date.now() < this.retryAt) {
      return;
    }
    if (!shows(this.config, "show_map") && !shows(this.config, "show_timeline")) {
      return;
    }
    if (!isVisibility(hass.entities?.[this.config.entity])) {
      return;
    }
    const window2 = nightWindow(Date.now(), zoneOf(this.hass));
    const sensors = this.sensors();
    const stations = shows(this.config, "show_map") ? sensors.stations.map((station) => station.entity) : [];
    const clouds = shows(this.config, "show_timeline") && shows(this.config, "show_clouds") ? sensors.clouds : void 0;
    const key = `${window2.start}|${this.config.entity}|${clouds}|${stations.join(",")}`;
    if (this.history?.key === key) {
      return;
    }
    if (this.history && !this.history.key.startsWith(`${window2.start}|`)) {
      this.release();
    }
    this.history = { read: false, key, ratio: [], stations: {}, nights: [], clouds: [], visibility: [] };
    const start = new Date(window2.start).toISOString();
    const visibility = this.config.entity;
    const read2 = (message2) => hass.callWS({ type: "history/history_during_period", start_time: start, ...message2 });
    Promise.all([
      read2({
        entity_ids: clouds ? [visibility, clouds] : [visibility],
        minimal_response: false,
        no_attributes: false,
        significant_changes_only: false
      }),
      stations.length ? read2({
        entity_ids: stations,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false
      }) : Promise.resolve({})
    ]).then(
      ([ratio, states]) => {
        if (this.history?.key !== key) {
          return;
        }
        this.historyFailed = false;
        this.history = {
          read: true,
          key,
          ratio: ratioSeries(ratio[visibility], this.hass?.states[visibility]),
          nights: nightsSeen(ratio[visibility], this.hass?.states[visibility]),
          clouds: clouds ? ratio[clouds] ?? [] : [],
          visibility: ratio[visibility] ?? [],
          stations: Object.fromEntries(
            stations.map((entity) => [entity, stateSeries(states[entity], this.hass?.states[entity])])
          )
        };
      },
      (error) => {
        if (this.history?.key !== key) {
          return;
        }
        this.history = void 0;
        this.retryAt = Date.now() + RETRY_MS;
        if (!this.historyFailed) {
          console.warn("aurora-finland-card: couldn't read the night's history", error);
          this.historyFailed = true;
        }
      }
    );
  }
  /** Adds the sensors' new states to the history read, so the night keeps drawing without reading it again. */
  followLive() {
    const history = this.history;
    if (!history || !this.hass || !this.config) {
      return;
    }
    const add = (points, value, updated2) => {
      if (value !== void 0 && updated2 !== void 0 && (points.length === 0 || points[points.length - 1].at < updated2)) {
        points.push({ at: updated2, value });
      }
    };
    const visibility = this.hass.states[this.config.entity];
    const updated = time(visibility?.last_updated);
    add(history.ratio, number(visibility?.attributes.ratio), updated);
    const last = history.visibility[history.visibility.length - 1];
    if (visibility && updated !== void 0 && (!last || last.lu * 1e3 < updated)) {
      history.visibility.push({ s: visibility.state, a: visibility.attributes, lu: updated / 1e3 });
    }
    for (const [entity, points] of Object.entries(history.stations)) {
      const station = this.hass.states[entity];
      add(points, number(station?.state), time(station?.last_updated));
    }
  }
  // ---- Texts ----
  clock(at) {
    return formatClock(this.hass, at);
  }
  /** A text in the viewer's language, with `{name}` in it replaced, so a translation can put the value where it reads right. */
  text(key, values) {
    return fill(translate(languageOf(this.hass), key), values);
  }
};
AuroraFinlandCard.styles = styles;
__decorateClass([
  n4({ attribute: false })
], AuroraFinlandCard.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], AuroraFinlandCard.prototype, "layout", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "config", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "history", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "cursor", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "tip", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "hovered", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "playing", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "tick", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "narrow", 2);
__decorateClass([
  r5()
], AuroraFinlandCard.prototype, "lineFit", 2);
function fill(text, values = {}) {
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}
function seenOf(level, attributes) {
  return { level, view: String(attributes.view ?? ""), elevation: number(attributes.elevation) };
}
function ratioClass(ratio) {
  return ratio >= 1 ? "likely" : ratio >= 0.6 ? "possible" : "unlikely";
}
function hoursOf(window2) {
  const hours = [];
  for (let at = window2.start; at + 4 * HOUR_MS <= window2.end; at += 4 * HOUR_MS) {
    hours.push(at);
  }
  return [...hours, window2.end];
}
if (!customElements.get("aurora-finland-card")) {
  console.info(
    `%c  AURORA-FINLAND-CARD 
%c  ${CARD_VERSION}    `,
    "color: lightgreen; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray"
  );
  const registry = window;
  registry.customCards = registry.customCards ?? [];
  registry.customCards.push({
    type: "aurora-finland-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/aurora_finland#card",
    preview: true
  });
  customElements.define("aurora-finland-card", AuroraFinlandCard);
}
export {
  AuroraFinlandCard
};
