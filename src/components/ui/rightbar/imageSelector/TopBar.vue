<template>
  <div>
    <p class="modal-sidebar__title">
      <b>Image</b>
      <span>{{selectedItem}}</span>
    </p>
  </div>
</template>

<script>
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
  };
</script>
