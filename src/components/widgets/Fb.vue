<template>
  <div :id="'component_id-'+id">
    <div v-if="isStatic">
      <fb:comments
        :data-href="object.settings.url"
        :data-num_posts="object.settings.num_posts"
        :data-colorscheme="object.settings.scheme"/>
    </div>
    <div v-else class="widget-fb">
      Your <b>Facebook Comments</b> will be shown here
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import {mapGetters} from 'vuex';

  export default Vue.extend({
    props: {
      id: {
        type: null,
        default: null,
      },
    },
    data() {
      return {
        'static': false,
      };
    },
    computed: {
      ...mapGetters([
        'isStatic',
      ]),
      object() {
        return this.$store.state.grid.components[this.id];
      },
    },
    mounted() {
      if (Vue.FB !== undefined) {
        this.fbUpdate();
      }

      window.addEventListener('fb-sdk-ready', this.fbUpdate);
    },
    methods: {
      fbUpdate: function() {
        Vue.FB.XFBML.parse();
      },
    },
  });
</script>
