import { fetchList } from "../content.js";

import Spinner from "../components/Spinner.js";

export default {
    components: { Spinner },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="clan-container">
          <div class="page-clanleaderboard">\
              <table class="two">
                    <tr>
                        <td>
                            <h3>#1</h3>
                            <h3>Wonton [MEOW]</h3>
                        </td>
                        <td>
                            <h3>#2</h3>
                            <h3>Cola Owners [COLA]</h3>
                        </td>
                        <td>
                            <h3>#3</h3>
                            <h3>Worst Possible Shit Ass [SHIT]</h3>
                        </td>
                        <td>
                            <h3>#4</h3>
                            <h3>Asta Fried Chicken [AFC]</h3>
                        </td>
                        <td>
                            <h3>#5</h3>
                            <h3>Overtime [OVT]</h3>
                        </td>
                    </tr>
                </table>
            </div>
          <div class="clanstats-container">
              <div class="meow">
                        <h4>78 Demons Beaten</h4>
                        <h4>7721 Points</h4>
                        <h4><a href="https://medal.tv/games/geometry-dash/clips/nmZCr1DMLwsLLyrAK?invite=cr-MSw2VUwsODE1Njc4OTQz" target="_blank">#1 My Inner Hatred</a></h4>
                        <h4>2 Members</h4>
                    </div>
            <div class="cola">
                        <h4>67 Demons Beaten</h4>
                        <h4>6218 Points</h4>
                        <h4><a href="https://www.youtube.com/watch?v=SnA9a2Bq6fk" target="_blank">#2 anger</a></h4>
                        <h4>4 Members</h4>
                    </div>
                    <div class="shit">
                        <h4>21 Demons Beaten</h4>
                        <h4>1727 Points</h4>
                        <h4><a href="https://www.youtube.com/watch?v=GtOmFHJaveE" target="_blank">#9 seth never clear</a></h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="afc">
                        <h4>15 Demons Beaten</h4>
                        <h4>1065 Points</h4>
                        <h4><a href="https://www.youtube.com/watch?v=W8c4YHxy5r4" target="_blank">#35 HYPERNATION</a></h4>
                        <h4>2 Members</h4>
                    </div>
                    <div class="ovt">
                        <h4>6 Demons Beaten</h4>
                        <h4>376 Points</h4>
                        <h4><a href="https://www.youtube.com/watch?v=oHfk8WYXEpo" target="_blank">#62 Robtop Circles</a></h4>
                        <h4>1 Member</h4>
                    </div>
                 </div>
                      <div class="meta-container2">
                    </div>
                    <div class="leaderboard-container2">
                    <a href="/#/leaderboard" class="button">USERS</a>
                    <a href="/#/countryleaderboard" class="button">COUNTRIES</a>
                    <a href="/#/clanleaderboard" class="button">CLANS</a>
                </div>
              </main>
    `,
}
