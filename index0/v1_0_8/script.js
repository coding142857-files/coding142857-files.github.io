"use strict";
const
    $d = document, { abs } = Math,
    $n = $d.querySelector.bind($d), $ns = $d.querySelectorAll.bind($d), $c = $d.createElement.bind($d), $cp = (n, e) => (e = n.cloneNode(true), e.id = '', $rnc(e, 'svg-setup'), e),
    $h = $d.documentElement, _win_ = window, _info_ = _win_.localStorage, $p = e => e.preventDefault(), _var_ = (n, v) => (_win_[n] = v ?? null), _sp_ = _win_.speechSynthesis,
    _sen_ = (t, u) => (_sp_.cancel(), ((u = new SpeechSynthesisUtterance(t)).lang = 'en-US'), _sp_.speak(u)), _ri_ = (n) => Math.random() * n | 0,
    _al_ = _win_.alert, _cf_ = (t, tf, ff) => (_win_.confirm(t) ? (!tf || tf()) : (!ff || ff())), _aw_ = setTimeout, _ar_ = setInterval, _ts_ = (k, v) => set_info[_win_.INFO_TAG][k] = v, _tg_ = (k) => set_info[_win_.INFO_TAG][k],
    $an = (p, c) => p.appendChild(c), $cn = (n, ts = {}, e) => (e = $c(n), ((e, ts, t) => { for (t in ts) e[t] = ts[t]; })(e, ts), e), $rn = (n) => n.remove(),
    $ael = (n, t, c) => n.addEventListener(t, c), $rel = (n, t, c) => n.removeEventListener(t, c), $nts = (n) => n.outerHTML,
    $anc = (n, c) => n && n.classList.add(c), $rnc = (n, c) => n && n.classList.remove(c), $tnc = (n, c) => n && n.classList.toggle(c), $pa = (n, c, t) => ((void n.offsetWidth), $anc(n, c), _aw_(() => ($rnc(n, c)), t)),
    detheme = (t) => (t === 'lightMode' ? 'darkMode' : 'lightMode'),

    reload = () => _win_.location.reload(),
    setName = (n) => (n && ($n('#nameText').innerText = (n.slice(0, 6) + (n.length <= 6 ? '' : '...')), $n('#users').title = n) && $rnc($n('#users'), 'hidden'), n),
    init = () => (setName(_win_.USER_NAME = _info_.userName) && ($rn($n('#login')), $rnc($n('#main'), 'hidden'), $rnc($n('#home'), 'hidden'), $rnc($n('#logout'), 'hidden'), _info_.userName)),

    login = () => ((_info_.userName === 'Guest' && (_info_.userName = _win_.LAST_FILE = '')), init() || initSignup()),
    initSignup = () => ($anc($n('#main'), 'hidden'), $rnc($n('#login'), 'hidden')),
    signup = (g) => (g = $n('#userName').value, (/^[A-Za-z0-9_]+$/.test(g) && (_info_.userName = g, login()) || (g === 'Guest' && guest()) || (g && (_al_('使用者名稱僅限使用英文、數字及底線。'), $n('#userName').value = '', 1) || _al_('使用者名稱不得為空！\n- 僅限使用英文、數字及底線。')))),
    guest = () => (_info_.userName = 'Guest', init()),
    logout = () => _cf_('確認登出？\n- 注意！此操作不可復原。', () => (_info_.userName = '', _info_.lastFile = '', reload())),

    sets = () => ($tnc($n('#tool'), 'hidden')),
    theme = (l) => (l = (_info_.theme || (_info_.theme = 'lightMode')), ((_info_.theme === 'lightMode' && ($rnc($n('#dark'), 'hidden'), $anc($n('#light'), 'hidden'), !0)) || ($anc($n('#dark'), 'hidden'), $rnc($n('#light'), 'hidden'))), $rnc($h, detheme(l)), $anc($h, l), l),
    toggle_theme = () => (_info_.theme = detheme(_info_.theme), theme()),
    home = () => _cf_('確認回首頁？\n- 注意！訪客模式會登出。\n- 如果有登入本地帳戶，資料會儲存。', reload),

    load_path = () => fetch('./path.json').then(response => response.json()).then(data => ($an($n('#file-tree'), load_file(_win_.FILE_PATH = data)), reset_path())).catch(e => e),
    load_file = (d) => ((d.type === 'file') && ($cn('button', { className: 'fileTag', innerText: d.title, id: `file_${d.index}` })) || $cn('div', { className: 'pathTag', innerHTML: $nts($cn('button', { className: 'fileTag', innerHTML: d.title, ariaLabel: 'path' })) + $nts($cn('div', { className: 'fileBox hidden', innerHTML: Array.from(d.index, _ => $nts(load_file(_))).join('') })) })),
    reset_path = (e, i) => ($rn($n('#file-tree').querySelector('.fileTag')), $rnc($n('#file-tree').querySelector('.fileBox'), 'hidden'), (_win_.LAST_FILE && (e = $n(i = `#${_win_.CHOOSE_FILE = _win_.LAST_FILE}`), e.click(), $ns(`.fileBox:has(${i})`).forEach(_ => $rnc(_, 'hidden'))))),
    click_path = (e) => e.target.matches('.fileTag') && (e.target.ariaLabel === 'path' ? $tnc(e.target.nextElementSibling, 'hidden') : ($anc($n('#file-next'), 'can-click'), (_win_.CHOOSE_FILE && ($rnc($n(`#${_win_.CHOOSE_FILE}`), 'choose'))), (_win_.CHOOSE_FILE = e.target.id), ($anc($n(`#${_win_.CHOOSE_FILE}`), 'choose'))), 1),
    dblclick_path = (e) => (e.target.matches('.fileTag') && e.target.ariaLabel !== 'path') && (file_next()),
    file_next = () => ((_info_.lastFile = _win_.LAST_FILE = _win_.CHOOSE_FILE) ? ($anc($n('#box1'), 'hidden'), $rnc($n('#box2'), 'hidden'), load_index(`./files/${_win_.CHOOSE_FILE}.json`)) : _al_('請選擇章節！\n- 選中會以高亮顯示。')),

    load_index = (p) => fetch((console.log(p), p)).then(response => response.json()).then(data => _var_('FILE_INDEX', (set_index_title(data), set_index_types(data), data))).catch(e => (_al_('錯誤: ' + e.message), reload())),
    set_index_title = (d, c) => (c = d.title, $an($n('#type-list'), $cn('div', { innerText: d.title }))),
    set_index_types = (d, c) => (c = index_types[d.type], ((n, c, i) => { for (i in c) $an(n, $cn('button', { className: 'typeTag', innerText: c[i], id: `type_${i}` })) })($n('#type-list'), c)),
    click_index_types = (e) => e.target.matches('.typeTag') && ($anc($n('#type-next'), 'can-click'), (_win_.CHOOSE_TYPE && ($rnc($n(`#${_win_.CHOOSE_TYPE}`), 'choose'))), (_win_.CHOOSE_TYPE = e.target.id), ($anc($n(`#${_win_.CHOOSE_TYPE}`), 'choose')), 1),
    dblclick_index_types = (e) => e.target.matches('.typeTag') && (type_next()),
    type_next = () => (_win_.CHOOSE_TYPE ? ($anc($n('#box2'), 'hidden'), $rnc($n('#box3'), 'hidden'), load_info(`${_win_.FILE_INDEX.type}_${_win_.CHOOSE_TYPE}`)) : _al_('請選擇類型！\n- 選中會以高亮顯示。')),

    index_types = {
        '01': {
            '01': '單詞卡',
            '02': '選擇題 - 開發中',
        }
    },
    set_info = {
        '01_type_01': {
            reset: () => (_tg_('init')(), $ael(_win_, 'keydown', _tg_('fk')), $ael(_win_, 'touchstart', _tg_('fs')), $ael(_win_, 'touchend', _tg_('fe')), $an($n('#box3'), $cn('div', { id: 'type-01-01', innerHTML: $nts($cn('button', { id: 'main-block', innerText: '' })) + $nts($cn('div', { id: 'tool-block', className: 'rowBox', innerHTML: $nts($cn('button', { id: 'left-btn', className: 'svg-btn hidden-block', innerHTML: $nts($cp($n('#left-signed'))) })) + $nts($cn('button', { id: 'count-btn', className: 'no-select' })) + $nts($cn('button', { id: 'right-btn', className: 'svg-btn', innerHTML: $nts($cp($n('#right-signed'))) })) })) })), $ael($n('#main-block'), 'click', _tg_('f0')), $ael($n('#right-btn'), 'click', _tg_('f1')), $ael($n('#left-btn'), 'click', _tg_('f2')), _tg_('update')()),
            init: () => (_ts_('index', 0), _ts_('type', !0), _ts_('isTurn', !1)),
            unload: () => ($rel(_win_, 'keydown', _tg_('fk')), $rel(_win_, 'touchstart', _tg_('fs')), $rel(_win_, 'touchend', _tg_('fe')), $rn($n(`#type-01-01`))),
            update: () => ($n('#main-block').innerText = (_tg_('type') ? _win_.FILE_INDEX.index0 : _win_.FILE_INDEX.index1)[_tg_('index')].replaceAll('；', '； '), $n('#count-btn').innerText = `${_tg_('index') + 1} / ${_win_.FILE_INDEX.count}`),
            fk: e => (console.log(e), (e.key === ' ') && _tg_('f0')(), (e.key === 'ArrowRight') && _tg_('f1')(), (e.key === 'ArrowLeft') && _tg_('f2')()),
            fs: e => (_ts_('tsx', e.touches[0].clientX), _ts_('tsy', e.touches[0].clientY)),
            fe: (e, dx, dy) => (dx = e.changedTouches[0].clientX - _tg_('tsx'), dy = e.changedTouches[0].clientY - _tg_('tsy'), (abs(dx) > abs(dy) && abs(dx) > 50) && (dx > 0 ? _tg_('f2')() : _tg_('f1')())),
            f0: () => (_tg_('isTurn') || (_ts_('isTurn', !0), $pa($n('#main-block'), 'turn', 200), _aw_(() => (_ts_('type', !_tg_('type')), _tg_('update')()), 100), _aw_(() => _ts_('isTurn', !1), 200))),
            f1: () => (_tg_('isTurn') || (_tg_('index') < _win_.FILE_INDEX.count - 1) && (_ts_('isTurn', !0), _ts_('index', _tg_('index') + 1), _ts_('type', !0), _tg_('update')(), $pa($n('#main-block'), 'turn-left', 200), $rnc($n('#left-btn'), 'hidden-block'), _aw_(() => _ts_('isTurn', !1), 200), _tg_('index') === _win_.FILE_INDEX.count - 1 && $anc($n('#right-btn'), 'hidden-block'))),
            f2: () => (_tg_('isTurn') || (_tg_('index') > 0) && (_ts_('isTurn', !0), _ts_('index', _tg_('index') - 1), _ts_('type', !0), _tg_('update')(), $pa($n('#main-block'), 'turn-right', 200), $rnc($n('#right-btn'), 'hidden-block'), _aw_(() => _ts_('isTurn', !1), 200), _tg_('index') === 0 && $anc($n('#left-btn'), 'hidden-block'))),
        },
        '01_type_02': {
            reset: () => (_tg_('init')(), $an($n('#box3'), $cn('div', { id: 'type-01-02', className: 'colBox', innerHTML: $nts($cn('button', { id: 'title-block', className: 'no-select', innerText: 'something' })) + $nts($cn('div', { className: 'hr' })) + $nts($cn('div', { id: 'inner-block', className: 'colBox', innerHTML: Array.from({ length: 4 }, (_, k) => _tg_('sn')(k + 1)).join('') })) }))),
            init: () => (_ts_('index', Array.from({ length: _win_.FILE_INDEX.count }, (_, k) => k)), _tg_('index').forEach((_, k, a, i) => (i = _ri_(a.length), [a[k], a[i]] = [a[i], a[k]]))),
            unload: () => $rn($n(`#type-01-02`)),
            update: () => 1,
            sn: (i) => $nts($cn('button', { id: `context-${i}`, className: 'context', innerText: '****' + i + '****' })),
            cr: () => _ts_('ci', _tg_('ci') + 1),
            er: () => 1
        }
    },
    load_info = (t) => ($ael(_win_, 'beforeunload', $p), $n('#index-title').innerText = _win_.FILE_INDEX.title, $n('#type-list').innerHTML = '', $anc($n('#menu'), 'hidden'), $rnc($n('#index-home'), 'hidden'), set_info[_win_.INFO_TAG = t].reset()),
    exit = () => _cf_('確認離開？', () => ($rel(_win_, 'beforeunload', $p), _tg_('unload')(), $n('#index-title').innerText = '', $rnc($n('#box1'), 'hidden'), $rnc($n('#menu'), 'hidden'), $anc($n('#index-home'), 'hidden'))),

    func = (() => (
        (_info_.isReset || (_info_.isReset = true, _info_.userName = _info_.lastFile = '', _info_.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'darkMode' : 'lightMode')),
        _var_('LOGIN'), _var_('SYS_THEME'), _var_('USER_NAME'), _var_('LAST_FILE', _info_.lastFile),
        _var_('FILE_PATH'), _var_('CHOOSE_FILE'), _var_('CHOOSE_TYPE'), _var_('CLOSE', true), _var_('INFO_TAG'),
        _win_.LOGIN = !!login(), _win_.SYS_THEME = theme(), load_path(), $ael(_win_, 'keydown', e => e.key === 'Tab' && e.preventDefault()),
        $ael(_win_, 'mousedown', e => e.target.closest('button') && e.preventDefault()),
        $ael($n('#file-tree'), 'click', click_path), $ael($n('#file-tree'), 'dblclick', e => (e.target.matches('.fileTag') && e.target.ariaLabel !== 'path' && file_next())),
        $ael($n('#type-list'), 'click', click_index_types), $ael($n('#type-list'), 'dblclick', e => (e.target.matches('.typeTag') && type_next())),
        $ael($d, 'contextmenu', $p), $ael($d, 'copy', $p), $ael($d, 'cut', $p), $ael($d, 'dragstart', $p), $ael($d, 'selectstart', $p)
    ))();