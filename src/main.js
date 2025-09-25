import {Vue} from './bootstrap/app';

import store from './store';

import App from './App.vue';

new Vue({
  el: '#app',
  data: {
    bus: new Vue({}),
  },
  store,
  render: (h) => h(App),
});
