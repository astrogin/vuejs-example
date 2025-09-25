<template>
  <div>
    <p class="modal-sidebar__title">
      <b>Slideshow</b>
      <span v-if="selectedItem =='Style'">Settings</span>
      <span v-else-if="selectedItem =='Image'">Images</span>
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
