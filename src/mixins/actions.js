import {mapActions} from 'vuex';
import {buildYouTubeUrl} from 'utils/utils';

export const actions = {
  methods: {
    ...mapActions(['setModalImage', 'setModalYoutube', 'setModalFrame']),
    runAction: function(data) {
      switch (data['type']) {
        case 'none':
          return false;
        case 'scroll':
          window.$('html, body').animate({
            scrollTop: window.$('#' + data['scroll']['section']).position().top,
          }, 500);
          break;
        case 'open-url':
          window.open(data['open-url']['url'], data['open-url']['target']);
          break;
        case 'popup':
          this.$store.dispatch('setPopup', data['popup'].popup);
          break;
        case 'image-popup':
          this.setModalImage(data['image-popup']);
          break;
        case 'youtube-popup':
          this.setModalYoutube(buildYouTubeUrl(
            data['youtube-popup']['url'],
            data['youtube-popup']['show-controls'],
            data['youtube-popup']['show-title']
          ));
          break;
        case 'iframe-popup':
          this.setModalFrame(data['iframe-popup']['url']);
          break;
        case 'hide-section':
          window.$('#' + data['hide-section']['section']).hide();
          break;
        case 'call-js-code':
          try {
            eval(data['call-js-code']['code']);
          } catch (err) {
            alert('Java Script code is not valid. Please fix.');
          }

          break;
        default:
          return false;
      }
    },
  },
};
