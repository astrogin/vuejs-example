<template>
  <div
    :id="id"
    :class="[mouseHoverClass, settings.type, isSelected]"
    :reactive-mark="animSetMarkForReactive"
    class="b-row-wr"
    @click.prevent="selectElement">
    <div v-if="!isStatic" class="b-row__controls right">
      <div class="b-row__btn" @click="moveRowDown({
        containerId: containerId,
        containerIndex: containerIndex,
        rowIndex: rowIndex,
        rowId: id})">
        <font-awesome-icon :icon="['far', 'long-arrow-alt-down']" />
      </div>
      <div class="b-row__btn" @click="moveRowUp({
        containerId: containerId,
        containerIndex: containerIndex,
        rowIndex: rowIndex,
        rowId: id})">
        <font-awesome-icon :icon="['far', 'long-arrow-alt-up']" />
      </div>
    </div>
    <div :style="inlineStyles" class="b-row">
      <div class="b-row__items">
        <div class="container-fluid">
          <div class="row">
            <div
              v-for="(item, index) in columns"
              :key="index"
              :class="
                ['col-sm-'+item.widthType,
                 {'p-0': (!data.isPaddingCol && item.widthType != 12)}]
              ">
              <column :id="item.id" :settings="item.settings"/>
            </div>
          </div>
        </div>
      </div>
      <row-selector
        v-if="!columns.length && !isStatic"
        :container="containerId"
        :container-index="containerIndex"
        :row-id="id"
        :row-index="rowIndex"/>
    </div>

    <a
      v-if="!isStatic"
      href="#"
      class="btn-add-object row-add"
      @click="addRowTrigger()">
      <i class="material-icons">add</i>
    </a>
  </div>
</template>

<script>
  import column from 'components/grid/Column';
  import rowSelector from 'components/ui/RowSelector';
  import {mapActions} from 'vuex';
  import {COMPONENTS_CONFIG} from 'config/components';
  import {getInlineStyles} from 'utils/utils.js';
  import {animations} from 'mixins/animations.js';
  import {tools} from 'mixins/tools.js';

  export default {
    name: 'row',
    components: {
      column,
      rowSelector,
    },
    mixins: [animations, tools],
    props: {
      id: {
        type: null,
        default: null,
      },
      settings: {
        type: null,
        default: null,
      },
      data: {
        type: null,
        default: null,
      },
      rowIndex: {
        type: null,
        default: null,
      },
      containerId: {
        type: null,
        default: null,
      },
      containerIndex: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        settingsConfig: COMPONENTS_CONFIG.row,
        elType: 'row',
      };
    },
    computed: {
      columns() {
        return this.$store.getters.nColumns(this.id);
      },
      inlineStyles() {
        return getInlineStyles(this.settings);
      },
    },
    methods: {
      ...mapActions([
        'moveRowDown',
        'moveRowUp',
        'addRowEmptyRow',
        'removeRow',
        'copyRow',
      ]),
      addRowTrigger() {
        this.$bus.$emit('switchModal', rowSelector, {
          containerId: this.containerId,
          containerIndex: this.containerIndex,
          rowIndex: this.rowIndex,
        });
      },
    },
  };
</script>
