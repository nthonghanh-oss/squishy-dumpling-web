/* dc-lite: chạy các màn .dc.html như trang web độc lập (dùng Preact). */
(function () {
  var P = window.preact, h = P.h, render = P.render, Component = P.Component;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function value(str, scope) {
    var m = str.match(WHOLE);
    if (m) return lookup(m[1], scope);
    if (str.indexOf('{{') < 0) return str;
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function kids(node, scope) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) {
      var r = build(c, scope);
      if (r == null) continue;
      if (Array.isArray(r)) { for (var j = 0; j < r.length; j++) if (r[j] != null) out.push(r[j]); }
      else out.push(r);
    }
    return out;
  }
  function build(node, scope) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (!t.trim()) return null;
      return t.indexOf('{{') < 0 ? t : value(t, scope);
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'helmet' || tag === 'script') return null;
    if (tag === 'sc-if') return value(node.getAttribute('value') || '', scope) ? kids(node, scope) : null;
    if (tag === 'sc-for') {
      var list = value(node.getAttribute('list') || '', scope) || [], as = node.getAttribute('as') || 'item', res = [];
      for (var i = 0; i < list.length; i++) {
        var s = Object.create(scope); s[as] = list[i]; s.$index = i;
        var k = kids(node, s);
        for (var j = 0; j < k.length; j++) res.push(k[j]);
      }
      return res;
    }
    var props = {};
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name;
      if (name.indexOf('hint-') === 0 || name === 'data-dc-script') continue;
      var v = value(at.value, scope);
      if (name === 'disabled' || name === 'checked') { if (v === true || v === 'true' || v === '') props[name] = true; continue; }
      if (v === undefined || v === null || v === false) continue;
      props[name] = v;
    }
    return h.apply(null, [tag, props].concat(kids(node, scope)));
  }

  window.DCLogic = function () {};
  function boot() {
    var tpl = document.getElementById('dc-template').content;
    var code = document.getElementById('dc-logic').textContent;
    var Base = function (p) { Component.call(this, p); };
    Base.prototype = Object.create(Component.prototype);
    Base.prototype.constructor = Base;
    Base.prototype.render = function () { return h('div', { style: 'display: contents' }, kids(tpl, this.renderVals ? this.renderVals() : {})); };
    var Comp = new Function('DCLogic', code + '\nreturn Component;')(Base);
    render(h(Comp, {}), document.getElementById('dc-root'));
    fit();
  }
  function fit() {
    var st = document.getElementById('dc-stage'), w = +st.dataset.w, hh = +st.dataset.h;
    var k = Math.min(window.innerWidth / w, window.innerHeight / hh);
    if (k > 1.4) k = 1.4;
    st.style.transform = 'scale(' + k + ')';
    st.style.left = Math.max(0, (window.innerWidth - w * k) / 2) + 'px';
    st.style.top = Math.max(0, (window.innerHeight - hh * k) / 2) + 'px';
  }
  window.addEventListener('resize', fit);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
