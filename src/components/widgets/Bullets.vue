<template>
  <div v-clickaway="cancelEdit" :id="'component_id-'+id" :style="inlineStyles">
    <ul :style="bulletsUlStyle">
      <li
        v-for="(item, index) in object.settings.items"
        :style="elementBulletsLiStyle"
        :key="index"
        class="bullet_item">
        <i
          v-if="deviceSettingsRender.settings.style.icon.class &&
          deviceSettingsRender.settings.style.icon.align === 'left'"
          :class="deviceSettingsRender.settings.style.icon.class"
          :style="elementBulletsIconStyle"/>

        <span v-if="!isStatic">
          <span
            v-if="!isEditMode"
            class="bullets-edit"
            @click="edit"
            v-html="item.text"/>
          <span v-else class="bullets-all">
            <froala
              :tag="'textarea'"
              :config="editorConfig"
              v-model="item.text"/>
          </span>
          <i
            v-if="deviceSettingsRender.settings.style.icon.class &&
            deviceSettingsRender.settings.style.icon.align === 'right'"
            :class="deviceSettingsRender.settings.style.icon.class"
            :style="elementBulletsIconStyle"/>
        </span>
        <div v-else>
          <span v-html="item.text"/>
          <i
            v-if="deviceSettingsRender.settings.style.icon.class &&
            deviceSettingsRender.settings.style.icon.align === 'right'"
            :class="deviceSettingsRender.settings.style.icon.class"
            :style="elementBulletsIconStyle"/>
        </div>
        <div
          v-if="!isStatic"
          class="bullets_cmd delete"
          @click="removeBulletsItem(index)">
          <span class="icons8-delete"/>
        </div>
        <div
          v-if="!isStatic"
          class="bullets_cmd handle bullets_handle hidden">
          <span class="icons8-drag-reorder"/>
        </div>
      </li>
    </ul>

    <div v-if="!isStatic" class="bullets_cmd add" @click="addBulletsItem()">
      <span class="icons8-plus"/>
    </div>

  </div>
</template>

<script>
  import Vue from 'vue';
  import {COMPONENTS_CONFIG} from 'config/components';
  import {mapGetters} from 'vuex';
  import {getInlineStyles} from 'utils/utils.js';
  import responsiveness from 'mixins/responsiveness';
  import clickaway from 'element-ui/src/utils/clickoutside';
  import {froala} from 'mixins/froala';

  export default Vue.extend({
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
      let editorConfig = COMPONENTS_CONFIG.textComponent.editorConfig;
      const vm = this;
      return {
        editorConfig: {
          ...editorConfig,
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
        return getInlineStyles(this.deviceSettingsRender.settings);
      },
      bulletsUlStyle() {
        let ml = 0;

        if (this.deviceSettingsRender.settings.style.icon.class !== undefined) {
          ml = (this.deviceSettingsRender.settings.style.icon['font-size-type'] === 'same') ?
            parseInt(this.deviceSettingsRender.settings.style['font-size']) :
            parseInt(this.deviceSettingsRender.settings.style.icon['font-size']);

          ml += parseInt(this.deviceSettingsRender.settings.style.icon.margin);
        }

        if (this.deviceSettingsRender.settings.style.icon.align === 'right') {
          ml = 0;
        }

        return {
          'list-style-type': 'none',
          'padding': 0,
          'margin-top': 0,
          'margin-bottom': 0,
          'margin-left': ml + 'px',
        };
      },


      elementBulletsLiStyle() {
        let styles = this.deviceSettingsRender.settings.style;

        return {
          'position': 'relative',
          'color': styles.color,
          'font-family': '\'' + styles['font-family'] + '\'',
          'text-align': styles['text-align'],
          'font-weight': styles['font-weight'],
          'font-style': styles['font-style'],
          'opacity': styles['opacity'],
          'text-decoration': styles['text-decoration'],
          'font-size': styles['font-size'] + 'px',
          'line-height': styles['line-height'] + '%',
          'letter-spacing': styles['letter-spacing'] + 'px',
          'text-transform': styles['text-transform'],
        };
      },


      elementBulletsIconStyle() {
        let iconStyle = this.deviceSettingsRender.settings.style.icon;

        let ml = (iconStyle['font-size-type'] === 'same') ?
          parseInt(this.deviceSettingsRender.settings.style['font-size']) :
          parseInt(iconStyle['font-size']);

        ml += parseInt(iconStyle.margin);

        // let styles = {
        //   'vertical-align': 'middle',
        //   'position': 'absolute',
        //   'left': -ml + 'px',
        //   'color': iconStyle['color'],
        // };

        // if (iconStyle['align'] === 'right') {
        //   delete styles.position;
        //   delete styles.left;
        //   styles['padding-left'] = '10px';
        // }

        let styles = {
          'vertical-align': 'middle',
          'color': iconStyle['color'],
          'position': 'absolute',
          'left': -ml + 'px',
          'padding-left': '10px',
          'padding-right': '10px',
        };

        if (iconStyle['align'] === 'right') {
          delete styles.position;
          delete styles.left;
          styles['padding-left'] = ml + 'px';
        }

        if (iconStyle['font-size-type'] === 'same') {
          styles['font-size'] = this.deviceSettingsRender.settings.style['font-size'] + 'px';
        } else {
          styles['font-size'] = iconStyle['font-size'] + 'px';
        }

        return styles;
      },
    },

    methods: {
      addBulletsItem() {
        this.deviceSettingsRender.settings.items.push({
          text: 'Your text here...',
        });
      },
      removeBulletsItem(index) {
        this.deviceSettingsRender.settings.items.splice(index, 1);
      },
    },
  });
</script>
