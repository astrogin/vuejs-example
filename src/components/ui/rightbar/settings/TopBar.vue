<template>
  <div>
    <p class="modal-sidebar__title">
      <b>General settings</b>
    </p>
  </div>
</template>

<script>
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
  };
</script>
