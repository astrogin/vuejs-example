<template>
  <div>
    <p  class="modal-sidebar__title">
      <b>Mobile menu</b>
      <span v-if="selectedItem =='Menuitems'">Items</span>
      <span v-else-if="selectedItem =='Style'">Settings</span>
      <span v-else-if="selectedItem =='Image'">Icon</span>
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
