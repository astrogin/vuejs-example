<template>
  <div>
    <device-switcher v-if="!deviceSettings"/>
    <div v-if="object && deviceSettings" class="icon-style ml-20 mr-20">
      <div v-if="object.settings.iconClass">
        <div class="choose-image">
          <div class="row d-flex">
            <div class="col-xs-12 d-flex just-content-end align-items-center">
              <i class="icon-update" @click="selectIconTrigger()"/>
              <i class="icon-close" @click="removeIcon()"/>
            </div>
          </div>
          <div class="row">
            <div class="col">
              <div :class="object.settings.iconClass" class="selected-icon"/>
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
      <device-switcher />
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-3">
            <h3 class="settings__section__title">Type</h3>
          </div>
          <div class="col-xs-9">
            <select-with-tooltip
              v-model="deviceSettings.settings['color_type']">
              <el-option label="Single" value="single"/>
              <el-option label="With background" value="background"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Icon size</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="deviceSettings.settings['font-size']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div
        class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Padding</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="deviceSettings.settings.padding"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Icon Color</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <e-color-picker
              v-model="deviceSettings.settings.color"
              :selectors="simpleColorLib"
              no-buttons
              show-alpha
              @active-change="deviceSettings.settings.color = $event" />
          </div>
        </div>
      </div>
      <background-settings
        v-if="iconType === 'background'"
        :object="deviceSettings.settings"
        no-img/>
      <border-settings
        :object="deviceSettings.settings"
        no-style class="pr-20 pl-20"/>
      <radius-settings
        :object="deviceSettings.settings"
        class="pr-20 pl-20"/>
      <text-shadow-settings
        :object="deviceSettings.settings"
        class="pl-20 pr-20"/>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import { mapGetters } from 'vuex';
  import choseIcons from 'components/modals/ChoseIcons';
  import textShadowSettings from 'parts/BoxShadow';
  import borderSettings from 'parts/Border';
  import radiusSettings from 'parts/Radius';
  import responsiveness from 'mixins/responsiveness';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import backgroundSettings from 'parts/BackgroundType';

  export default {
    components: {
      textShadowSettings,
      borderSettings,
      radiusSettings,
      backgroundSettings,
      selectWithTooltip,
    },
    mixins: [responsiveness],
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
      iconType() {
        return this.deviceSettings.settings.color_type;
      },
      fontSize() {
        return this.deviceSettings.settings['font-size'];
      },
    },
    watch: {
      iconType(newType) {
        if (newType === 'single') {
          this.deviceSettings.settings.background.type = 'none';
        }
      },
    },
    methods: {
      selectIconTrigger() {
        this.$bus.$emit('switchModal', choseIcons, {
          keyForChange: 'iconClass',
          object: this.object.settings,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      removeIcon() {
        this.object.settings.iconClass = '';
      },
    },
  };
</script>
