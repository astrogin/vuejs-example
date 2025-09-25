<template>
  <el-collapse class="pr-20 pl-20">
    <el-collapse-item title="Icon">
      <div v-if="item.class">
        <div class="choose-image">
          <div class="row d-flex">
            <div class="col-xs-12 d-flex just-content-end align-items-center">
              <i class="icon-update" @click="selectIconTrigger()"/>
              <i class="icon-close" @click="removeIcon()"/>
            </div>
          </div>
          <div class="row">
            <div class="col">
              <div :class="item.class" class="selected-icon"/>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="item.class == ''" class="row">
        <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
          <div class="bnt-upload w100p" @click="selectIconTrigger()">
            <i class="bnt-upload__icon" />
            <span>Add icon</span>
          </div>
        </div>
      </div>
      <div v-if="item.align" class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-6">
            <h3 class="settings__section__title">Align</h3>
          </div>
          <div class="col-xs-6">
            <select-with-tooltip v-model="item.align">
              <el-option label="Left" value="left"/>
              <el-option label="Right" value="right"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
      <div
        v-if="item.hasOwnProperty('font-size')"
        class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-6 d-flex align-items-center">
            <h3 class="settings__section__title">Size</h3>
          </div>
          <div class="col-xs-6 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="item['font-size']"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div v-if="item.color" class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-5 d-flex align-items-center">
            <h3 class="settings__section__title">Color</h3>
          </div>
          <div class="col-xs-7 d-flex align-items-center just-content-end">
            <e-color-picker
              v-model="item.color"
              :selectors="simpleColorLib"
              no-buttons
              show-alpha
              @active-change="item.color = $event"/>
          </div>
        </div>
      </div>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import {mapGetters} from 'vuex';
  import choseIcons from 'components/modals/ChoseIcons';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {selectWithTooltip},
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    computed: {
      ...mapGetters(['simpleColorLib']),
    },
    methods: {
      selectIconTrigger() {
        this.$bus.$emit('switchModal', choseIcons, {
          keyForChange: 'class',
          object: this.item,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      removeIcon() {
        this.item.class = '';
      },
    },
  };
</script>
