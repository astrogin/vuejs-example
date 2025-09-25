<template>
  <div class="icon-style ml-20 mr-20">
    <div v-if="object.settings.style.icon.class">
      <div class="choose-image">
        <div class="row d-flex">
          <div class="col-xs-7">
            <h3 class="settings__section__title">Icon</h3>
          </div>
          <div class="col-xs-5 d-flex just-content-end align-items-center">
            <i class="icon-update" @click="selectIconTrigger()"/>
            <i class="icon-close" @click="removeIcon()"/>
          </div>
        </div>
        <div class="row">
          <div class="col">
            <div
              :class="object.settings.style.icon.class"
              class="selected-icon"/>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <div class="bnt-upload w100p" @click="selectIconTrigger()">
          <i class="bnt-upload__icon" />
          <span>Add icon</span>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Align</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="object.settings.style.icon.align">
            <el-option label="Left" value="left"/>
            <el-option label="Right" value="right"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Size</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object['settings']['style']['icon']['font-size']"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row d-flex align-items-center">
        <div class="col-xs-5 d-flex align-items-center">
          <h3 class="settings__section__title">Color</h3>
        </div>
        <div class="col-xs-7 d-flex align-items-center just-content-end">
          <e-color-picker
            v-model="object['settings']['style']['icon']['color']"
            :selectors="simpleColorLib"
            no-buttons
            show-alpha
            @active-change="
            object['settings']['style']['icon']['color'] = $event"/>
        </div>
      </div>
    </div>
    <div class="modal-sidebar__settings-item">
      <div class="row">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">Space to text</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input-number-changer
            v-model.number="object['settings']['style']['icon']['margin']"
            unit="PX"
            class="input-width-border"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import choseIcons from 'components/modals/ChoseIcons';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      selectWithTooltip,
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    methods: {
      ...mapActions([]),
      selectIconTrigger() {
        this.$bus.$emit('switchModal', choseIcons, {
          keyForChange: 'class',
          object: this.object.settings.style.icon,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      removeIcon() {
        this.object.settings.style.icon.class = '';
      },
    },
  };
</script>
