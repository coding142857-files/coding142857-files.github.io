"use strict";
const
    $d = document,
    $n = $d.querySelector.bind($d),
    $ns = $d.querySelectorAll.bind($d),
    $c = $d.createElement.bind($d),
    $h = $d.documentElement,
    _win_ = window,
    _info_ = _win_.localStorage,
    _var_ = (n, v) => (_win_[n] = v || null),
    _cf_ = (t, tf, ff) => (_win_.confirm(t) ? (!tf || tf()) : (!ff || ff())),
    _al_ = _win_.alert,

    $ae = (pn, cn) => pn.appendChild(cn),
    $ce = (n, ts = {}) => { const e = $c(n); for (const t in ts) e[t] = ts[t]; return e; },
    $de = (n) => n.remove(),

    $ael = (n, t, c) => n.addEventListener(t, c),
    $nts = (n) => n.outerHTML,

    $aec = (n, c) => n.classList.add(c),
    $dec = (n, c) => n.classList.remove(c),
    $tec = (n, c) => n.classList.toggle(c),

    _00 = (_var_('LOGIN'), _var_('SYS_THEME'), _var_('USER_NAME'), _var_('LAST_FILE'), _var_('FILE_PATH'), _var_('CHOOSE_FILE')),

    detheme = (t) => (t === 'lightMode' ? 'darkMode' : 'lightMode'),

    reload = () => _win_.location.reload(),
    setName = (n) => (n && ($n('#nameText').innerText = (n.slice(0, 6) + (n.length < 6 ? '' : '...'))) && $dec($n('#users'), 'hidden'), n),
    init = () => (setName(_win_.USER_NAME = _info_.userName) && ($de($n('#login')), $dec($n('#main'), 'hidden'), $dec($n('#home'), 'hidden'), $dec($n('#logout'), 'hidden'), _info_.userName)),

    login = () => ((_info_.userName === 'guest' && (_info_.userName = '')), init() || initSignup()),
    initSignup = () => ($aec($n('#main'), 'hidden'), $dec($n('#login'), 'hidden')),
    signup = (g) => (g = $n('#userName').value = $n('#userName').value.trim(), (g && (_info_.userName = g, login())) || (g === 'guest' && guest() || _al_('使用者名稱不得為空！\n- 可以使用中文、英文、數字。'))),
    logout = () => _cf_('確認登出？\n- 注意！此操作不可復原。', () => (_info_.userName = '', reload())),
    guest = () => (_info_.userName = 'guest', init()),

    sets = () => ($tec($n('#tool'), 'hidden')),
    theme = (l) => (l = (_info_.theme || (_info_.theme = 'lightMode')), ((_info_.theme === 'lightMode' && ($dec($n('#dark'), 'hidden'), $aec($n('#light'), 'hidden'), !0)) || ($aec($n('#dark'), 'hidden'), $dec($n('#light'), 'hidden'))), $dec($h, detheme(l)), $aec($h, l), l),
    toggle_theme = () => (_info_.theme = detheme(_info_.theme), theme()),
    home = () => _cf_('確認回首頁？\n- 注意！訪客模式會登出。\n- 如果有登入本地帳戶，資料會儲存。', reload),

    load_path = () => fetch('./files/path.json').then(response => response.json()).then(data => $ae($n('#file-tree'), load_file(_win_.FILE_PATH = data))).catch(e => e),
    load_file = (d) => ((d.type === 'file') && ($ce('button', { className: 'fileTag', innerText: d.title, id: `file_${d.index}` })) || $ce('div', { className: 'pathTag', innerHTML: $nts($ce('button', { className: 'fileTag', innerHTML: d.title, ariaLabel: 'path' })) + $nts($ce('div', { className: 'fileBox hidden', innerHTML: Array.from(d.index, _ => $nts(load_file(_))).join('') })) })),
    click_path = (e) => e.target.matches('.fileTag') && (e.target.ariaLabel === 'path' ? $tec(e.target.nextElementSibling, 'hidden') : ($aec($n('#file-next'), 'can-click'), (_win_.CHOOSE_FILE && ($dec($n(`#${_win_.CHOOSE_FILE}`), 'choose'))), (_win_.CHOOSE_FILE = e.target.id), ($aec($n(`#${_win_.CHOOSE_FILE}`), 'choose')))),
    next_file = () => (_win_.CHOOSE_FILE ? ($aec($n('#box1'), 'hidden'), load_index(`./files/index/${_win_.CHOOSE_FILE}.json`)) : _al_('請選擇章節！\n- 選中會以高亮顯示。')),

    load_index = (p) => fetch(p).then(response => response.json()).then(data => _var_('FILE_INDEX', (set_index_types(data.type), data))).catch(e => _al_('File Error: ' + e)),

    _01 = (_win_.LOGIN = !!login(), _win_.SYS_THEME = theme(), load_path(), $ael($n('#file-tree'), 'click', click_path)),

    set_index_types = (t, ts) => (ts = (t === '01' ? { '01': '類型 01', '02': '類型 02' } : {}), _al_(JSON.stringify(ts))),
    get_index_title = () => _al_(_win_.FILE_INDEX.title),

    _02 = null,

    run_info = {
        '00': () => { }
    }
    ;
