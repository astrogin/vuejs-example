<template>
  <div v-if="object">
    <div class="modal-sidebar__settings-item">
      <div v-if="object.style" class="row">
        <div class="col-xs-8 d-flex align-items-center">
          <h3 class="settings__section__title">Distance from top</h3>
        </div>
        <div class="col-xs-4 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.style.subitem['padding-top']"
            unit="PX"
            class="input-width-border" />
        </div>
      </div>
      <!-- <div class="row">
        <div class="col-xs-9 d-flex align-items-center pr-0">
          <h3 class="settings__section__title">Distance between items</h3>
        </div>
        <div class="col-xs-3 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.style.subitem.default['margin-top']"
            unit="PX"
            class="input-width-border" />
        </div>
      </div> -->
    </div>
    <el-collapse class="pr-20 pl-20">
      <el-collapse-item title="Menu style" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab">
          <text-settings :object="object.style.subitem.default"/>
        </div>
        <div v-if="!isFirstTab">
          <text-hover-settings :object="object.style.subitem.hover"/>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="pr-20 pl-20">
      <el-collapse-item title="Container" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab">
          <align-settings :object="object.style.subitem" />
          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex just-content-between">
                <select-with-tooltip
                  v-model="object.style.subitem.container.width.type" single>
                  <el-option
                    v-for="type in containerWidthTypes"
                    :key="type.name"
                    :value="type.name"
                    :label="type.label" />
                </select-with-tooltip>
              </div>
              <div
                v-show="object.style.subitem.container['width']['type'] ===
                'custom'"
                class="col-xs-5 d-flex just-content-end">
                <input-number-changer
                  v-model.number="object.style.subitem.container.width.custom"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <background-settings :object="object.style.subitem.container" />
          <shadow-settings
            :object="object.style.subitem.container"
            class="pl-20 pr-20"/>
        </div>
        <div v-if="!isFirstTab">
          <background-settings :object="object.style.subitem.hover" />
          <shadow-settings
            :object="object.style.subitem.hover"
            class="pl-20 pr-20"/>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import shadowSettings from 'parts/BoxShadow';
  import {COMMON_DATA} from 'config/common-data.js';
  import textSettings from 'parts/Text';
  import alignSettings from 'parts/Align';
  import textHoverSettings from 'parts/TextHover';
  import backgroundSettings from 'parts/BackgroundType';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      shadowSettings,
      alignSettings,
      textSettings,
      textHoverSettings,
      backgroundSettings,
      selectWithTooltip,
    },
    mixins: [tabMixins],
    props: {
      object: {
        type: null,
        default: {},
      },
    },
    data() {
      return {
        hover: false,
        containerWidthTypes: COMMON_DATA['container-width-types'],
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
    },
  };
</script>
