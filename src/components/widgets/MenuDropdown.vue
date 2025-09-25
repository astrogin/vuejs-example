<template>
  <span :class="{'flyout-alt': node.children && node.children.length > 0}">
    <a @click="actionTrigger(node)">{{node.text}}</a>
    <ul
      v-if="node.children && node.children.length > 0"
      class="flyout-content ig_dd stacked">
      <li
        v-for="(item, index) in node.children"
        :class="{'flyout-alt': item.children && item.children.length > 0}"
        :key="index"
        class="dd-sub">
        <dropdown :node="item"/>
      </li>
    </ul>
  </span>
</template>

<script>
  import Vue from 'vue';
  import {actions} from 'mixins/actions.js';

  export default Vue.extend({
    name: 'dropdown',
    mixins: [actions],
    props: {
      node: {
        type: null,
        default: null,
      },
    },
    methods: {
      actionTrigger(item) {
        this.runAction(item.action);
      },
    },
  });
</script>
