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
          :class="{'is-active': layout == currentLayout}"
          :key="index"
          class="select-col_item"
          @click="addRowTrigger(layout)">
          {{ layout.sum }}
        </span>
      </div>
      <hr>
      <h3 class="select-padding_title">Row width</h3>
      <div class="row row-width-switch">
        <div class="col-xs-6 option">
          <h4 :class="{'selected': form.type === 'boxed'}"
              class="modal-title"
              @click="form.type = 'boxed'">Boxed</h4>
        </div>
        <div class="col-xs-6 option">
          <h4 :class="{'selected': form.type === 'full'}"
              class="modal-title"
              @click="form.type = 'full'">Full width</h4>
        </div>
      </div>
      <hr>
      <h3 class="select-padding_title">Paddings</h3>
      <div class="box-switch">
        <span :class="{'switch-active': !isPaddingCol}" class="switch_off">
          off
        </span>
        <label class="switch">
          <input v-model="isPaddingCol" type="checkbox">
          <span class="slider" />
        </label>
        <span :class="{'switch-active': isPaddingCol}" class="switch__on">
          on
        </span>
      </div>
    </div>
    <button
      class="col-create btn-col-create-animation animation"
      @click="addContainerTrigger">Create</button>
    <h4 class="modal-title">
      <div>
        <span>or</span>
      </div>
    </h4>
    <button
      class="col-create btn-col-create-animation animation"
      @click="useTemplateTrigger">use template</button>
  </div>
</template>

<script>
  import selectTemplate from 'components/modals/SelectTemplate';
  import ROW_SELECTOR_CONFIG from 'config/grid/row-selector';
  import { COMPONENTS_CONFIG } from 'config/components';
``

  export default {
    name: 'rowSelector',
    props: {
      containerIndex: {
        type: null,
        default: undefined,
      },
      container: {
        type: null,
        default: null,
      },
      rowId: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        config: {
          options: [
            { label: 'Normal', value: 'normal' },
            { label: 'Full Width', value: 'full' },
          ],
        },
        form: {
          type: 'full',
          settings: COMPONENTS_CONFIG.container,
        },
        formLayout: {
          type: '12',
          settings: COMPONENTS_CONFIG.row,
        },
        settingsConfig: ROW_SELECTOR_CONFIG,
        currentLayout: {},
        isPaddingCol: false,
      };
    },
    created() {
      this.$set(this, 'currentLayout', ROW_SELECTOR_CONFIG[0]);
      setTimeout(
        () => window.addEventListener('click', this.cancelTrigger), 10,
      );
    },
    methods: {
      ...mapActions([
        'addRow',
        'removeRow',
        'addContainer',
        'removeContainer',
      ]),
      addRowTrigger(layout) {
        this.currentLayout = layout;
      },
      cancelTrigger() {
        this.$emit('out');
        window.removeEventListener('click', this.cancelTrigger);
      },
      useTemplateTrigger() {
        this.$bus.$emit('switchModal', selectTemplate, {
          containerIndex: this.containerIndex,
        }, { xl: true, effect: 'in dark-back' });
      },
      addContainerTrigger() {
        this.formLayout.type = this.currentLayout.tpl;
        this.formLayout.settings.type = this.form.type;
        this.formLayout.isPaddingCol = this.isPaddingCol;
        this.addContainer({
          data: this.form,
          formLayout: this.formLayout,
          containerIndex: this.containerIndex,
        });
        this.$nextTick(() => {
          this.$emit('out');
        });
      },
    },
  };
</script>
