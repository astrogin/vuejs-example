<template>
  <div>
    <div class="menu-list-item">
      <div :class="{'dropdown_item-select':showIs}" class="dropdown_item">
        <input
          v-model="node.text"
          class="subitem__title"
          @click="showIs = !showIs">
        <div class="btn_circle-close" @click="deleteDropdownItem()" />
        <div v-if="showIs">
          <action-settings :object="node"/>
        </div>
      </div>
    </div>
    <ul class="dropdown_ul">
      <draggable v-model="node.children">
        <li v-for="(item, key) in node.children" :key="key">
          <dropdown :node="item" :idx="key" :parent="node.children"/>
        </li>
      </draggable>
      <li
        v-if="node.children && node.children.length > 0"
        class="btn-add-menu-item"
        style="margin:4px 0 12px 14px;" @click="addDropdownItem(node)">
        <i class="add-menu-item__icon" />New Item
      </li>
    </ul>
  </div>
</template>

<script>
  import Vue from 'vue';
  import draggable from 'vuedraggable';
  import {COMMON_DATA} from 'config/common-data.js';
  import _cloneDeep from 'lodash.clonedeep';
  import actionSettings from 'parts/Action';

  export default Vue.extend({
    name: 'dropdown',
    components: {
      draggable,
      actionSettings,
    },
    props: {
      node: {
        type: null,
        default: undefined,
      },
      idx: {
        type: null,
        default: undefined,
      },
      parent: {
        type: null,
        default: undefined,
      },
    },
    data() {
      return {
        selected: null,
        showIs: false,
      };
    },
    methods: {
      edit(node) {
        this.$bus.$emit('setSelectedMenuItem', node);
      },
      deleteDropdownItem() {
        this.parent.splice(this.idx, 1);
      },
      addDropdownItem(node) {
        node.children.push({
          text: 'New Item',
          action: _cloneDeep(COMMON_DATA['action']),
          children: [],
        });
      },

      created() {
        let ctx = this;
        this.$bus.$on('setSelectedMenuItem', function(data) {
          ctx.selected = data;
        });
      },
    },
  });
</script>
