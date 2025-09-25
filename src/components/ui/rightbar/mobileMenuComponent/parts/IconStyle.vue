<template>
  <div class="ml-20 mr-20">
    <align-settings :object="object" />
    <el-collapse class="pr-20 pl-20">
      <el-collapse-item title="Shape" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab">
          <div
            class="modal-sidebar__settings-item modal-sidebar__settings-text">
            <div
              :class="{'acitve-coefficient': object.style.btn.proportionsSize !== false}"
              class="text-size"
              @click="setProportionsSize"/>
            <div class="row mb-20">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Width</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="object.style.btn['width']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Height</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <div class="input">
                  <input-number-changer
                    v-model.number="object.style.btn['height']"
                    unit="PX"
                    class="input-width-border"/>
                </div>
              </div>
            </div>
          </div>
          <background-settings :object="object.style.btn" no-img/>
          <border-settings :object="object.style.btn" class="pl-20 pr-20"/>
          <radius-settings :object="object.style.btn"/>
          <shadow-settings :object="object.style.btn" class="pl-20 pr-20"/>
        </div>
        <div v-if="!isFirstTab">
          <background-settings :object="object.style.btn.hover"/>
          <border-settings
            :object="object.style.btn.hover"
            class="pl-20 pr-20"/>
          <shadow-settings
            :object="object.style.btn.hover"
            class="pl-20 pr-20"/>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="pr-20 pl-20">
      <el-collapse-item title="Lines" name="1">
        <tabs-component first="Default" second="Hover"/>
        <div v-if="isFirstTab">
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Line thickness</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="object.style.btn['thickness']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div>
          <!-- <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Line distance</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="object.style.btn['distance']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div> -->

          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Color</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <e-color-picker
                  v-model="object.style.btn['color']"
                  :selectors="simpleColorLib"
                  no-buttons
                  show-alpha
                  @active-change="object.style.btn['color'] = $event"/>
              </div>
            </div>
          </div>
        </div>
        <div v-if="!isFirstTab">
          <!-- <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Line distance</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="object.style.btn.hover['distance']"
                  unit="PX"
                  class="input-width-border"/>
              </div>
            </div>
          </div> -->

          <div class="modal-sidebar__settings-item">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Color</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <e-color-picker
                  v-model="object.style.btn.hover['color']"
                  :selectors="simpleColorLib"
                  no-buttons
                  show-alpha
                  @active-change="object.style.btn.hover['color'] = $event"/>
              </div>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import borderSettings from 'parts/Border';
  import shadowSettings from 'parts/BoxShadow';
  import deviceSwitcher from 'parts/responsiveness/DeviceSwitcher';
  import backgroundSettings from 'parts/BackgroundType';
  import radiusSettings from 'parts/Radius';
  import alignSettings from 'parts/Align';
  import tabMixins from 'mixins/tabs';

  export default {
    components: {
      borderSettings,
      alignSettings,
      shadowSettings,
      deviceSwitcher,
      backgroundSettings,
      radiusSettings,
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
      };
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
      proportions() {
        return (this.object.style.btn !== undefined) ? {
          width: this.object.style.btn['width'],
          height: this.object.style.btn['height'],
        } : null;
      },
    },
    watch: {
      'proportions': function(n, o) {
        if (this.object && this.object.style.btn.proportionsSize !== false) {
          if (o.width !== n.width) {
            this.object.style.btn.height = Math.max(n.width + this.object.style.btn.proportionsSize, 0);
          } else if (o.height !== n.height) {
            this.object.style.btn.width = Math.max(n.height - this.object.style.btn.proportionsSize, 0);
          }
        }
      },
    },
    methods: {
      setProportionsSize() {
        const stl = this.object.style.btn;
        let coefficient = stl.height - stl.width;
        stl.proportionsSize =
        (coefficient !== stl.proportionsSize) ? coefficient : false;
      },
    },
  };
</script>
