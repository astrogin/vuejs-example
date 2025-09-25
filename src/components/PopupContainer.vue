<template>
  <div :id="id" class="b-container-wr">
    <div class="b-container text-center" >
      <div class="b-container__items">
        <div>
          <transition-group name="flip-list" tag="div" >
            <row
              v-for="(item, rowIndex) in rows"
              :id="item.id"
              :container-id="id"
              :container-index="index"
              :row-index="rowIndex"
              :settings="item.settings"
              :data="item"
              :key="item.id" />
          </transition-group>
          <row-selector
            v-if="!rows.length"
            :container-id="id"
            :container-index="index" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import row from 'components/grid/Row';
  import rowSelector from 'components/ui/RowSelector';
  import draggable from 'vuedraggable';
  import { mapActions } from 'vuex';
  import _map from 'lodash.map';

  export default {
    name: 'container',
    components: {
      row,
      draggable,
      rowSelector,
    },
    props: {
      id: {
        type: null,
        default: null,
      },
      index: {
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
      type: {
        type: String,
        default: 'normal',
      },
    },
    data() {
      return {
        dragging: false,
      };
    },
    computed: {
      rows: {
        get() {
          return this.$store.getters.nRows(this.id);
        },
        set(object) {
          this.updateRowsList({ list: _map(object, 'id'), containerId: this.id });
        },
      },
    },
    methods: {
      ...mapActions([
        'addRow',
        'removeContainer',
        'copyContainer',
        'moveContainerUp',
        'moveContainerDown',
        'updateRowsList',
        'addContainer',
        'updateContainersList',
        'copyRow',
      ]),
    },
  };
</script>

<style type="text/css">
  .flip-list-move {
    transition: transform 0.4s;
  }
</style>
