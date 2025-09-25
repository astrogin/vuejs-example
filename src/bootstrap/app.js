require('bootstrap/preload');
import {Http} from 'bootstrap/http';

import Vue from 'vue';
import extendVue from 'bootstrap/extend';

extendVue(Vue);

Vue.config.performance = true;
Vue.config.ignoredElements = ['fb:comments'];
Vue.axios = Http;

export {Vue};
