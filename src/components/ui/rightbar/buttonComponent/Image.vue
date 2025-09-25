<template>
  <div class="icon-style ml-20 mr-20">
    <tabs-component first="Default" second="Hover"/>
    <div v-if="isFirstTab">
      <div v-if="object.settings.icon.class">
        <div class="choose-image">
          <div class="row d-flex">
            <div class="col-xs-12 d-flex just-content-end align-items-center">
              <i class="icon-update" @click="selectIconTrigger()"/>
              <i class="icon-close" @click="removeIcon()"/>
            </div>
          </div>
          <div class="row">
            <div class="col">
              <div :class="object.settings.icon.class" class="selected-icon"/>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="row">
        <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
          <div class="bnt-upload w100p" @click="selectIconTrigger()">
            <i class="bnt-upload__icon" />
            <span>Add icon</span>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Icon size</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="object.settings.icon['font-size-type']">
              <el-option value="same" label="Same As Text" />
              <el-option value="custom" label="Custom" />
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Color</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <e-color-picker
              v-model="object['settings']['icon']['color']"
              :selectors="simpleColorLib"
              no-buttons
              show-alpha
              @active-change="object['settings']['icon']['color'] = $event" />
          </div>
        </div>
      </div>
      <div v-if="object['settings']['icon']['font-size-type'] == 'same'">
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Icon Distance</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['settings']['icon']['margin']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Custom size</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['settings']['icon']['font-size']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Icon Distance</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['settings']['icon']['margin']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6">
            <h3 class="settings__section__title">Align</h3>
          </div>
          <div class="col-xs-6">
            <select-with-tooltip v-model="object.settings.icon.align">
              <el-option label="Left" value="left"/>
              <el-option label="Right" value="right"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!isFirstTab">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Color</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <e-color-picker
              v-model="object['settings']['icon']['hover']['color']"
              :selectors="simpleColorLib"
              no-buttons
              show-alpha
              @active-change="
                object['settings']['icon']['hover']['color'] = $event
              "/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import choseIcons from 'components/modals/ChoseIcons';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {selectWithTooltip},
    mixins: [tabMixins],
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      ...mapActions([]),
      currentTextAlign(value) {
        if (this.object.settings['icon']['align'] === value) {
          return 'current';
        }
      },
      setTextAlign(value) {
        this.object.settings['icon']['align'] = value;
      },
      selectIconTrigger() {
        this.$bus.$emit('switchModal', choseIcons, {
          keyForChange: 'class',
          object: this.object.settings.icon,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      removeIcon() {
        this.object.settings.icon.class = '';
      },
    },
  };
</script>
