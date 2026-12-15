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
                    <div class="australia-container">
                    <div class="australia">
                        <h1>#1</h1>
                        <h2>64 Beaten In Total</h2>
                        <h3>{{ entry.total }} Points</h3>
                        <table class="table">
                            <tr v-for="score in entry.verified">
                                <td class="rank">
                                    <p>#2   </p>
                                </td>
                                <td class="level">
                                    <a class="type-label-lg">anger</a>
                                </td>
                            </tr>
                        </table>
                          </main>
    `,
}
