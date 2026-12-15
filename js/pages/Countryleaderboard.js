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
              <div class="one">
                  <p>#1<p>
                    <p class="type-label-lg">Australia</p>
                </div>
            </div>
          <div class="australia-container">
            <div class="australia">
                        <p>61 Demons Beaten</p>
                        <p>5861 Points</p>
                        <p>Hardest:</p>
                        <p>#2 anger</p>
                    </div>
                 </div>
                      <div class="meta-container">
                    </div>
              </main>
    `,
}
