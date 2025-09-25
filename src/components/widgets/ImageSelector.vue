<template>
  <div :style="imageContainerStyle">
    <div
      v-hide-text-preview
      v-if="!object.settings.src && !isStatic"
      class="btn-widget-img"
      @click="uploadImageTrigger">
      Select
      <div>
        <b>Image</b>
        <i class="btn-widget-img_icon"/>
      </div>
    </div>
    <div v-else :style="imageAlign">
      <p>
        <img
          :style="imageStyle"
          :src="object.settings.src"
          @click="actionTrigger">
      </p>
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import uploadImage from 'components/modals/UploadImage';
  import { mapGetters } from 'vuex';
  import { getInlineStyles } from 'utils/utils';
  import { getColumnByComponentId } from 'utils/store-helper';
  import _values from 'lodash.values';
  import { actions } from 'mixins/actions';
  import responsiveness from 'mixins/responsiveness';
  import { hideTextPreview } from 'utils/directives';

  export default Vue.extend({
    directives: { hideTextPreview },
    mixins: [actions, responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    computed: {
      ...mapGetters([
        'isStatic',
      ]),
      object() {
        return this.$store.state.grid.components[this.id];
      },
      imageContainerStyle() {
        const { settings } = this.deviceSettingsRender;

        const styles = {
          'text-align': settings['text-align'],
          opacity: settings.opacity,
          'font-size': '0px',
          'line-height': '1',
          'padding-top': `${settings['padding-top']}px`,
          'padding-right': `${settings['padding-right']}px`,
          'padding-bottom': `${settings['padding-bottom']}px`,
          'padding-left': `${settings['padding-left']}px`,
          'margin-top': `${settings['margin-top']}px`,
          'margin-right': `${settings['margin-right']}px`,
          'margin-bottom': `${settings['margin-bottom']}px`,
          'margin-left': `${settings['margin-left']}px`,
        };

        return styles;
      },
      imageStyle() {
        const { settings } = this.deviceSettingsRender;

        if (settings.opacity === undefined) {
          settings.opacity = 1;
        }

        const styles = {
          'max-width': '100%',
          opacity: settings.opacity,
          width: settings.width + settings['width-type'],
          height: 'auto',
          'border-style': settings['border-style'],
          'border-color': settings['border-color'],
          'border-width': _values(getInlineStyles({ 'border-width': settings['border-width'] })),
          'border-radius': _values(getInlineStyles({ 'border-radius': settings['border-radius'] })),
          'box-shadow': _values(getInlineStyles({ 'box-shadow': settings['box-shadow'] })),
        };

        return styles;
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      imageAlign() {
        let settingsAlign = this.deviceSettingsRender.settings['text-align'];
        if (settingsAlign === 'inner') {
          settingsAlign = this.column.settings.align;
        }

        return {
          textAlign: settingsAlign,
        };
      },
    },
    methods: {
      actionTrigger() {
        this.runAction(this.object.settings.action);
      },
      uploadImageTrigger() {
        this.$bus.$emit('switchModal', uploadImage, {
          keyForChange: 'src',
          object: this.object.settings,
        }, {
          title: 'Select image',
          large: true,
        });
      },
    },
  });
</script>
<style scoped>

</style>
