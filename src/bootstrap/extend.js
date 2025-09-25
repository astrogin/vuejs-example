import {
  VueBar,
  SocialSharing,
  FacebookSdk,
  ExtendedColorPicker,
  VueToastr,
  FontAwesomeIcon,
  FontAwesomeLayers,
  FontAwesomeLayersText,
  VueClipboard,
  VueFroala,
  VueHead,
  InputNumberChanger,
} from 'bootstrap/dependencies';

import installElementUI from './element_ui';

function extendVue(instance) {
  instance.component('input-number-changer', InputNumberChanger);
  instance.component('font-awesome-icon', FontAwesomeIcon);
  instance.component('font-awesome-layers', FontAwesomeLayers);
  instance.component('font-awesome-layers-text', FontAwesomeLayersText);

  instance.use(VueToastr, {defaultPosition: 'toast-top-right'});
  instance.use(ExtendedColorPicker);
  instance.use(VueFroala);
  instance.use(SocialSharing);
  instance.use(VueBar);
  installElementUI(instance);
  instance.use(VueClipboard);
  instance.use(VueHead);
  instance.use(FacebookSdk, {
    appId: process.env.FB_APP_ID,
    xfbml: process.env.FB_XFBML,
    version: process.env.FB_VERSION,
  });

  Object.defineProperty(instance.prototype, '$bus', {
    get: function() {
      return this.$root.bus;
    },
  });

  instance.filter('two_digits', function(value) {
    if (value.toString().length <= 1) {
      return '0' + value.toString();
    }
    return value.toString();
  });
}

export default extendVue;
