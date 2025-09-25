<template>
  <div v-if="object">
    <textstyle-settings :object="object.settings"/>
  </div>
</template>

<script>
  import textstyleSettings from 'parts/TextStyle';

  export default {
    components: {
      textstyleSettings,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
