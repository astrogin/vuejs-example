
<template>
  <div :id="'component_id-'+id">
    <div
      v-if="(object.settings.content == '') || min"
      class="widget-box__custom">
      <h3 class="widget-title">&lt;html&gt;</h3>
      Please select this frame and  paste the Custom <br>
      Content on the settings panel on the right
    </div>
    <div v-else-if="!min">
      <iframe
        :srcdoc="object.settings.content"
        :height="object.settings.height"
        marginheight="0"
        marginwidth="0"
        seamless
        width="100%"
        scrolling="no"
        frameborder="no"/>
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';

  export default Vue.extend({
    props: {
      id: {
        type: null,
        default: null,
      },
      min: {
        type: null,
        default: null,
      },
    },
    data() {
      return {

      };
    },
    computed: {
      object() {
        return this.$store.state.grid.components[this.id];
      },
    },
  });
</script>
