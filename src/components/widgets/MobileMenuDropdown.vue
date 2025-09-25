<template>
  <span class="mobnav_li mobnav_li_sub">
    <a @click="actionTrigger(node)">{{node.text}}</a>
    <ul
      v-if="node.children && node.children.length > 0"
      class="mobnav_ul mobnav_ul_sub">
      <li
        v-for="(item, index) in node.children"
        :key="index"
        class="mobnav_li mobnav_li_sub">
        <mobilemenudropdown :node="item"/>
      </li>
    </ul>
  </span>
</template>

<script>
  import Vue from 'vue';
  import { actions } from 'mixins/actions';

  export default Vue.extend({
    name: 'mobilemenudropdown',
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
