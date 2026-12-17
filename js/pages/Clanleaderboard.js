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
                            <h3>Wonton [MEOW]</h3>
                        </td>
                        <td>
                            <h3>#2</h3>
                            <h3>Cola Owners [COLA]</h3>
                        </td>
                    </tr>
                </table>
            </div>
          <div class="clanstats-container">
              <div class="meow">
                        <h4>78 Demons Beaten</h4>
                        <h4>7721 Points</h4>
                        <h4>#1 My Inner Hatred</h4>
                        <h4>1 Member</h4>
                    </div>
            <div class="cola">
                        <h4>64 Demons Beaten</h4>
                        <h4>5861 Points</h4>
                        <h4>#2 anger</h4>
                        <h4>4 Members</h4>
                    </div>
                 </div>
                      <div class="meta-container2">
                    </div>
                    <div class="leaderboard-container2">
                    <a href="/#/leaderboard" class="button">USERS</a>
                    <a href="/#/countryleaderboard" class="button">COUNTRIES</a>
                    <a href="/#/packs" class="button">CLANS</a>
                </div>
              </main>
    `,
}
