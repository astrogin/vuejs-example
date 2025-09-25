<template>
  <div v-if="isStatic" :style="wrapperStyle">
    <div
      v-for="(icon, index) in deviceSettingsRender.settings.icons"
      v-if="icon.active"
      :style="elementStyle"
      :key="index"
      class="social_wrap">
      <social-sharing  inline-template>
        <network :network="icon.id" >
          <div :style="$parent.iconStyle" class="social_icon">
            <i :class="$parent.resolveIconClass(icon.id)" class="fab"/>
          </div>
        </network>
      </social-sharing>
    </div>
  </div>

  <div v-else :style="wrapperStyle">
    <div
      v-for="(icon, index) in deviceSettingsRender.settings.icons"
      v-if="icon.active"
      :style="elementStyle"
      :key="index"
      class="social_wrap">
      <div :style="iconStyle" class="social_icon">
        <i :class="resolveIconClass(icon.id)" class="fab"/>
      </div>
    </div>
  </div>
</template>

<script>


  import Vue from 'vue';
  import {mapGetters} from 'vuex';
  import {getInlineStyles, getBackground} from 'utils/utils.js';
  import {getColumnByComponentId} from 'utils/store-helper';
  import responsiveness from 'mixins/responsiveness';
  import {textAlignToJustifyContent} from 'utils/utils';

  export default Vue.extend({
    mixins: [responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        'static': false,
      };
    },
    computed: {
      ...mapGetters([
        'isStatic',
      ]),
      object() {
        return this.$store.state.grid.components[this.id];
      },
      inlineStyles() {
        return getInlineStyles(this.deviceSettingsRender.settings);
      },
      inlineWrapperStyles() {
        return getBackground(this.deviceSettingsRender.settings.background);
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      wrapperStyle() {
        let settingsAlign = this.deviceSettingsRender.settings['text-align'];

        if (settingsAlign === 'inner') {
          settingsAlign = this.column.settings.align;
        }

        return {
          'display': 'flex',
          'justify-content': textAlignToJustifyContent(settingsAlign),
          'width': '100%',
          'text-align': this.deviceSettingsRender.settings['text-align'],
          'margin-top': this.deviceSettingsRender.settings['margin-top'] + 'px',
          'margin-bottom': this.deviceSettingsRender.settings['margin-bottom'] + 'px',
          'opacity': this.deviceSettingsRender.settings['opacity'],
          'border-color': this.deviceSettingsRender.settings['border-color'],
          'flex-wrap': 'wrap',
        };
      },
      elementStyle() {
        let styles = getInlineStyles(this.deviceSettingsRender.settings);
        styles['margin-right'] =
          this.deviceSettingsRender.settings.distance / 2 + 'px';
        styles['margin-left'] =
          this.deviceSettingsRender.settings.distance / 2 + 'px';
        return styles;
      },
      iconStyle() {
        let styles = {
          'line-height': this.deviceSettingsRender.settings['font-size'] + 'px',
          'font-size': this.deviceSettingsRender.settings['font-size'] + 'px',
          'width': this.deviceSettingsRender.settings['font-size'] + 'px',
          'height': this.deviceSettingsRender.settings['font-size'] + 'px',
        };

        return styles;
      },
    },
    methods: {
      resolveIconClass(social) {
        let isSquare = this.deviceSettingsRender.settings.type === 'square';
        switch (social) {
        case 'facebook':
          return isSquare ? 'fa-facebook-square': 'fa-facebook-f';
        case 'twitter':
          return isSquare ? 'fa-twitter-square' : 'fa-twitter';
        case 'pinterest':
          return isSquare ? 'fa-pinterest-square' : 'fa-pinterest-p';
        case 'linkedin':
          return isSquare ? 'fa-linkedin' : 'fa-linkedin-in';
        default:
          break;
        }
      },
    },
  });
</script>
