<template>
  <div v-if="object.style" class="mobile-menu-style">
    <div class="modal-sidebar__settings-item">
      <div v-if="object.style.navInside" class="row">
        <div class="col-xs-9 d-flex align-items-center">
          <h3 class="settings__section__title">Distance from top</h3>
        </div>
        <div class="col-xs-3 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.style.navInside['padding-top']"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
      <div class="row">
        <div class="col-xs-9 d-flex align-items-center pr-0">
          <h3 class="settings__section__title">Distance between items</h3>
        </div>
        <div class="col-xs-3 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object.style.item['margin-top']"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <el-collapse class="pr-20 pl-20">
      <el-collapse-item title="Menu style" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab">
          <text-settings :object="object.style.item"/>
        </div>
        <div v-if="!isFirstTab">
          <text-hover-settings :object="object.style.item.hover"/>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse v-if="object.style.itemSub" class="pr-20 pl-20">
      <el-collapse-item title="Submenu style" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab">
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Padding left</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="object.style.itemSub.link['padding-left']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <text-settings :object="object.style.itemSub.link"/>
        </div>
        <div v-if="!isFirstTab">
          <text-hover-settings :object="object.style.itemSub.link.hover"/>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse v-if="object.style.container.width" class="pr-20 pl-20">
      <el-collapse-item title="Container" name="1">
        <align-settings :object="object.style.container" />
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex just-content-between">
              <select-with-tooltip
                v-model="object.style.container.width.type" single>
                <el-option value="full" label="Full Width" />
                <el-option value="custom" label="Custom Width" />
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
        <div
          v-show="object.style.container['width']['type'] == 'custom'"
          class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Box align</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <select-with-tooltip v-model="object.style.container.align">
                <el-option value="left" label="Left"/>
                <el-option value="right" label="Right"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex just-content-between">
              <select-with-tooltip
                v-model="object.style.container.height.type" single>
                <el-option value="full" label="Full Height" />
                <el-option value="custom" label="Custom Height" />
              </select-with-tooltip>
            </div>
            <div
              v-show="object.style.container['height']['type'] == 'custom'"
              class="col-xs-5 d-flex just-content-end">
              <input-number-changer
                v-model.number="object.style.container['height']['custom']"
                unit="%"
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <background-settings :object="object.style.container"/>
        <shadow-settings :object="object.style.container" class="pl-20 pr-20"/>
      </el-collapse-item>
    </el-collapse>
    <el-collapse v-if="object.style.navClose" class="pr-20 pl-20">
      <el-collapse-item title="Close" name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-4 d-flex align-items-center">
              <h3 class="settings__section__title">Position</h3>
            </div>
            <div class="col-xs-8 d-flex align-items-center just-content-end">
              <select-with-tooltip v-model="object.style.navClose.position">
                <el-option value="bottom-center" label="Bottom center"/>
                <el-option value="top-left" label="Top left"/>
                <el-option value="top-right" label="Top right"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Type</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <select-with-tooltip v-model="object.style.navClose.type">
                <el-option value="fa-angle-up" label="Arrow"/>
                <el-option value="fa-times" label="Times"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row d-flex align-items-center">
            <div class="col-xs-6 d-flex align-items-center">
              <h3 class="settings__section__title">Line thickness</h3>
            </div>
            <div class="col-xs-6 d-flex align-items-center just-content-end">
              <select-with-tooltip v-model="object.style.navClose.thickness">
                <el-option label="Bold" value="fas"/>
                <el-option label="Normal" value="far"/>
                <el-option label="Light" value="fal"/>
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item modal-sidebar__settings-item_color">
          <div class="row d-flex">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Color</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <e-color-picker
                v-model="object.style.navClose['arrow-color']"
                :selectors="simpleColorLib"
                no-buttons
                show-alpha
                @active-change="object.style.navClose['arrow-color'] = $event" />
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
  import textSettings from 'parts/Text';
  import shadowSettings from 'parts/BoxShadow';
  import backgroundSettings from 'parts/BackgroundType';
  import textHoverSettings from 'parts/TextHover';
  import alignSettings from 'parts/Align';
  import {mapGetters} from 'vuex';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      textSettings,
      alignSettings,
      shadowSettings,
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
    computed: {
      ...mapGetters(['simpleColorLib']),
    },
  };
</script>
