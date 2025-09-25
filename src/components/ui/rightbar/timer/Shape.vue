<template>
  <div>
    <device-switcher />
    <div v-if="object && deviceSettings" class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Divider</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <label class="checkbox-label">
              <input
                v-model="deviceSettings.settings.settings.divider"
                class="input-yes" type="checkbox">
              <span/>
            </label>
          </div>
        </div>
      </div>
      <el-collapse class="pr-20 pl-20">
        <el-collapse-item title="Space between" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Horizontal</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="deviceSettings.settings.style.hdistance"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Vertical</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="deviceSettings.settings.style.vdistance"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
      <el-collapse class="pr-20 pl-20">
        <el-collapse-item title="Paddings" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Horizontal</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="deviceSettings.settings.style.hpadding"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Vertical</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="deviceSettings.settings.style.vpadding"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
      <el-collapse class="pr-20 pl-20">
        <el-collapse-item title="Items background" name="1">
          <background-settings :object="deviceSettings.settings.style" no-img/>
          <radius-settings
            :object="deviceSettings.settings.style"
            class="pl-20 pr-20"/>
          <border-settings
            :object="deviceSettings.settings.style"
            class="pl-20 pr-20"/>
          <shadow-settings
            :object="deviceSettings.settings.style"
            class="pl-20 pr-20"/>
        </el-collapse-item>
      </el-collapse>
      <disable-settings-dialog v-show="disableable" :object="object" />
    </div>
    <custom-settings-dialog v-else :object="object" />
  </div>
</template>

<script>
  import { mapGetters } from 'vuex';
  import borderSettings from 'parts/Border';
  import radiusSettings from 'parts/Radius';
  import shadowSettings from 'parts/BoxShadow';
  import backgroundSettings from 'parts/BackgroundType';
  import responsiveness from 'mixins/responsiveness';

  export default {
    components: {
      shadowSettings,
      borderSettings,
      radiusSettings,
      backgroundSettings,
    },
    mixins: [responsiveness],
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
