<template>
  <div :id="'component_id-'+id" :style="inlineStyles">
    <div class="mobnav-open-wrap">
      <div class="mobnav-open" @click="openMobNav">
        <div/>
        <div/>
        <div/>
      </div>
    </div>

    <div v-show="open" :style="openStyle" class="mobnav">
      <div class="mobnav_inside">
        <ul class="mobnav_ul mobnav_ul_first">
          <li
            v-for="(item, index) in object.settings.settings.tree.children"
            :key="index"
            class="mobnav_li mobnav_li_first">
            <a @click="actionTrigger(item)">{{item.text}}</a>
            <ul
              v-if="item.children && item.children.length > 0"
              class="mobnav_ul mobnav_ul_sub">
              <li
                v-for="(node, index) in item.children"
                :key="index"
                class="mobnav_li mobnav_li_sub">
                <mobilemenudropdown :node="node"/>
              </li>
            </ul>
          </li>
        </ul>
      </div>
      <div class="mobnav-close" >
        <i :class="closeIcon" @click="closeMobNav" />
      </div>
    </div>

    <div v-html="styles"/>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {
    getInlineStyles,
  } from 'utils/utils';
  import { getColumnByComponentId } from 'utils/store-helper';
  import { actions } from 'mixins/actions';
  import responsiveness from 'mixins/responsiveness';
  import RENDER_ELEMENTS from 'render/render-elements';
  import mobilemenudropdown from './MobileMenuDropdown';

  export default Vue.extend({
    components: {
      mobilemenudropdown,
    },
    mixins: [actions, responsiveness],
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        height: 0,
        open: false,
      };
    },
    computed: {
      object() {
        return this.$store.state.grid.components[this.id];
      },
      column() {
        return getColumnByComponentId(this.$store.state.grid.columns, this.id);
      },
      closeIcon() {
        return [this.deviceSettingsRender.settings.style.navClose.thickness,
                this.deviceSettingsRender.settings.style.navClose.type,
                'fa-4x'];
      },
      inlineStyles() {
        const styles = getInlineStyles(this.deviceSettingsRender.settings);

        if (styles['text-align'] === 'inner') {
          styles['text-align'] = this.column.settings.align;
        }

        return styles;
      },
      styles() {
        return RENDER_ELEMENTS.mobileMenu.styles(
          this.deviceSettingsRender.settings, this.id, this.column,
        );
      },
      openStyle() {
        if (this.deviceSettingsRender.settings.style.container.height.type === 'custom') {
          return {
            height: this.height,
          };
        }
        return {};
      },
      parentContainerId() {
        return this.$parent.$parent.$parent.$parent.$parent.$parent.$parent.id;
      },
    },
    watch: {
      object: {
        handler(newValue) {
          this.height = `${newValue.settings.style.container.height.custom}vh`;
        },
        deep: true,
      },
    },
    methods: {
      actionTrigger(item) {
        this.runAction(item.action);
      },
      openMobNav() {
        this.open = true;
        this.$bus.$emit('raiseMenuContainer', this.parentContainerId);
      },
      closeMobNav() {
        this.open = false;
        this.$bus.$emit('resetContainersRaise');
      },
    },
  });
</script>
