<template>
  <div>
    <div v-if="object">
      <animation-settings :object="object.settings"/>
    </div>
  </div>
</template>


<script>

  import animationSettings from 'parts/Animation';

  export default {
    components: {
      animationSettings,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
    },
  };
</script>
