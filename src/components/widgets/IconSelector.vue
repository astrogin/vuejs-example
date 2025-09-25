<template>
  <div>
    <div
      v-hide-text-preview
      v-if="!object.settings.iconClass && !isStatic"
      class="btn-widget-img"
      @click="selectIconTrigger()">
      Select
      <div class="btn-widget-icon__img">
        <b>Icon</b>
        <i class="btn-widget-icon"/>
      </div>
    </div>

    <div v-else :style="iconAlign">
      <i
        :class="object.settings.iconClass"
        :style="[inlineStyles, iconInlineStyles]"
        @click="actionTrigger"/>
    </div>
  </div>
</template>

<script>

  import Vue from 'vue';
  import { mapGetters } from 'vuex';
  import choseIcons from 'components/modals/ChoseIcons';
  import { getInlineStyles, getBackground } from 'utils/utils';
  import { getColumnByComponentId } from 'utils/store-helper';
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
      inlineStyles() {
        return getInlineStyles(this.deviceSettingsRender.settings);
      },
      iconInlineStyles() {
        return getBackground(this.deviceSettingsRender.settings.background);
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      iconAlign() {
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
      selectIconTrigger() {
        this.$bus.$emit('switchModal', choseIcons, {
          keyForChange: 'iconClass',
          object: this.object.settings,
        }, {
          title: 'Add row',
          large: true,
        });
      },
    },
  });
</script>
