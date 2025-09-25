<template>
  <div class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <img class="mr10" src="~assets/images/form-item-input.svg">
          <h3 class="settings__section__title">Input</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input-number-changer
            v-model.number="items.input.count"
            :step="1"
            class="input-width-border mr10"/>
          <label class="checkbox-label radio">
            <input
              v-model="items.input.enabled"
              class="input-yes"
              type="checkbox">
            <span />
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-7 d-flex align-items-center">
          <img class="mr10" src="~assets/images/form-item-select.svg">
          <h3 class="settings__section__title">Select box</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center">
          <input-number-changer
            v-model.number="items.select.count"
            :step="1"
            class="input-width-border mr10"/>
          <label class="checkbox-label radio">
            <input
              v-model="items.select.enabled"
              class="input-yes"
              type="checkbox">
            <span />
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-7 d-flex align-items-center">
          <img class="mr10" src="~assets/images/form-item-area.svg">
          <h3 class="settings__section__title">Text area</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center">
          <input-number-changer
            v-model.number="items.area.count"
            :step="1"
            class="input-width-border mr10"/>
          <label class="checkbox-label radio">
            <input
              v-model="items.area.enabled"
              class="input-yes"
              type="checkbox">
            <span />
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-7 d-flex align-items-center">
          <img
            src="~assets/images/form-item-checkbox.svg"
            style="margin-right: 13px; margin-left: 3px;">
          <h3 class="settings__section__title">Checkbox</h3>
        </div>
        <div class="col-xs-5 d-flex align-items-center">
          <input-number-changer
            v-model.number="items.checkbox.count"
            :step="1"
            class="input-width-border mr10"/>
          <label class="checkbox-label radio">
            <input
              v-model="items.checkbox.enabled"
              class="input-yes"
              type="checkbox">
            <span />
          </label>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <img class="mr10" src="~assets/images/form-item-button.svg">
          <h3 class="settings__section__title">Button</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center">
          <input-number-changer
            v-model.number="items.button.count"
            :step="1"
            class="input-width-border mr10"/>
          <label class="checkbox-label radio">
            <input
              v-model="items.button.enabled"
              class="input-yes"
              type="checkbox">
            <span />
          </label>
        </div>
      </div>
    </div>
    <el-collapse class="pr-20 pl-20">
      <el-collapse-item title="Advanced form">
        <div class="mr20">
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div
                class="col-xs-8 d-flex align-items-center"
                style="padding-right: 0px">
                <img class="mr10" src="~assets/images/form-item-sms.svg">
                <h3 class="settings__section__title">SMS Reminder</h3>
              </div>
              <div class="col-xs-4 d-flex align-items-center">
                <input-number-changer
                  v-model.number="items.sms.count"
                  :step="1"
                  class="input-width-border mr10"/>
                <label class="checkbox-label radio">
                  <input
                    v-model="items.sms.enabled"
                    class="input-yes"
                    type="checkbox">
                  <span />
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-8 d-flex align-items-center">
                <img class="mr10" src="~assets/images/form-item-billing.svg">
                <h3 class="settings__section__title">Billing add.</h3>
              </div>
              <div class="col-xs-4 d-flex align-items-center">
                <input-number-changer
                  v-model.number="items.bill.count"
                  :step="1"
                  class="input-width-border mr10"/>
                <label class="checkbox-label radio">
                  <input
                    v-model="items.bill.enabled"
                    class="input-yes"
                    type="checkbox">
                  <span />
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-8 d-flex align-items-center">
                <img class="mr10" src="~assets/images/form-item-shipping.svg">
                <h3 class="settings__section__title">Shipping add.</h3>
              </div>
              <div class="col-xs-4 d-flex align-items-center">
                <input-number-changer
                  v-model.number="items.ship.count"
                  :step="1"
                  class="input-width-border mr10"/>
                <label class="checkbox-label radio">
                  <input
                    v-model="items.ship.enabled"
                    class="input-yes"
                    type="checkbox">
                  <span />
                </label>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex align-items-center">
              <div class="col-xs-8 d-flex align-items-center">
                <img class="mr10" src="~assets/images/form-item-survey.svg">
                <h3 class="settings__section__title">Survey</h3>
              </div>
              <div class="col-xs-4 d-flex align-items-center">
                <input-number-changer
                  v-model.number="items.survey.count"
                  :step="1"
                  class="input-width-border mr10"/>
                <label class="checkbox-label radio">
                  <input
                    v-model="items.survey.enabled"
                    class="input-yes"
                    type="checkbox">
                  <span />
                </label>
              </div>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>

    <div class="ml20 mr20 mt20">
      <button :disabled="disabled" class="library__add-library" @click="add">
        Add items
      </button>
      <button class="library__add-library" @click="cancel">
        Cancel
      </button>
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import _cloneDeep from 'lodash.clonedeep';

  import {
    EMAIL_ITEM_INPUT,
    EMAIL_ITEM_SELECT,
    EMAIL_ITEM_AREA,
    EMAIL_ITEM_CHECKBOX,
    EMAIL_ITEM_BUTTON,
    EMAIL_ITEM_SMS,
    EMAIL_ITEM_BILLING,
    EMAIL_ITEM_SHIPPING,
  } from 'config/widgets/emailForm';
  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        items: {
          input: {count: 0, enabled: false},
          select: {count: 0, enabled: false},
          area: {count: 0, enabled: false},
          checkbox: {count: 0, enabled: false},
          button: {count: 0, enabled: false},
          sms: {count: 0, enabled: false},
          bill: {count: 0, enabled: false},
          ship: {count: 0, enabled: false},
          survey: {count: 0, enabled: false},
        },
      };
    },
    computed: {
      length() {
        let count = 0;

        if (this.items.input.enabled) count += this.items.input.count;
        if (this.items.select.enabled) count += this.items.select.count;
        if (this.items.area.enabled) count += this.items.area.count;
        if (this.items.checkbox.enabled) count += this.items.checkbox.count;
        if (this.items.button.enabled) count += this.items.button.count;
        if (this.items.sms.enabled) count += this.items.sms.count;
        if (this.items.bill.enabled) count += this.items.bill.count;
        if (this.items.ship.enabled) count += this.items.ship.count;
        if (this.items.survey.enabled) count += this.items.survey.count;

        return count;
      },
      disabled() {
        return this.length === 0;
      },
    },
    watch: {
      items: {
        handler(oldItems, newItems) {
          for (const itm in this.items) {
            if (this.items.hasOwnProperty(itm)) {
              if (newItems[itm].enabled && oldItems[itm].count === 0) {
                Vue.set(this.items[itm], 'count', 1);
              }
            }
          }
        },
        deep: true,
      },
    },
    methods: {
      add() {
        this.addToItems(this.items.input, EMAIL_ITEM_INPUT);
        this.addToItems(this.items.select, EMAIL_ITEM_SELECT);
        this.addToItems(this.items.area, EMAIL_ITEM_AREA);
        this.addToItems(this.items.checkbox, EMAIL_ITEM_CHECKBOX);
        this.addToItems(this.items.button, EMAIL_ITEM_BUTTON);

        this.addToItems(this.items.sms, EMAIL_ITEM_SMS);
        this.addToItems(this.items.bill, EMAIL_ITEM_BILLING);
        this.addToItems(this.items.ship, EMAIL_ITEM_SHIPPING);
        this.cancel();
      },
      addToItems(obj, config) {
        if (obj.enabled) {
          for (let index = 0; index < obj.count; index++) {
            this.object.items.push({
              ..._cloneDeep(config),
              'title': config.type + ' #' + (index + 1),
            });
          }
        }
      },
      cancel() {
        for (const item in this.items) {
          if (this.items.hasOwnProperty(item)) {
            this.items[item].count = 0;
            this.items[item].enabled = false;
          }
        }
        this.$parent.isAdding = false;
      },
    },
  };
</script>
