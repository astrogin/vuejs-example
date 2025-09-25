import {
  VueBar,
  SocialSharing,
  FacebookSdk,
  VueToastr,
  VueClipboard,
  VueHead,
} from 'bootstrap/embed/dependencies-embed';

function extendVue(instance) {
  instance.use(VueToastr, {defaultPosition: 'toast-top-right'});
  instance.use(SocialSharing);
  instance.use(VueBar);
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
