<template>
  <div :id="'component_id-'+id" :style="inlineStyles">
    <div v-if="!isStatic">
      <form
        :id="'form_' + id"
        :class="'form-theme form-theme-' + object.settings.theme.name"
        :style="formStyles"
        action="/whatever">
        <div
          v-for="(item, index) in items"
          :key="index + '_' + item.title"
          :style="distance"
          class="placeholder-var">
          <form-input
            v-if="isType(item, 'input')"
            :item="item"
            :style="itemStyle(item)"/>
          <form-select
            v-if="isType(item, 'select')"
            :item="item"
            :style="itemStyle(item)"/>
          <form-area
            v-if="isType(item, 'area')"
            :item="item"
            :style="itemStyle(item)"/>
          <form-checkbox
            v-if="isType(item, 'checkbox')"
            :item="item"
            :style="itemStyle(item)"/>
          <form-button
            v-if="isType(item, 'button')"
            :item="item"
            :style="itemStyle(item)"
            :class="{'form-button-hover': item.isStyleCustom}"/>
          <form-sms
            v-if="isType(item, 'sms')"
            :item="item"
            :style="itemStyle(item)"/>
          <form-billing
            v-if="isType(item, 'billing')"
            :item="item"
            :style="itemStyle(item)"/>
          <form-billing
            v-if="isType(item, 'shipping')"
            :item="item"
            :style="itemStyle(item)"/>
        </div>
        <div :class="{'loading': loading}" class="form-loading">
          <img src="~assets/images/logo-looped.gif">
        </div>
      </form>
      <div v-if="items.length == 0 && !isStatic">
        <div
          v-hide-text-preview
          class="btn-widget-img"
          @click="openSettings()">
          Add
          <div class="btn-widget-icon__img">
            <b>items</b>
            <i class="btn-widget-icon"/>
          </div>
        </div>
      </div>
    </div>
    <div v-if="object.autoresponder === 'custom' && !min">
      <iframe
        :srcdoc="object.settings.settings.customHtml"
        :height="object.settings.settings.height"
        marginheight="0"
        marginwidth="0"
        seamless
        width="100%"
        scrolling="no"
        frameborder="no"/>
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import api from 'api/api';
  import {mapGetters, mapActions} from 'vuex';
  import {getInlineStyles} from 'utils/utils.js';
  import _isEmpty from 'lodash.isempty';
  import RENDER_ELEMENTS from 'render/render-elements';
  import {hideTextPreview} from 'utils/directives';

  // Form items
  import formInput from './Email/Input';
  import formSelect from './Email/Select';
  import formArea from './Email/Area';
  import formCheckbox from './Email/Checkbox';
  import formButton from './Email/Button';
  import formSms from './Email/Sms';
  import formBilling from './Email/Billing';

  let emailFormRender = RENDER_ELEMENTS.emailForm;

  export default Vue.extend({
    directives: {hideTextPreview},
    components: {
      formInput,
      formSelect,
      formArea,
      formCheckbox,
      formButton,
      formSms,
      formBilling,
    },
    props: {
      id: {
        type: null,
        default: null,
      },
      min: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        loading: false,
        form: {},
      };
    },
    computed: {
      ...mapGetters([
        'isStatic',
        'toolsElement',
        'guidesState',
      ]),
      items() {
        return this.object.settings.items;
      },
      object() {
        return this.$store.state.grid.components[this.id];
      },
      inlineStyles() {
        const settings = this.object.settings;
        const style = getInlineStyles(settings);

        style.width = settings.width + settings['width-type'];
        style.height = settings.height + settings['height-type'];

        return style;
      },
      formStyles() {
        const style = {};

        const orientation = this.object.settings.orientation;
        const theme = this.object.settings.theme;

        style.display = 'flex';
        style['flex-direction'] = orientation === 'vertical' ? 'column' : 'row';
        style['justify-content'] = 'center';
        style['flex-wrap'] = 'wrap';

        // Theme settings
        style['--theme-color'] = theme.color;
        style['--theme-color1'] = theme.color1;
        style['--theme-color2'] = theme.color2;

        return style;
      },
      distance() {
        const stl = {};
        let prop = 'margin-top';

        if (this.object.settings.orientation === 'horizontal') {
          prop = 'margin-left';
        }

        stl[prop] = this.object.settings.distance + 'px';

        return stl;
      },
    },
    created() {
      // https://codepen.io/vsync/pen/frudD
      // eslint errors, but works
      window.$(document)
        .one('focus.autoExpand', 'textarea.autoExpand', function() {
          let savedValue = this.value;
          this.value = '';
          this.baseScrollHeight = this.scrollHeight;
          this.value = savedValue;
        })
        .on('input.autoExpand', 'textarea.autoExpand', function() {
          let minRows = this.getAttribute('data-min-rows') | 0;
          let rows;
          this.rows = minRows;
          rows = Math.ceil((this.scrollHeight - this.baseScrollHeight) / 16);
          this.rows = minRows + rows;
        }
      );
    },
    methods: {
      ...mapActions(['openSidebar']),
      openSettings() {
        if (this.guidesState === 'free' || this.guidesState === 'component') {
          setTimeout(() => {
            this.openSidebar({
              section: this.toolsElement.object.name,
              tab: 'items',
            });
          }, 100);
        }
      },
      isType: (item, type) => item.type === type,
      sendForm(event) {
        event.preventDefault();

        const data = window.$('#form_' + this.id).serializeArray();

        let error = null;

        for (const key in data) {
          if (data.hasOwnProperty(key)) {
            const element = data[key]; // {name, value}
            const jelement = window.$('[name=' + element.name + ']');
            // console.log(element.name + ' : ' + jelement.attr('required'));
            if (jelement.attr('required') && _isEmpty(element.value)) {
              // error is required field empty
              error = element.name + ' is empty!';
              break;
            }
          }
        }

        if (error) {
          this.$toastr('error', error);
        } else {
          this.loading = true;

          api.subscribe(data, (responce) => {
            this.loading = false;
          }, (error) => {
            this.loading = false;
            this.$toastr('error', error);
          });
        }
      },
      customStyle(item) {
        return item.isStyleCustom ?
          emailFormRender.customStyle(item['custom-style']) : {};
      },
      customTextStyle(item) {
        return item.isStyleCustom ?
          emailFormRender.customTextStyle(item['custom-text-style']) : {};
      },
      baseStyle(item) {
        return {
          'max-width': '100%',
          'width': item.width + item['width-type'],
          'min-height': item.height + 'px',
          'margin-top': item['margin-top'] + 'px',
        };
      },
      itemStyle(item) {
        return [
          this.baseStyle(item),
          this.customStyle(item),
          this.customTextStyle(item),
        ];
      },
    },
  });
</script>
