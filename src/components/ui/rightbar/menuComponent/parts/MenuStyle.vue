<template>
  <div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-9 d-flex align-items-center pr-0">
          <h3 class="settings__section__title">Distance between items</h3>
        </div>
        <div class="col-xs-3 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.style.item.default['margin-left']"
            unit="PX"
            class="input-width-border" />
        </div>
      </div>
    </div>
    <el-collapse v-if="object.style.item" class="pr-20 pl-20">
      <el-collapse-item title="Menu style" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab && object.style.item.default">
          <text-settings :object="object.style.item.default"/>
        </div>
        <div v-if="!isFirstTab && object.style.item.hover">
          <text-hover-settings :object="object.style.item.hover"/>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse v-if="object.style.container" class="pr-20 pl-20">
      <el-collapse-item title="Container" name="1">
        <align-settings :object="object"/>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex just-content-between">
              <select-with-tooltip
                v-model="object.style.container.width.type" single>
                <el-option value="full">Full Weight</el-option>
                <el-option value="custom">Custom</el-option>
              </select-with-tooltip>
            </div>
            <div
              v-show="object.style.container['width']['type'] == 'custom'"
              class="col-xs-5 d-flex just-content-end">
              <input-number-changer
                v-model.number="object.style.container['width']['custom']"
                unit="PX"
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Height</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model="object.style.container['height']"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-9 d-flex align-items-center">
              <h3 class="settings__section__title">Distance from top</h3>
            </div>
            <div class="col-xs-3 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['margin-top']"
                unit="PX"
                class="input-width-border" />
            </div>
          </div>
        </div>
        <background-settings :object="object.style.container"/>
        <shadow-settings :object="object.style.container" class="pl-20 pr-20"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import {COMMON_DATA} from 'config/common-data.js';
  import shadowSettings from 'parts/BoxShadow';
  import backgroundSettings from 'parts/BackgroundType';
  import textSettings from 'parts/Text';
  import alignSettings from 'parts/Align';
  import textHoverSettings from 'parts/TextHover';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      alignSettings,
      shadowSettings,
      textSettings,
      textHoverSettings,
      backgroundSettings,
      selectWithTooltip,
    },
    mixins: [tabMixins],
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    data() {
      return {
        hover: false,
        backgroundTypes: COMMON_DATA['background-types'],
        gradientDirections: COMMON_DATA['gradient-directions'],
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
    },
  };
</script>
