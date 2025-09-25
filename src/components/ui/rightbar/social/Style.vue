<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="section-slideshow">
      <div class="modal-sidebar__settings-item">
        <draggable
          v-model="deviceSettings.settings.icons"
          :options="{draggable:'.social_item'}">
          <div
            v-for="(item, index) in deviceSettings.settings.icons"
            :key="index"
            class="social_item w100p"
            @click="item.active = !item.active">
            <i :class="item.icon" style="margin:0 5px 0 5px"/> {{item.name}}
            <div class="fr" style="width:30px; height:30px;">
              <i :class="{'o20': !item.active}" class="fa fa-check"/>
            </div>
          </div>
        </draggable>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-md-3 col-lg-3 col-sm-3 col-xs-3">
            <h3 class="settings__section__title">Type</h3>
          </div>
          <div class="col-md-9 col-lg-9 col-sm-9 col-xs-9">
            <select-with-tooltip v-model="deviceSettings['settings']['type']">
              <el-option
                v-for="type in iconTypes"
                :key="type.name"
                :value="type.name"
                :label="type.label"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div>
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
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Distance between items</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="deviceSettings.settings['distance']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </div>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>

</template>

<script>
  import { mapGetters } from 'vuex';
  import marginSettings from 'parts/Margin';
  import draggable from 'vuedraggable';
  import responsiveness from 'mixins/responsiveness';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import backgroundSettings from 'parts/BackgroundType';
  import borderSettings from 'parts/Border';
  import radiusSettings from 'parts/Radius';
  import textShadowSettings from 'parts/BoxShadow';

  export default {
    components: {
      marginSettings,
      draggable,
      selectWithTooltip,
      backgroundSettings,
      borderSettings,
      radiusSettings,
      textShadowSettings,
    },
    mixins: [responsiveness],
    data() {
      return {
        iconTypes: [
          {
            name: 'default',
            label: 'Default',
          },
          {
            name: 'square',
            label: 'Square',
          },
        ],
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
