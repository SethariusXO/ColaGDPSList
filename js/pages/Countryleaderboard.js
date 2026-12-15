import { fetchList } from "../content.js";

import Spinner from "../components/Spinner.js";

export default {
    components: { Spinner },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="country-container">
          <div class="page-countryleaderboard">
          <table class="countries">
              <tr>
                  <p>#1<p>
                <td class="user" :class="{ 'active': selected == i }">
                  <button @click="selected = i">
                    <p class="type-label-lg">Australia</p>
                 </td>
             </tr>
          </table>
            </div>
          <div class="australia-container">
            <div class="australia">
                        <h2>61 Demons Beaten</h2>
                        <h3>5861 Points</h3>
                        <table class="stats">
                            <tr>
                                <td class="hardest">
                                <h1>Hardest:</h1>
                                    <p>#2 anger</p>
                                </td>
                            </tr>
                        </table>
                    </div>
                 </div>
                      <div class="meta-container">
                    </div>
              </main>
    `,
}
