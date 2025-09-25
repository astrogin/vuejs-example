<template>
  <div :id="'component_id-'+id" :style="inlineStyles" class="box-menu">
    <ul
      :id="'ig_dd_' + id"
      class="ig_dd ig_dropdown"
      @mouseover="raiseContainer"
      @mouseout="putContBack">
      <li
        v-for="(item, index) in object.settings.settings.tree.children"
        :key="index"
        :class="{'flyout': item.children && item.children.length > 0}">
        <span :class="{'flyout': item.children && item.children.length > 0}">
          <a @click="actionTrigger(item)">{{item.text}}</a>
          <ul
            v-if="item.children && item.children.length > 0"
            class="dd-sub-ul flyout-content ig_dd stacked">
            <li
              v-for="(node, index) in item.children"
              :class="{'flyout-alt': node.children && node.children.length > 0}"
              :key="index"
              class="dd-sub">
              <dropdown :node="node" />
            </li>
          </ul>
        </span>
      </li>
    </ul>
    <div v-html="styles"/>
  </div>
</template>


<script>
  import Vue from 'vue';
  import { mapActions } from 'vuex';
  import {
    getInlineStyles,
  } from 'utils/utils';
  import { getColumnByComponentId } from 'utils/store-helper';
  import { actions } from 'mixins/actions';
  import responsiveness from 'mixins/responsiveness';
  import RENDER_ELEMENTS from 'render/render-elements';
  import dropdown from './MenuDropdown';

  export default Vue.extend({
    components: {
      dropdown,
    },
    mixins: [actions, responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
      min: {
        type: null,
        default: null,
      },
    },
    computed: {
      object() {
        return this.$store.state.grid.components[this.id];
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      inlineStyles() {
        const styles = getInlineStyles(this.deviceSettingsRender.settings);

        if (styles['text-align'] === 'inner') {
          styles['text-align'] = this.column.settings.align;
        }

        return styles;
      },
      styles() {
        return RENDER_ELEMENTS.menu.getMenuStyles(this.deviceSettingsRender.settings.style, this.id);
      },
      parentContainerId() {
        return this.$parent.$parent.$parent.$parent.$parent.$parent.$parent.id;
      },
    },

    methods: {
      ...mapActions([

      ]),
      actionTrigger(item) {
        this.runAction(item.action);
      },
      raiseContainer() {
        this.$bus.$emit('raiseMenuContainer', this.parentContainerId);
      },
      putContBack() {
        this.$bus.$emit('resetContainersRaise');
      },
    },
  });
</script>
