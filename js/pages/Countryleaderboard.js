import { fetchList } from "../content.js";

import Spinner from "../components/Spinner.js";

export default {
    components: { Spinner },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-countryleaderboard-container">
          <div class="page-countryleaderboard">
            </div>
          <div class="country-container">
            <table class="countries">
              <tr>
                <td class="user" :class="{ 'active': selected == i }">
                                <button @click="selected = i">
                                    <p class="type-label-lg">Australia</p>
                            </td>
                        </tr>
                      </table>
                    </div>
                          </main>
    `,
};
