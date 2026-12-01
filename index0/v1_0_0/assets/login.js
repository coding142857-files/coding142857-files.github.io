"use strict";
const init = () => (_info_.userName && ($de($n('#login'), $dec($n('#main'), 'hidden')), _info_.userName)),
    login = () => ((_info_.userName === 'guest' && (_info_.userName = '')), init() || initSignup()),
    initSignup = () => ($aec($n('#main'), 'hidden'), $dec($n('#login'), 'hidden')),
    signup = (g) => (g = $n('#userName').value, (g && (_info_.userName = g, login())) || (g === 'guest' && guest() || _win_.alert('使用者名稱不得為空!'))),
    guest = () => (_info_.userName = 'guest', init()),
    light = (l) => (l = (_info_.light || (_info_.light = 'lightMode')), $aec($h, l), l);
_win_.LOGIN = login(), _win_.SYS_LIGHT = light();