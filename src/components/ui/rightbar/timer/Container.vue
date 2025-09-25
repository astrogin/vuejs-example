<template>
  <div>
    <div v-if="object">
      <size-in-container :object="object['wrapper']"/>
      <style-component
        :object="object['wrapper']"
        :align="object.style"
        :page-settings="true"/>
    </div>
  </div>
</template>

<script>
  import sizeInContainer from 'parts/SizeInContainer';
  import styleComponent from 'parts/Style';

  export default {
    components: {
      sizeInContainer,
      styleComponent,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent.settings;
      },
    },
  };
</script>
