import Vue from 'vue';
import store from 'store';

export const checkIframe = {
  inserted: function(el) {
    const iframeContent = el.contentWindow;
    setTimeout(() => {
      let html = null;
      try {
        const doc = iframeContent || iframeContent.document;
        html = doc.body.innerHTML;
      } catch (err) {
        store.dispatch('setModalError');
      }
    }, 1000);
  },
};


export const slick = {
  inserted: function(el, binding) {
    window.$(binding.value.id).on('beforeChange', function(e, slick, cur, nxt) {
      const list = slick.$slides[nxt].classList;
      const animation = window.$(binding.value.id).data('anim') || 'bounce';
      list.add('animated', animation);
      setTimeout(() => {
        list.remove('animated', animation);
      }, binding.value.autoplaySpeed);
    });

    setTimeout(() => {
      window.$(binding.value.id).slick(binding.value);
    }, 100);
  },
  update: function(el, binding) {
    if (binding.value.vm.canUpdate) {
      Vue.set(binding.value.vm, 'canUpdate', true);
      window.$(binding.value.id).slick('slickPause');
      window.$(binding.value.id).slick('unslick');
      setTimeout(() => {
        try {
          window.$(binding.value.id).slick(binding.value);
          if (!binding.value.static) {
            window.$(binding.value.id).slick('slickPause');
          }
        } catch (e) {
          // Do nothing ¯\(°_o)/¯
        }
      }, 50);
    }
  },
  unbind: function(el, binding) {
    window.$(binding.value.id).slick('unslick');
  },
};

export const hideTextPreview = {
  inserted(el, binding) {
    el.dataset.timer = setInterval(() => {
      if (el.offsetWidth < 200) {
        if (binding.value) {
          el.classList.add(binding.value);
        } else {
          el.classList.add('btn-widget-img-no-text');
        }
      } else {
        if (binding.value) {
          el.classList.remove(binding.value);
        } else {
          el.classList.remove('btn-widget-img-no-text');
        }
      }
    }, 200);
  },
  unbind(el) {
    clearInterval(el.dataset.timer);
  },
};
