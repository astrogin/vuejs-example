<template>
  <div
    :id="'component_id-'+id"
    :style="[inlineStyles]"
    class="block-text"
    @click="testLinkStyle">
    <div v-if="!isStatic">
      <div
        v-if="!isEditMode"
        @click="edit"
        v-html="object.settings.content"/>
      <div v-clickaway="cancelEdit" v-else>
        <froala
          :tag="'textarea'"
          :config="editorConfig"
          v-model="object.settings.content"/>
      </div>
    </div>
    <div v-else v-html="object.settings.content"/>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {mapGetters} from 'vuex';
  import clickaway from 'element-ui/src/utils/clickoutside';
  import {COMPONENTS_CONFIG} from 'config/components';
  import {getInlineStyles} from 'utils/utils.js';
  import responsiveness from 'mixins/responsiveness';
  import {froala} from 'mixins/froala';

  export default Vue.extend({
    name: 'headline',
    directives: {
      clickaway,
    },
    mixins: [responsiveness, froala],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      const vm = this;
      return {
        editorConfig: {
          ...COMPONENTS_CONFIG.headline.editorConfig,
          toolbarContainer: '#toolbarContainer' + vm.id,
        },
        isEditMode: false,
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
        const stl = getInlineStyles(this.deviceSettingsRender.settings);
        stl['word-break'] = 'break-all';
        return stl;
      },
    },

    methods: {
      testLinkStyle: function() {
        let linkStyleHash = this.$store.state.linkStyleHash;
        let linkStyle = this.$store.state.linkStyle;

        if (linkStyleHash !== this.linkStyleHashOld) {
          this.linkStyleHashOld = linkStyleHash;
          let linkStyles = {};
          let index;

          for (index in linkStyle) {
            linkStyles[linkStyle[index].name] = linkStyle[index].name;
          }

          this.editorConfig.linkStyles = linkStyles;
          this.initControls.destroy();
          this.initControls.initialize();
        }
      },
    },
  });
</script>
