<template>
  <div class="ml-20 mr-20">
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">Theme color</h3>
        </div>
        <div class="col-xs-4 d-flex just-content-end">
          <e-color-picker
            v-model="object.theme.color"
            :selectors="simpleColorLib"
            no-buttons
            show-alpha
            @active-change="object.theme.color = $event"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">Additional Color</h3>
        </div>
        <div class="col-xs-4 d-flex just-content-end">
          <e-color-picker
            v-model="object.theme.color1"
            :selectors="simpleColorLib"
            no-buttons
            show-alpha
            @active-change="object.theme.color1 = $event"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">Additional Color 2</h3>
        </div>
        <div class="col-xs-4 d-flex just-content-end">
          <e-color-picker
            v-model="object.theme.color2"
            :selectors="simpleColorLib"
            no-buttons
            show-alpha
            @active-change="object.theme.color2 = $event"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">Block buttons</h3>
        </div>
        <div class="col-xs-4 d-flex just-content-end">
          <label class="checkbox-label">
            <input
              v-model="object.theme.block"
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
          <h3 class="settings__section__title">Size</h3>
        </div>
        <div class="col-xs-5">
          <div class="element-box-select">
            <el-select v-model="object.theme.size">
              <el-option value="xs" label="XS"/>
              <el-option value="sm" label="SM"/>
              <el-option value="md" label="MD"/>
              <el-option value="lg" label="LG"/>
            </el-select>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-4 d-flex align-items-center">
          <h3 class="settings__section__title">Theme</h3>
        </div>
        <div class="col-xs-8">
          <select-with-tooltip v-model="object.theme.name">
            <el-option value="unite"/>
            <el-option value="float"/>
            <el-option value="pill"/>
            <el-option value="material"/>
            <el-option value="slant"/>
            <el-option value="minimal"/>
            <el-option value="bordered"/>
            <el-option value="simple"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    computed: {
      ...mapGetters([
        'simpleColorLib',
      ]),
      object() {
        return this.$store.getters.currentComponent.settings;
      },
    },
  };
</script>
