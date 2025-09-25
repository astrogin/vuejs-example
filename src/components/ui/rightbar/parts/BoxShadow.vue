<template>
  <div
    v-if="obj !== undefined"
    class="modal-sidebar__settings-item"
  >
    <div class="row d-flex">
      <div class="col-xs-7 d-flex align-items-center">
        <h3 class="settings__section__title">{{title}}</h3>
      </div>
      <div class="col-xs-5 d-flex align-items-center just-content-end">
        <label class="checkbox-label">
          <input v-model="obj.state" class="input-yes" type="checkbox" >
          <span/>
        </label>
      </div>
    </div>
    <transition name="el-zoom-in-top">
      <div v-if="obj.state">
        <div class="row mb-20 mt-20">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Width</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="obj.horizontal"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
        <div class="row mb-20">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Height</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="obj.vertical"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
        <div class="row mb-20">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Blur</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="obj.blur"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Color</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <e-color-picker
              v-model="obj.color"
              :selectors="simpleColorLib"
              no-buttons
              show-alpha
              @active-change="obj.color = $event"/>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import {COMMON_DATA} from 'config/common-data.js';

  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
      name: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        shadow: {...COMMON_DATA['box-shadow']},
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
      obj() {
        return this.object['box-shadow'];
      },
      shadowState() {
        if (this.obj === undefined) {
          return undefined;
        }
        return this.obj.state;
      },
      title() {
        let name = '';

        if (this.object['box-shadow-title']) {
          name = this.object['box-shadow-title'];
        }

        if (this.name) {
          name = this.name;
        }

        return name + ' Shadow';
      },
    },
    watch: {
      shadowState(newValue, oldValue) {
        if (newValue !== undefined) {
          if (oldValue !== newValue) {
            if (newValue) {
              this.object['box-shadow'] = {...this.shadow};
            } else {
              this.shadow = {...this.obj};
              this.object['box-shadow'] = {...COMMON_DATA['box-shadow']};
              this.object['box-shadow'].color = 'rgba(255, 255, 255, 1)';
            }
            this.object['box-shadow'].state = newValue;
          }
        }
      },
    },
  };
</script>
