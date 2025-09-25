<template>
  <div v-if="item" class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-12 d-flex align-items-center">
          <h3 class="settings__section__title">Title</h3>
        </div>
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <input v-model="item.title" class="modal-sidebar__settings-input">
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Width</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="item.width"
            class="input-width-border with-select"/>
          <div class="element-box-select">
            <el-select v-model="item['width-type']">
              <el-option value="px"/>
              <el-option value="%"/>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="item.hasOwnProperty('height')"
      class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Height</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="item.height"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Top Margin</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="item['margin-top']"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <part-input v-if="isType('input')" :item="item" />
    <part-button v-if="isType('button')" :item="item"/>
    <part-select v-if="isType('select')" :item="item"/>
    <part-text-area v-if="isType('area')" :item="item"/>
    <part-checkbox v-if="isType('checkbox')" :item="item"/>
    <part-sms v-if="isType('sms')" :item="item"/>
    <part-billing v-if="isType('billing')" :item="item"/>
    <part-billing v-if="isType('shipping')" :item="item"/>
    <template v-if="item.isStyleCustom">
      <tabs-component
        v-if="isType('button') || isType('checkbox')"
        :second="isType('button') ? 'Hover' : 'Selected'"
        first="Default"/>
      <template v-if="isFirstTab">
        <part-custom-style :item="item['custom-style']" />
        <part-custom-text-style :item="item['custom-text-style']" />
        <part-custom-icon
          v-if="item['custom-icon']" :item="item['custom-icon']" />
      </template>
      <template v-if="isType('button') && !isFirstTab">
        <part-custom-style :item="item['custom-style'].hover" />
        <part-custom-text-style :item="item['custom-text-style'].hover" hover/>
        <part-custom-icon :item="item['custom-icon'].hover" />
      </template>
      <template v-if="isType('checkbox') && !isFirstTab">
        <part-custom-style :item="item['custom-style'].selected" />
        <part-custom-icon :item="item['custom-icon'].selected" />
      </template>
    </template>
    <div class="ml20 mr20 mt20">
      <template v-if="!item.isStyleCustom">
        <p class="p-button-description">
          You applied the style for the form and all element in the style now.
          You can customize each element if you need.
        </p>
        <button class="library__add-library" @click="customize">
          Customize
        </button>
      </template>
      <template v-else>
        <p class="p-button-description">
          You have set up the item. You can apply the previous form style.
        </p>
        <button class="library__add-library" @click="backFormStyle">
          Apply the form style
        </button>
      </template>
      <button class="library__add-library" @click="back">Back</button>
    </div>
  </div>
</template>

<script>
  import tabMixins from 'mixins/tabs';
  import partInput from './partsCustomize/Input';
  import partButton from './partsCustomize/Button';
  import partSelect from './partsCustomize/Select';
  import partTextArea from './partsCustomize/TextArea';
  import partCheckbox from './partsCustomize/Checkbox';
  import partBilling from './partsCustomize/Billing';
  import partSms from './partsCustomize/Sms';
  import partCustomStyle from './partsCustomize/CustomStyle';
  import partCustomTextStyle from './partsCustomize/CustomTextStyle';
  import partCustomIcon from './partsCustomize/CustomIcon';

  export default {
    components: {
      partInput,
      partButton,
      partSelect,
      partTextArea,
      partCheckbox,
      partSms,
      partBilling,
      partCustomStyle,
      partCustomTextStyle,
      partCustomIcon,
    },
    mixins: [tabMixins],
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    methods: {
      back() {
        this.$parent.itemToCustomize = null;
        this.$parent.isCustomize = false;
      },
      customize() {
        this.item.isStyleCustom = true;
      },
      backFormStyle() {
        this.item.isStyleCustom = false;
      },
      isType(type) {
        return this.item.type === type;
      },
    },
  };
</script>
