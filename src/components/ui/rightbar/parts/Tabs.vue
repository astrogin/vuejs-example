<template>
  <div class="tab-state-box">
    <div :class="firstClass" @click="setTab(true)">{{first}}</div>
    <div :class="secondClass" @click="setTab(false)">{{second}}</div>
  </div>
</template>

<script>
  export default {
    props: {
      first: {
        type: String,
        required: true,
      },
      second: {
        type: String,
        required: true,
      },
    },
    data() {
      return {
        parent: null,
      };
    },
    computed: {
      isFirstTab() {
        return this.getParent().isFirstTab;
      },
      firstClass() {
        return {
          'tab-state-btn': true,
          'current': this.getParent().isFirstTab,
        };
      },
      secondClass() {
        return {
          'tab-state-btn': true,
          'current': !this.getParent().isFirstTab,
        };
      },
    },
    methods: {
      getParent() {
        if (this.parent === null) {
          let prnt = this.$parent;
          while (prnt.isFirstTab === undefined) {
            prnt = prnt.$parent;
          }
          this.parent = prnt;
        }

        return this.parent;
      },
      setTab(val) {
        this.$set(this.getParent(), 'isFirstTab', val);
      },
    },
  };
</script>
