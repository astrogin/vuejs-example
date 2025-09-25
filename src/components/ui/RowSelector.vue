<template>
  <div class="b-settings modal_select-col">
    <div slot="modal-header" class="modal-header">
      <h4 class="modal-title">
        <div>
          <span>how much columns</span>
        </div>
      </h4>
    </div>
    <div slot="modal-body" class="modal-body">
      <div class="select-col">
        <span
          v-for="(layout, index) in settingsConfig"
          :key="index"
          :class="{'is-active': layout == currentLayout}"
          class="select-col_item"
          @click="selectRowLayout(layout)">
          {{ layout.sum }}
        </span>
      </div>
      <hr>
      <h3 class="select-padding_title">Paddings</h3>
      <div class="box-switch">
        <span
          :class="{'switch-active': !isPaddingCol}"
          class="switch_off">off</span>
        <label class="switch">
          <input v-model="isPaddingCol" type="checkbox">
          <span class="slider" @click="isPaddingCol = !isPaddingCol"/>
        </label>
        <span
          :class="{'switch-active': isPaddingCol}"
          class="switch__on">on</span>
      </div>
    </div>
    <button
      class="col-create btn-col-create-animation animation"
      @click="addContainerTrigger">
      Create
    </button>
  </div>
</template>


<script>
  import ROW_SELECTOR_CONFIG from 'config/grid/row-selector';
  import { COMPONENTS_CONFIG } from 'config/components';
  import { mapGetters, mapActions } from 'vuex';
  import selectTemplate from 'components/modals/SelectTemplate';

  export default {
    name: 'rowSelector',
    components: {},
    props: {
      containerIndex: {
        type: null,
        default: null,
      },
      containerId: {
        type: null,
        default: null,
      },
      rowId: {
        type: null,
        default: null,
      },
      rowIndex: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        settingsConfig: ROW_SELECTOR_CONFIG,
        currentLayout: {},
        form: {
          type: '12',
          settings: COMPONENTS_CONFIG.row,
        },
        isPaddingCol: false,
      };
    },
    computed: {
      ...mapGetters([
      ]),
    },
    created() {
      this.$set(this, 'currentLayout', ROW_SELECTOR_CONFIG[0]);
    },
    methods: {
      ...mapActions([
        'addRow',
        'removeRow',
        'addContainer',
        'removeContainer',
      ]),
      cancelTrigger() {
        this.$emit('out');
      },
      selectRowLayout(layout) {
        this.currentLayout = layout;
      },
      addContainerTrigger() {
        this.form.type = this.currentLayout.tpl;
        this.form.isPaddingCol = this.isPaddingCol;
        this.addRow({
          data: this.form,
          containerId: this.containerId,
          containerIndex: this.containerIndex,
          rowIndex: this.rowIndex,
        });
        this.$nextTick(() => {
          this.$emit('out');
        });
      },
      selectTemplateTrigger() {
        this.$bus.$emit('switchModal', selectTemplate, {
          containerId: this.container,
        }, {
          title: 'Add row',
          large: true,
        });
      },
    },
  };
</script>
