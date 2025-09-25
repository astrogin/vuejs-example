<template>
  <div :class="checkboxClass" class="form-checkbox" @click="changeState">
    <input
      :checked="$parent.form[item['field-name']]"
      :name="item['field-name']"
      :required="item.required"
      type="checkbox">
    <!-- <label>{{item.text}}</label> -->
    <span v-if="!$parent.isStatic">
      <i
        v-if="item.isStyleCustom && item['custom-icon'].align == 'left'"
        :class="item['custom-icon'].class"
        :style="iconStyle"/>
      <label
        v-if="!isEditMode"
        @click="edit"
        v-html="item.text"/>
      <span v-clickaway="cancelEdit" v-else>
        <froala
          :tag="'textarea'"
          :config="editorConfig"
          v-model="item.text"/>
      </span>
      <i
        v-if="item.isStyleCustom && item['custom-icon'].align == 'right'"
        :class="item['custom-icon'].class"
        :style="iconStyle"/>
    </span>
    <label v-else v-html="item.text"/>
  </div>
</template>

<script>
  import Vue from 'vue';
  import clickaway from 'element-ui/src/utils/clickoutside';
  import {froala} from 'mixins/froala';
  import {COMPONENTS_CONFIG} from 'config/components';

  export default {
    directives: {
      clickaway,
    },
    mixins: [froala],
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    data() {
      let editorConfig = COMPONENTS_CONFIG.textComponent.editorConfig;
      const vm = this;
      return {
        editorConfig: {
          ...editorConfig,
          toolbarContainer: '#toolbarContainer' + vm.$parent.id,
        },
        isEditMode: false,
      };
    },
    computed: {
      iconStyle() {
        let styles = {
          'color': this.item['custom-icon'].color,
          'font-size': this.item['custom-icon']['font-size'] + 'px',
          'display': 'inline-block',
          'vertical-align': 'middle',
          '--form-hover-icon-color': this.item['custom-icon'].selected.color,
          '--form--selected-icon-size':
            this.item['custom-icon'].selected['font-size'] + 'px',
        };

        if (this.item['custom-icon'].align === 'left') {
          styles['margin-right'] = '10px';
        } else {
          styles['margin-left'] = '10px';
        }

        return styles;
      },
      checkboxClass() {
        return {
          'form-checkbox-selected': this.item.isStyleCustom &&
            this.$parent.form[this.item['field-name']],
        };
      },
    },
    methods: {
      changeState() {
        if (this.isEditMode) return;
        const name = this.item['field-name'];
        Vue.set(this.$parent.form, name, !this.$parent.form[name]);
      },
    },
  };
</script>
