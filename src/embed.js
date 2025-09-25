import {Vue} from './bootstrap/app-embed';

import store from './store';

import AppEmbed from './AppEmbed.vue';

new Vue({
  el: '#app',
  data: {
    bus: new Vue({}),
  },
  store,
  render: (h) => h(AppEmbed),
});
