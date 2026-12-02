"use strict";
const
    $d = document,
    $n = $d.querySelector.bind($d),
    $ns = $d.querySelectorAll.bind($d),
    $c = $d.createElement.bind($d),
    $h = $d.documentElement,
    _win_ = window,
    _info_ = _win_.localStorage,
    _rev_ = n => (_win_[n] = null),

    $ae = (pn, cn) => (!cn || !pn || !pn.appendChild || pn.appendChild(cn)),
    $ce = (n, ts = {}) => { const e = $c(n); for (const t in ts) e[t] = ts[t]; return e; },
    $de = (n) => (!n || !n.remove || n.remove()),

    $ael = (n, t, c) => (!t || !c || !n || !n.addEventListener || n.addEventListener(t, c)),
    $nts = (n) => n.outerHTML,

    $aec = (n, c) => (!c || !n || !n.classList || n.classList.add(c)),
    $dec = (n, c) => (!c || !n || !n.classList || n.classList.remove(c)),
    $tec = (n, c) => (!c || !n || !n.classList || n.classList.toggle(c)),
    _00 = (_rev_('LOGIN'), _rev_('SYS_THEME'), _rev_('USER_NAME'), _rev_('LAST_FILE'), _rev_('FILE_PATH')),
    detheme = (t) => (t === 'lightMode' ? 'darkMode' : 'lightMode'),

    reload = () => _win_.location.reload(),
    setName = (n) => (n && ($n('#name').innerHTML = (n.slice(0, 6) + (n.length < 6 ? '' : '...'))) && $dec($n('#users'), 'hidden'), n),
    init = () => (setName(_win_.USER_NAME = _info_.userName) && ($de($n('#login')), $dec($n('#main'), 'hidden'), $dec($n('#home'), 'hidden'), $dec($n('#logout'), 'hidden'), _info_.userName)),

    login = () => ((_info_.userName === 'guest' && (_info_.userName = '')), init() || initSignup()),
    initSignup = () => ($aec($n('#main'), 'hidden'), $dec($n('#login'), 'hidden')),
    signup = (g) => (g = $n('#userName').value, (g && (_info_.userName = g, login())) || (g === 'guest' && guest() || _win_.alert('使用者名稱不得為空!'))),
    logout = () => (_info_.userName = '', reload()),
    guest = () => (_info_.userName = 'guest', init()),

    sets = () => ($tec($n('#tool'), 'hidden')),

    theme = (l) => (l = (_info_.theme || (_info_.theme = 'lightMode')), ((_info_.theme === 'lightMode' && ($dec($n('#dark'), 'hidden'), $aec($n('#light'), 'hidden'), !0)) || ($aec($n('#dark'), 'hidden'), $dec($n('#light'), 'hidden'))), $dec($h, detheme(l)), $aec($h, l), l),
    toggle_theme = () => (_info_.theme = detheme(_info_.theme), theme()),
    // home = () => ,

    load_path = () => fetch('./files/path.json').then(response => response.json()).then(data => $ae($n('#file-tree'), load_file(_win_.FILE_PATH = data))).catch(e => e),
    load_file = (d) => ((d.type === 'file') && ($ce('button', { className: 'fileTag', innerText: d.title, ariaLabel: d.url, })) || $ce('div', { className: 'pathTag', innerHTML: $nts($ce('button', { className: 'fileTag', innerHTML: d.title, ariaLabel: 'path' })) + $nts($ce('div', { className: 'fileBox hidden', innerHTML: Array.from(d.index, _ => $nts(load_file(_))).join('') })) })),
    click_path = (e) => console.log(e.target.matches('.fileTag') && (e.target.ariaLabel === 'path' ? $tec(e.target.nextElementSibling, 'hidden') : '')),

    _01 = (_win_.LOGIN = !!login(), _win_.SYS_THEME = theme(), load_path(), $ael($n('#file-tree'), 'click', click_path));
