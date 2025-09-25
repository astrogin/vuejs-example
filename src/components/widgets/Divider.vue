
<template>
  <div :id="'component_id-'+id">
    <div :style="inlineStyles" class="divider"/>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {COMPONENTS_CONFIG} from 'config/components';
  import {getInlineStyles} from 'utils/utils.js';
  import responsiveness from 'mixins/responsiveness';

  export default Vue.extend({
    name: 'divider',
    mixins: [responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        editorConfig: COMPONENTS_CONFIG.divider,
      };
    },
    computed: {
      object() {
        return this.$store.state.grid.components[this.id];
      },
      inlineStyles() {
        var stl = getInlineStyles(this.deviceSettingsRender.settings);

        stl['width'] = this.deviceSettingsRender.settings.width + '%';

        return stl;
      },
    },
  });
</script>
