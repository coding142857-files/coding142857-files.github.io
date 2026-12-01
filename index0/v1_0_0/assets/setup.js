"use strict";
const $d = document,
    $n = $d.querySelector.bind($d),
    $c = $d.createElement.bind($d),
    $h = $d.documentElement,
    _win_ = window,
    _info_ = _win_.localStorage,
    _rev_ = n => (_win_[n] = null),
    $ae = (pn, cn) => {!cn || !pn || !pn.appendChild || pn.appendChild(cn); },
    $ce = (n, ts = {}) => { const e = $c(n); for (const t in ts) e[t] = ts[t]; return e; },
    $de = (n) => {!n || !n.remove || n.remove(); },
    $aec = (n, c) => {!c || !n || !n.classList || n.classList.add(c); },
    $dec = (n, c) => {!c || !n || !n.classList || n.classList.remove(c); };
_rev_('LOGIN'), _rev_('USERNAME');