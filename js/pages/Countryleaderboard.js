import { fetchList } from "../content.js";

import Spinner from "../components/Spinner.js";

export default {
    components: { Spinner },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="country-container">
          <div class="page-countryleaderboard">\
              <table class="one">
                    <tr>
                        <td>
                            <h3>#1</h3>
                            <h3>Netherlands [🇳🇱]</h3>
                        </td>
                        <td>
                            <h3>#2</h3>
                            <h3>Australia [🇦🇺]</h3>
                        </td>
                        <td>
                            <h3>#3</h3>
                            <h3>Ukraine [🇺🇦]</h3>
                        </td>
                        <td>
                            <h3>#4</h3>
                            <h3>USA [🇺🇸]</h3>
                        </td>
                        <td>
                            <h3>#5</h3>
                            <h3>Ireland [🇮🇪]</h3>
                        </td>
                        <td>
                            <h3>#6</h3>
                            <h3>Japan [🇯🇵]</h3>
                        </td>
                        <td>
                            <h3>#7</h3>
                            <h3>Egypt [🇪🇬]</h3>
                        </td>
                        <td>
                            <h3>#8</h3>
                            <h3>Malaysia [🇲🇾]</h3>
                        </td>
                        <td>
                            <h3>#9</h3>
                            <h3>Sweden [🇸🇪]</h3>
                        </td>
                        <td>
                            <h3>#10</h3>
                            <h3>Czechia [🇨🇿]</h3>
                        </td>
                    </tr>
                </table>
            </div>
          <div class="australia-container">
              <div class="netherlands">
                        <h4>78 Demons Beaten</h4>
                        <h4>7721 Points</h4>
                        <h4><a href="https://medal.tv/games/geometry-dash/clips/nmZCr1DMLwsLLyrAK?invite=cr-MSw2VUwsODE1Njc4OTQz" target="_blank">#1 My Inner Hatred</a></h4>
                        <h4>1 Member</h4>
                    </div>
            <div class="australia">
                        <h4>64 Demons Beaten</h4>
                        <h4>5861 Points</h4>
                        <h4>#2 anger</h4>
                        <h4>2 Members</h4>
                    </div>
                    <div class="ukraine">
                        <h4>37 Demons Beaten</h4>
                        <h4>3133 Points</h4>
                        <h4>#8 OVERTIME</h4>
                        <h4>1 Member</h4>
                    </div>
                <div class="usa">
                        <h4>21 Demons Beaten</h4>
                        <h4>1727 Points</h4>
                        <h4>#9 seth never clear</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="ireland">
                        <h4>16 Demons Beaten</h4>
                        <h4>1311 Points</h4>
                        <h4>#18 Quiet Silhouette</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="japan">
                        <h4>17 Demons Beaten</h4>
                        <h4>1195 Points</h4>
                        <h4>#39 Ichorbath</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="egypt">
                        <h4>14 Demons Beaten</h4>
                        <h4>968 Points</h4>
                        <h4>#41 Asta Circles</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="malaysia">
                        <h4>6 Demons Beaten</h4>
                        <h4>471 Points</h4>
                        <h4>#29 Nuclear wave</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="sweden">
                        <h4>3 Demons Beaten</h4>
                        <h4>223 Points</h4>
                        <h4>#51 Deadlocked</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="czechia">
                        <h4>3 Demons Beaten</h4>
                        <h4>219 Points</h4>
                        <h4>#32 migraine</h4>
                        <h4>1 Member</h4>
                    </div>
                 </div>
                      <div class="meta-container1">
                    </div>
                    <div class="leaderboard-container1">
                    <a href="/#/leaderboard" class="button">USERS</a>
                    <a href="/#/countryleaderboard" class="button">COUNTRIES</a>
                    <a href="/#/packs" class="button">CLANS</a>
                </div>
              </main>
    `,
}
