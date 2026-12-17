import List from './pages/List.js';
import Leaderboard from './pages/Leaderboard.js';
import Roulette from './pages/Roulette.js';
import Packs from './pages/Packs.js';
import Countryleaderboard from './pages/Countryleaderboard.js';
import Clanleaderboard from './pages/Clanleaderboard.js';

export default [
    { path: '/', component: List },
    { path: '/leaderboard', component: Leaderboard },
    { path: '/roulette', component: Roulette },
    { path: '/packs', component: Packs },
    { path: '/countryleaderboard', component: Countryleaderboard },
    { path: '/clanleaderboard', component: Clanleaderboard },
];
