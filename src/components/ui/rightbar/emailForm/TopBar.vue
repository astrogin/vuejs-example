<template>
  <div>
    <p class="modal-sidebar__title">
      <b>Email Form</b>
      <span v-if="selectedItem =='Style'">Settings</span>
      <span v-else>{{selectedItem}}</span>
    </p>
  </div>
</template>

<script>
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
  };
</script>
