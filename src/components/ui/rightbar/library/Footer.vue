<template>
  <div>
    <div class="section__btn">
      <button class="section__btn__save" @click="save()">save</button>
      <button
        class="section__btn__close"
        data-title="Style"
        @click="$parent.toggleSidebar({})">close</button>
    </div>
  </div>
</template>

<script>
  import {selectedSidebarTab} from 'mixins/uiHelpers';

  export default {
    mixins: [selectedSidebarTab],
  };
</script>
