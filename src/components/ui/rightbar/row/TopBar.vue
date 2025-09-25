<template>
  <div v-if="object">
    <p class="modal-sidebar__title">
      <b>Row</b>
      <span v-if="selectedItem =='Style'">Settings</span>
      <span v-else>{{selectedItem}}</span>
    </p>
  </div>
</template>

<script>
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
    computed: {
      object() {
        return this.$store.getters.currentRow;
      },
    },
  };
</script>
