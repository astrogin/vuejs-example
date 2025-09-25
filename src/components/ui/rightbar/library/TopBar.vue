<template>
  <div>
    <p class="modal-sidebar__title">
      <b>Library</b>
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
