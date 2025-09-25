<template>
  <div v-if="object">
    <div v-if="showAttention" class="right-bar-loading-block" />
    <div class="ml-20 mr-20">
      <div class="modal-sidebar__settings-item">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Number of columns</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <div class="element-box-select">
              <el-select :value="columns.length">
                <el-option
                  v-for="(item, index) in rowSelectorConfig"
                  :key="index"
                  :value="item.sum"
                  @click.native="changeColumns(index)"/>
              </el-select>
            </div>
          </div>
          <div v-if="showAttention" class="col-xs-12 attention-message-container">
            <p>
              <strong>ATTENTION: </strong>
              if you will choose the number of
              columns less then now, the
              content in extra columns is removed.
            </p>
            <button class="btn-custom-cancel btn-custom-sm" @click="cancelAttention">
              Cancel
            </button>
            <button class="btn-custom-continue btn-custom-sm" @click="continueAttention">
              Continue
            </button>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item">
        <div class="row d-flex align-items-center">
          <div class="col-xs-4 d-flex align-items-center">
            <h3 class="settings__section__title">Width</h3>
          </div>
          <div class="col-xs-8 d-flex align-items-center just-content-end">
            <select-with-tooltip v-model="object.settings.type">
              <el-option label="Full" value="full"/>
              <el-option label="Boxed" value="boxed"/>
              <el-option label="Boxed small" value="boxed_small"/>
              <el-option label="Boxed extra small" value="boxed_extra_small"/>
            </select-with-tooltip>
          </div>
        </div>
      </div>
    </div>
    <part-style :object="object.settings"/>
    <part-size :object="object.settings"/>
  </div>
</template>


<script>
  import { mapActions } from 'vuex';
  import partStyle from 'parts/Style';
  import ROW_SELECTOR_CONFIG from 'config/grid/row-selector';
  import selectWithTooltip from 'parts/SelectWithTooltip';
  import partSize from 'parts/Size';

  export default {
    components: {
      partStyle,
      selectWithTooltip,
      partSize,
    },
    data() {
      return {
        showAttention: false,
        tempColumnsCount: null,
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentRow;
      },
      rowSelectorConfig() {
        return ROW_SELECTOR_CONFIG;
      },
      columns() {
        return this.$store.getters.nColumns(this.object.id);
      },
    },
    methods: {
      ...mapActions([
        'setNewColumnCountToRow',
      ]),
      changeColumns(value) {
        const columnModel = ROW_SELECTOR_CONFIG[value];
        const columnsCount = this.columns.length;
        const row = this.object;

        if (columnModel.sum < columnsCount && this.showAttention === false) {
          this.showAttention = true;
          this.tempColumnsCount = value;
          return;
        }

        if (columnsCount !== columnModel.sum) {
          this.setNewColumnCountToRow({ row, columnModel });
        }
      },
      cancelAttention() {
        this.showAttention = false;
      },
      continueAttention() {
        this.changeColumns(this.tempColumnsCount);
        this.showAttention = false;
      },
    },
  };
</script>
