<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Line width</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model="deviceSettings.settings['border-top-width']"
              unit="PX"
              class="input-width-border" />
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Line color</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <e-color-picker
              v-model="deviceSettings.settings['border-top-color']"
              :selectors="simpleColorLib"
              no-buttons
              show-alpha
              @active-change="deviceSettings.settings['border-top-color'] = $event" />
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Style</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <select-with-tooltip
              v-model="deviceSettings.settings['border-top-style']"
              @change="typeTrigger">
              <el-option
                v-for="border in borderTypes"
                :key="border"
                :value="border">
                <div
                  :style="{'border-top-style': border}"
                  class="border-style-select"/>
              </el-option>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Width</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model="deviceSettings.settings['width']"
              :min="0"
              :max="100"
              unit="%"
              class="input-width-border" />
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Radius</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model="deviceSettings.settings['border-radius']"
              unit="PX"
              class="input-width-border" />
          </div>
        </div>
      </div>
      <margin-settings :object="deviceSettings.settings" class="pl-20 pr-20" />
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import { mapGetters } from 'vuex';
  import marginSettings from 'parts/Margin';
  import { COMMON_DATA } from 'config/common-data';
  import responsiveness from 'mixins/responsiveness';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      marginSettings,
      selectWithTooltip,
    },
    mixins: [responsiveness],
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
      borderTypes() {
        return COMMON_DATA['border-types'];
      },
    },
    methods: {
      typeTrigger() {
        if (this.deviceSettings.settings['border-top-style'] !== 'solid') {
          this.deviceSettings.settings['border-radius'] = 0;
        }
      },
    },
  };
</script>
