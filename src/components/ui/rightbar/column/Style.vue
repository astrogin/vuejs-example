<template>
  <div v-if="object">
    <part-size :object="object.settings"/>
    <part-style
      :object="object.settings"
      :balign="object.settings"
      align-attribute="text-align"/>
  </div>
</template>


<script>
  import partSize from 'parts/SizeInContainer';
  import partStyle from 'parts/Style';

  export default {
    components: {
      partSize,
      partStyle,
    },
    computed: {
      object() {
        return this.$store.getters.currentColumn;
      },
    },
  };
</script>
