<template>
  <div>
    <p class="modal-sidebar__title">
      <b>Menu</b>
      <span v-if="selectedItem =='Menuitems'">Items</span>
      <span v-else-if="selectedItem =='Subnavigation'">Sub-navigation</span>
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
