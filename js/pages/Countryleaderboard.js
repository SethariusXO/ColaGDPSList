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
                            <h3>Australia [🇦🇺]</h3>
                        </td>
                        <td>
                            <h3>#2</h3>
                            <h3>USA [🇺🇸]</h3>
                        </td>
                        <td>
                            <h3>#3</h3>
                            <h3>Japan [🇯🇵]</h3>
                        </td>
                    </tr>
                </div>
            </table>
          <div class="australia-container">
            <div class="australia">
                        <h4>64 Demons Beaten</h4>
                        <h4>5861 Points</h4>
                        <h4>#2 anger</h4>
                        <h4>1 Member</h4>
                    </div>
                <div class="usa">
                        <h4>21 Demons Beaten</h4>
                        <h4>1727 Points</h4>
                        <h4>#9 seth never clear</h4>
                        <h4>1 Member</h4>
                    </div>
                    <div class="japan">
                        <h4>13 Demons Beaten</h4>
                        <h4>887 Points</h4>
                        <h4>#39 Ichorbath</h4>
                        <h4>1 Member</h4>
                    </div>
                 </div>
                      <div class="meta-container">
                    </div>
              </main>
    `,
}
