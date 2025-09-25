<template>
  <div class="ml-20 mr-20">
    <device-switcher />
    <div v-if="object && deviceSettings">
      <tabs-component first="Default" second="Hover"/>
      <div v-if="isFirstTab">
        <background-settings :object="deviceSettings.settings.container"/>
        <radius-settings :object="deviceSettings.settings.container"/>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Width</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['settings']['container']['width']"
                class="input-width-border with-select"/>
              <div class="element-box-select">
                <el-select v-model="object.settings.container['width-type']">
                  <el-option value="px"/>
                  <el-option value="%"/>
                </el-select>
              </div>
            </div>
          </div>
        </div>
        <border-settings
          :object="deviceSettings.settings.container"
          class="pl-20 pr-20"/>
        <shadow-settings
          :object="deviceSettings.settings.container"
          class="pl-20 pr-20"/>
      </div>
      <div v-if="!isFirstTab">
        <background-settings :object="deviceSettings.settings.container.hover"/>
        <border-settings
          :object="deviceSettings.settings.container.hover"
          class="pl-20 pr-20"/>
        <shadow-settings
          :object="deviceSettings.settings.container.hover"
          class="pl-20 pr-20"/>
      </div>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" class="pl-20 pr-20" />
  </div>
</template>

<script>
  import { mapGetters } from 'vuex';
  import backgroundSettings from 'parts/BackgroundType';
  import radiusSettings from 'parts/Radius';
  import borderSettings from 'parts/Border';
  import shadowSettings from 'parts/BoxShadow';
  import responsiveness from 'mixins/responsiveness';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      backgroundSettings,
      borderSettings,
      shadowSettings,
      radiusSettings,
    },
    mixins: [responsiveness, tabMixins],
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
