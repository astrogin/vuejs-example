require('bootstrap/preload');
require('bootstrap/http');

import Vue from 'vue';
import extendVue from 'bootstrap/embed/extend-embed';

extendVue(Vue);

Vue.config.performance = true;
Vue.config.ignoredElements = ['fb:comments'];

export {Vue};
