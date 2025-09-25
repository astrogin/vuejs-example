<template>
  <div :style="btnAlign">
    <div
      :id="'component_id-'+id"
      :style="[inlineStyles, bwrpStyle]"
      class="bwrp"
      @click="actionTrigger">
      <div :style="[elementButtonContainerStyle, cssProps]">
        <i
          v-if="deviceSettingsRender.settings.icon.class &&
          deviceSettingsRender.settings.icon.align == 'left'"
          :class="deviceSettingsRender.settings.icon.class"
          :style="buttonRender.elementButtonIconStyle(deviceSettingsRender.settings)"/>

        <div
          :style="buttonRender.elementButtonTextStyle(deviceSettingsRender.settings)"
          class="btncontent">
          <div
            style="cursor: pointer;"
            v-html="deviceSettingsRender.settings.settings.text"/>
        </div>

        <i
          v-if="deviceSettingsRender.settings.icon.class &&
          deviceSettingsRender.settings.icon.align == 'right'"
          :class="deviceSettingsRender.settings.icon.class"
          :style="buttonRender.elementButtonIconStyle(deviceSettingsRender.settings)"/>
      </div>

    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {COMPONENTS_CONFIG} from 'config/components';
  import RENDER_ELEMENTS from 'render/render-elements';
  import {mapGetters} from 'vuex';
  import {getInlineStyles, getBackground} from 'utils/utils';
  import {getColumnByComponentId} from 'utils/store-helper';
  import {actions} from 'mixins/actions.js';
  import _values from 'lodash.values';
  import responsiveness from 'mixins/responsiveness';

  export default Vue.extend({
    mixins: [actions, responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        editorConfig: COMPONENTS_CONFIG.textComponent.editorConfig,
        buttonRender: RENDER_ELEMENTS.button,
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
      bwrpStyle() {
        let style = this.deviceSettingsRender.settings.container;
        return Object.assign({
          'width': style.width + style['width-type'],
          'max-width': '100%',
        });
      },
      elementButtonContainerStyle() {
        let style = this.deviceSettingsRender.settings.container;
        return Object.assign({
          'width': '100%',
          'display': 'inline-block',
          'opacity': style.opacity,
          'overflow': 'hidden',
          'padding-top': style['padding-top'] + 'px',
          'padding-right': style['padding-right'] + 'px',
          'padding-bottom': style['padding-bottom'] + 'px',
          'padding-left': style['padding-left'] + 'px',
          'margin-top': style['margin-top'] + 'px',
          'margin-bottom': style['margin-bottom'] + 'px',
          'border-style': style['border-style'],
          'border-color': style['border-color'],
          'border-width':
            _values(getInlineStyles({'border-width': style['border-width']})),
          'border-radius':
            _values(getInlineStyles({'border-radius': style['border-radius']})),
          'box-shadow':
            _values(getInlineStyles({'box-shadow': style['box-shadow']})),
        }, getBackground(style.background));
      },
      elementButtonCardStyle() {
        let settings = this.deviceSettingsRender.settings.cards;

        return {
          'display': 'inline-block',
          'margin-top': settings['margin-top'] + 'px',
          'margin-left': settings.space + 'px',
          'margin-right': settings.space + 'px',
          'height': Math.round(parseInt(settings.size) * 2 *
            parseInt(this.deviceSettingsRender.settings.text['font-size']) / 100) + 'px',
        };
      },
      cssProps() {
        let settingsHover = this.deviceSettingsRender.settings.container.hover;

        let shadow = [settingsHover['box-shadow']['horizontal'],
                      settingsHover['box-shadow']['vertical'],
                      settingsHover['box-shadow']['blur'],
                      settingsHover['box-shadow']['color']].join('px ');

        return {
          '--hover-text-color': this.deviceSettingsRender.settings.text.hover['color'],
          '--hover-text-weight': this.deviceSettingsRender.settings.text.hover['font-weight'],
          '--hover-btn-background':
            getBackground(
              this.deviceSettingsRender.settings.container.hover['background'], true),
          '--hover-border-style':
            this.deviceSettingsRender.settings.container.hover['border-style'],
          '--hover-border-color':
            this.deviceSettingsRender.settings.container.hover['border-color'],
          '--hover-border-width':
            this.deviceSettingsRender.settings.container.hover['border-width']['all'] + 'px',
          '--hover-box-shadow': shadow,
          '--icon-hover-color': this.deviceSettingsRender.settings.icon.hover.color ?
            this.deviceSettingsRender.settings.icon.hover.color :
            this.deviceSettingsRender.settings.icon.color,
        };
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      btnAlign() {
        let align = 'center';
        let settingsAlign = this.deviceSettingsRender.settings.align;
        if (settingsAlign === 'inner') {
          settingsAlign = this.column.settings.align;
        }

        switch (settingsAlign) {
        case 'left':
          align = 'flex-start';
          break;
        case 'center':
          align = 'center';
          break;
        case 'right':
          align = 'flex-end';
          break;
        }

        return {
          'display': 'flex',
          'justify-content': align,
        };
      },
    },

    methods: {
      actionTrigger() {
        if (this.isStatic) {
          this.runAction(this.deviceSettingsRender.settings.action);
        }
      },
      initEditor: function(initControls) {
        this.initControls = initControls;
        this.initControls.initialize();
      },
    },


  });
</script>
<style scoped>
  .bwrp > div:hover {
    border-style: var(--hover-border-style) !important;
    border-color: var(--hover-border-color) !important;
    border-width: var(--hover-border-width) !important;
    background: var(--hover-btn-background) !important;
    box-shadow: var(--hover-box-shadow) !important;
  }
  .bwrp > div:hover .btncontent {
    color: var(--hover-text-color) !important;
    font-weight: var(--hover-text-weight) !important;
  }
  .bwrp > div:hover i {
    color: var(--icon-hover-color) !important;
  }
</style>
