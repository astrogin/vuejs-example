<template>
  <button :class="classes" @click="buttonClick">
    <i
      v-if="item.isStyleCustom && item['custom-icon'].align == 'left'"
      :class="item['custom-icon'].class"
      :style="iconStyle"/>
    <span class="form-button-inner">{{item.text}}</span>
    <i
      v-if="item.isStyleCustom && item['custom-icon'].align == 'right'"
      :class="item['custom-icon'].class"
      :style="iconStyle"/>
    <div v-if="item['sub-text']" class="sub">
      {{item['sub-text']}}
    </div>
  </button>
</template>

<script>
  export default {
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    computed: {
      name() {
        return this.item['input-type'] === 'custom' ?
          this.item['input-custom-value'] : this.item['input-type'];
      },
      classSize() {
        return 'bttn-' + this.$parent.object.settings.theme.size;
      },
      classBlock() {
        return this.$parent.object.settings.theme.block ? 'bttn-block' : '';
      },
      className() {
        return 'bttn-' + this.$parent.object.settings.theme.name;
      },
      classes() {
        return [
          this.classSize,
          this.classBlock,
          this.className,
          'bttn-color',
          'form-button',
        ];
      },
      iconStyle() {
        let styles = {
          'color': this.item['custom-icon'].color,
          'font-size': this.item['custom-icon']['font-size'] + 'px',
          'display': 'inline-block',
          'vertical-align': 'middle',
          '--form-hover-icon-color': this.item['custom-icon'].hover.color,
        };

        if (this.item['custom-icon'].align === 'left') {
          styles['margin-right'] = '10px';
        } else {
          styles['margin-left'] = '10px';
        }

        return styles;
      },
    },
    methods: {
      buttonClick() {
        const form = window.$('#form_' + this.$parent.id);
        switch (this.item['action-type']) {
        case 'submit':
          // this.$parent.sendForm();
          form.off('submit');
          form.on('submit', this.$parent.sendForm);
          form.trigger('submit');
          break;
        case 'popup':
          this.$store.dispatch('setPopup', this.item['action-popup-id']);
          break;
        case 'survey':
          // skip
          break;
        case 'url':
          window.open(this.item['action-url'], this.item['action-url-type']);
          break;
        case 'step':
          // skip
          break;
        case 'scroll':
          window.$('html, body').animate({
            scrollTop: window.$('#' + this.item['action-scroll']).offset().top,
          }, 500);
          break;
        case 'show':
          for (const obj in this.item['action-hide']) {
            if (this.item['action-hide'].hasOwnProperty(obj)) {
              const element = this.item['action-hide'][obj];
              window.$('#' + element).hide();
            }
          }
          for (const obj in this.item['action-show']) {
            if (this.item['action-show'].hasOwnProperty(obj)) {
              const element = this.item['action-show'][obj];
              window.$('#' + element).show();
            }
          }
          break;
        }
      },
    },
  };
</script>
