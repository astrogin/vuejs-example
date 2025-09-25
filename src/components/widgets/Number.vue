<template>
  <div :style="[inlineStyles]" class="iCountUp">
    <i-count-up
      v-if="show"
      :end-val="parseFloat(object.settings.number)"
      :decimals="parseInt(object.settings.decimals)"
      :duration="parseFloat(object.settings.duration)"
      :options="{
        useEasing: true,
        useGrouping: true,
        separator: object.settings.separator,
        decimal: object.settings.separator_decimals,
        prefix: object.settings.prefix,
        suffix: object.settings.suffix,
      }"
    />
  </div>
</template>

<script>
  import Vue from 'vue';
  import ICountUp from 'vue-countup-v2';
  import { getInlineStyles } from 'utils/utils';
  import responsiveness from 'mixins/responsiveness';


  export default Vue.extend({
    components: {
      ICountUp,
    },
    mixins: [responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        show: true,
      };
    },
    computed: {
      object() {
        return this.$store.state.grid.components[this.id];
      },
      inlineStyles() {
        const stl = getInlineStyles(this.deviceSettingsRender.settings);
        stl['word-break'] = 'break-all';
        return stl;
      },
    },
    watch: {
      'object.settings.prefix': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
      'object.settings.duration': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
      'object.settings.number': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
      'object.settings.decimals': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
      'object.settings.separator': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
      'object.settings.separator_decimals': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
      'object.settings.suffix': {
        handler() {
          this.handleRender();
        },
        deep: true,
      },
    },
    mounted() {
      this.$bus.$on('restartNumberAnimation', (elId) => {
        if (parseInt(elId, 10) === this.id) {
          this.handleRender();
        }
      });
    },
    methods: {
      handleRender() {
        this.show = false;
        this.$nextTick(() => {
          this.show = true;
        });
      },
    },
  });
</script>
