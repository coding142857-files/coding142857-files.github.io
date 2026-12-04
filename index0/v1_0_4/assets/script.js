"use strict";
const
    $d = document,
    $n = $d.querySelector.bind($d),
    $ns = $d.querySelectorAll.bind($d),
    $c = $d.createElement.bind($d),
    $h = $d.documentElement, _win_ = window, _info_ = _win_.localStorage,
    $p = e => e.preventDefault(),
    _var_ = (n, v) => (_win_[n] = v ?? null), _al_ = _win_.alert,
    _cf_ = (t, tf, ff) => (_win_.confirm(t) ? (!tf || tf()) : (!ff || ff())),

    $ae = (pn, cn) => pn.appendChild(cn),
    $ce = (n, ts = {}) => { const e = $c(n); for (const t in ts) e[t] = ts[t]; return e; },
    $de = (n) => n.remove(),

    $ael = (n, t, c) => n.addEventListener(t, c),
    $nts = (n) => n.outerHTML,

    $aec = (n, c) => n.classList.add(c),
    $dec = (n, c) => n.classList.remove(c),
    $tec = (n, c) => n.classList.toggle(c),

    detheme = (t) => (t === 'lightMode' ? 'darkMode' : 'lightMode'),

    reload = () => _win_.location.reload(),
    setName = (n) => (n && ($n('#nameText').innerText = (n.slice(0, 6) + (n.length < 6 ? '' : '...')), $n('#users').title = n) && $dec($n('#users'), 'hidden'), n),
    init = () => (setName(_win_.USER_NAME = _info_.userName) && ($de($n('#login')), $dec($n('#main'), 'hidden'), $dec($n('#home'), 'hidden'), $dec($n('#logout'), 'hidden'), _info_.userName)),

    login = () => ((_info_.userName === 'Guest' && (_info_.userName = _win_.LAST_FILE = '')), init() || initSignup()),
    initSignup = () => ($aec($n('#main'), 'hidden'), $dec($n('#login'), 'hidden')),
    signup = (g) => (g = $n('#userName').value = $n('#userName').value.trim(), (g && (_info_.userName = g, login())) || (g === 'Guest' && guest() || _al_('使用者名稱不得為空！\n- 可以使用中文、英文、數字。'))),
    guest = () => (_info_.userName = 'Guest', init()),
    logout = () => _cf_('確認登出？\n- 注意！此操作不可復原。', () => (_info_.userName = '', _info_.lastFile = '', reload())),

    sets = () => ($tec($n('#tool'), 'hidden')),
    theme = (l) => (l = (_info_.theme || (_info_.theme = 'lightMode')), ((_info_.theme === 'lightMode' && ($dec($n('#dark'), 'hidden'), $aec($n('#light'), 'hidden'), !0)) || ($aec($n('#dark'), 'hidden'), $dec($n('#light'), 'hidden'))), $dec($h, detheme(l)), $aec($h, l), l),
    toggle_theme = () => (_info_.theme = detheme(_info_.theme), theme()),
    home = () => _cf_('確認回首頁？\n- 注意！訪客模式會登出。\n- 如果有登入本地帳戶，資料會儲存。', reload),

    load_path = () => fetch('./files/path.json').then(response => response.json()).then(data => ($ae($n('#file-tree'), load_file(_win_.FILE_PATH = data)), reset_path())).catch(e => e),
    load_file = (d) => ((d.type === 'file') && ($ce('button', { className: 'fileTag', innerText: d.title, id: `file_${d.index}` })) || $ce('div', { className: 'pathTag', innerHTML: $nts($ce('button', { className: 'fileTag', innerHTML: d.title, ariaLabel: 'path' })) + $nts($ce('div', { className: 'fileBox hidden', innerHTML: Array.from(d.index, _ => $nts(load_file(_))).join('') })) })),
    reset_path = (e, i) => ($de($n('#file-tree').querySelector('.fileTag')), $dec($n('#file-tree').querySelector('.fileBox'), 'hidden'), (_win_.LAST_FILE && (e = $n(i = `#${_win_.CHOOSE_FILE = _win_.LAST_FILE}`), e.click(), $ns(`.fileBox:has(${i})`).forEach(_ => $dec(_, 'hidden'))))),
    click_path = (e) => e.target.matches('.fileTag') && (e.target.ariaLabel === 'path' ? $tec(e.target.nextElementSibling, 'hidden') : ($aec($n('#file-next'), 'can-click'), (_win_.CHOOSE_FILE && ($dec($n(`#${_win_.CHOOSE_FILE}`), 'choose'))), (_win_.CHOOSE_FILE = e.target.id), ($aec($n(`#${_win_.CHOOSE_FILE}`), 'choose')))),
    dblclick_path = (e) => (e.target.matches('.fileTag') && e.target.ariaLabel !== 'path') && (file_next()),
    file_next = () => ((_info_.lastFile = _win_.LAST_FILE = _win_.CHOOSE_FILE) ? ($aec($n('#box1'), 'hidden'), $dec($n('#box2'), 'hidden'), load_index(`./files/index/${_win_.CHOOSE_FILE}.json`)) : _al_('請選擇章節！\n- 選中會以高亮顯示。')),

    load_index = (p) => fetch(p).then(response => response.json()).then(data => _var_('FILE_INDEX', (set_index_title(data), set_index_types(data), data))).catch(e => (_al_('錯誤: ' + e.message), reload())),
    set_index_title = (d, c) => (c = d.title, $ae($n('#type-list'), $ce('div', { innerText: d.title }))),
    set_index_types = (d, c) => (c = (d.type === '01' ? { '01': '類型 01', '02': '類型 02' } : {}), ((n, c, i) => { for (i in c) $ae(n, $ce('button', { className: 'typeTag', innerText: c[i], id: `type_${i}` })) })($n('#type-list'), c)),
    click_index_types = (e) => e.target.matches('.typeTag') && ($aec($n('#type-next'), 'can-click'), (_win_.CHOOSE_TYPE && ($dec($n(`#${_win_.CHOOSE_TYPE}`), 'choose'))), (_win_.CHOOSE_TYPE = e.target.id), ($aec($n(`#${_win_.CHOOSE_TYPE}`), 'choose'))),
    type_next = () => (_win_.CHOOSE_TYPE ? ($aec($n('#box2'), 'hidden'), $dec($n('#box3'), 'hidden'), load_info(`${_win_.FILE_INDEX.type}_${_win_.CHOOSE_TYPE}`)) : _al_('請選擇類型！\n- 選中會以高亮顯示。')),

    set_info = {
        '01_type_01': (d) => {
            $n('#box3').classList.add('colBox');
            $n('#box3').classList.add('outBox');
            for (let i = 0; i < d.count; i++) {
                $ae($n('#box3'), $ce('div', { id: 'box3-' + i, className: 'rowBox' }));
                $ae($n('#box3-' + i), $ce('div', { innerText: d.index0[i] + ' -' }));
                $ae($n('#box3-' + i), $ce('div', { innerText: '> ' + d.index1[i] }));
            }
        }
    },
    load_info = (t) => set_info[t](_win_.FILE_INDEX),

    func = (() => (
        (_info_.isReset || (_info_.isReset = true, _info_.userName = _info_.lastFile = '', _info_.theme = 'lightMode')),
        _var_('LOGIN'), _var_('SYS_THEME'), _var_('USER_NAME'), _var_('LAST_FILE', _info_.lastFile),
        _var_('FILE_PATH'), _var_('CHOOSE_FILE'), _var_('CHOOSE_TYPE'), _var_('CLOSE', true),
        _win_.LOGIN = !!login(), _win_.SYS_THEME = theme(), load_path(),
        $ael($n('#file-tree'), 'click', click_path),
        $ael($n('#file-tree'), 'dblclick', dblclick_path),
        $ael($n('#type-list'), 'click', click_index_types),
        $ael($n('#type-list'), 'dblclick', type_next),
        $ael($d, 'contextmenu', $p), $ael($d, 'copy', $p), $ael($d, 'cut', $p), $ael($d, 'dragstart', $p), $ael($d, 'selectstart', $p)
    ))()
    ;
