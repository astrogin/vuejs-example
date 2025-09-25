<template>
  <div v-if="nContainers.length && rulersState" class="box-grid hidden-xs">
    <div v-for="i in amount" :key="i" :class="columnClass"/>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  export default {
    computed: {
      ...mapGetters([
        'rulersState',
        'nContainers',
        'selectedDevice',
      ]),
      amount() {
        switch (this.selectedDevice) {
        case 'desktop':
          return 12;
        case 'tablet':
          return 6;
        case 'mobile':
          return 4;
        default:
          return 12;
        }
      },
      columnClass() {
        switch (this.selectedDevice) {
        case 'desktop':
          return 'col-sm-1';
        case 'tablet':
          return 'col-sm-2';
        case 'mobile':
          return 'col-sm-3';
        default:
          return 'visible-lg';
        }
      },
    },
  };
</script>

