<template>
  <div>
    <el-collapse v-if="!popup">
      <el-collapse-item title="Enter animation" name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <h3 class="settings__section__title">Effect</h3>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <select-with-tooltip v-model.lazy="object.animation.enter.effect">
                <el-option
                  v-for="(value, index) in effects.enter"
                  :value="value.name"
                  :key="index"
                  :label="value.name" />
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Duration</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['animation']['enter']['duration']"
                unit="sec."
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <h3 class="settings__section__title">Start</h3>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <select-with-tooltip v-model.lazy="object.animation.enter.start">
                <el-option
                  v-for="(value, index) in object.animation.enter.starts"
                  :value="value.name"
                  :key="index"
                  :label="value.name" />
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Starting delay</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['animation']['enter']['startingDelay']"
                unit="sec."
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </el-collapse-item>
      <el-collapse-item title="Spark animation" name="2">
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <h3 class="settings__section__title">Effect</h3>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <select-with-tooltip v-model.lazy="object.animation.spark.effect">
                <el-option
                  v-for="(value, index) in effects['spark']"
                  :value="value.name"
                  :key="index"
                  :label="value.name" />
              </select-with-tooltip>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Duration</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['animation']['spark']['duration']"
                unit="sec."
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Start delay</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['animation']['spark']['delay']"
                unit="sec."
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Repeat</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['animation']['spark']['repeat']"
                class="input-width-border"/>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-7 d-flex align-items-center">
              <h3 class="settings__section__title">Repeat delay</h3>
            </div>
            <div class="col-xs-5 d-flex align-items-center just-content-end">
              <input-number-changer
                v-model.number="object['animation']['spark']['repeatDelay']"
                unit="sec."
                class="input-width-border"/>
            </div>
          </div>
        </div>
      </el-collapse-item>
      <el-collapse-item title="Mouse hover animation" name="3">
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <h3 class="settings__section__title">Effect</h3>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <select-with-tooltip
                v-model.lazy="object.animation.mouseHover.effect">
                <el-option
                  v-for="(value, index) in effects['mouseHover']"
                  :value="value.name"
                  :key="index"
                  :label="value.name" />
              </select-with-tooltip>
            </div>
            <div class="col-xs-12">
              <div
                id="hover_anim_preview"
                :class="mouseHoverClass"
                class="w100p">
                HOVER ME
              </div>
            </div>
          </div>
        </div>
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-xs-8">
              <h3 class="settings__section__title">Preview on element</h3>
            </div>
            <div class="col-xs-4 d-flex align-items-center just-content-end">
              <label class="checkbox-label">
                <input
                  v-model.lazy="object.animation.mouseHover.previewOnElement"
                  class="input-yes"
                  type="checkbox">
                <span/>
              </label>
            </div>
          </div>
        </div>
      </el-collapse-item>
      <el-collapse-item title="Loop animation" name="4">
        <div class="modal-sidebar__settings-item">
          <div class="row">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <h3 class="settings__section__title">Effect</h3>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6">
              <select-with-tooltip v-model.lazy="object.animation.loop.effect">
                <el-option
                  v-for="(value, index) in effects['loop']"
                  :value="value.name"
                  :key="index"
                  :label="value.name" />
              </select-with-tooltip>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <div v-else>
      <el-collapse>
        <el-collapse-item title="Animation" name="1">
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-5 d-flex align-items-center">
                <h3 class="settings__section__title">Effect</h3>
              </div>
              <div class="col-xs-7 d-flex align-items-center  just-content-end">
                <select-with-tooltip
                  v-model.lazy="object.animation.enter.effect">
                  <el-option
                    v-for="(value, index) in effects.enter"
                    :key="index"
                    :label="value.name"
                    :value="value.name"/>
                </select-with-tooltip>
              </div>
            </div>
          </div>
          <div class="modal-sidebar__settings-item">
            <div class="row">
              <div class="col-xs-7 d-flex align-items-center">
                <h3 class="settings__section__title">Duration</h3>
              </div>
              <div class="col-xs-5 d-flex align-items-center just-content-end">
                <input-number-changer
                  v-model.number="object['animation']['enter']['duration']"
                  unit="sec."
                  class="input-width-border"/>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>


<script>
  import {COMMON_DATA} from 'config/common-data.js';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      object: {
        type: Object,
        required: true,
      },
      popup: {
        type: null,
        default: false,
      },
    },
    data() {
      return {
        effects: COMMON_DATA['animation-lists'],
      };
    },
    computed: {
      mouseHoverClass: function() {
        return 'hvr-' + this.object['animation']['mouseHover']['effect']
          .replace(/ /g, '-').toLowerCase();
      },
    },
  };
</script>
