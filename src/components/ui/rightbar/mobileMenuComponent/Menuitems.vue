<template>
  <div class="menu-items">
    <ul class="dropdown_ul first" style="padding-left:0">
      <draggable v-model="object.settings.settings.tree.children">
        <div
          v-for="(item, index) in object.settings.settings.tree.children"
          :key="index"
          :class="{'expanded': selected === item}"
          class="menu-item">
          <div  class="menu-box-title">
            <input
              v-model="item.text"
              class="subitem__title"
              @click="processItemClick(item)">
            <div
              class="btn_circle-close"
              @click="deleteMenu(object.settings.settings.tree.children, item)"
            />
          </div>
          <action-settings v-show="selected === item" :object="item"/>
          <div v-for="(node, key) in item.children" :key="key">
            <dropdown :node="node" :idx="key" :parent="item.children"/>
          </div>
          <div class="btn-add-menu-item" @click="addDropdownItem(item)">
            <i class="add-menu-item__icon" /> New Item
          </div>
        </div>
      </draggable>
    </ul>

    <div
      class="btn-add-menu-item"
      @click="addDropdownItem(object.settings.settings.tree)">
      <i class="add-menu-item__icon" /> New Item
    </div>
  </div>
</template>

<script>
  import {COMMON_DATA} from 'config/common-data.js';
  import _cloneDeep from 'lodash.clonedeep';
  import actionSettings from 'parts/Action';
  import draggable from 'vuedraggable';
  import dropdown from './parts/MenuDropdown';

  export default {
    components: {
      draggable,
      dropdown,
      actionSettings,
    },
    props: {},
    data() {
      return {
        selected: null,
      };
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
    created() {
      let ctx = this;
      this.$bus.$on('setSelectedMobileMenuItem', function(data) {
        ctx.selected = data;
      });
    },
    methods: {
      addDropdownItem(node) {
        if (node.children === undefined) {
          node.children = [];
        }

        node.children.push({
          text: 'New Item',
          action: _cloneDeep(COMMON_DATA['action']),
          children: [],
        });
      },
      deleteMenu(menuItems, id) {
        for (let i = 0; i < menuItems.length; i++) {
          if (menuItems[i].text === id.text) {
            let item = i;
            if (item > -1) {
              menuItems.splice(item, 1);
            }
          }
        }
      },
      processItemClick(item) {
        if (this.selected === item) {
          this.selected = null;
        } else {
          this.selected = item;
        }
      },
    },
  };
</script>
