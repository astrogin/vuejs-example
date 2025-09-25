<template>
  <div v-if="!nContainers.length" class="text-center" style="margin-top:20px;">
    <h2 class="start-page__title">сreate your<br><b>custom page</b></h2>
    <p class="start-page__subtitle">
      Choose the number of columns for the first<br>
      block and start filling them with elements.
    </p>
    <container-settings/>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex';
  import containerSettings from 'components/forms/ContainerType';

  export default {
    components: {
      containerSettings,
    },
    computed: {
      ...mapGetters([
        'nContainers',
      ]),
    },
  };
</script>
