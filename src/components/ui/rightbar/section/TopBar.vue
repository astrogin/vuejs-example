<template>
  <div v-if="object" class="w100p">
    <p  class="modal-sidebar__title">
      <b>Section</b>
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
        return this.$store.getters.currentContainer;
      },
    },
  };
</script>
