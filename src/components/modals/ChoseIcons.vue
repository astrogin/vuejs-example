<template>
  <div class="b-settings">
    <div class="modal__btn-close" @click="cancelTrigger">
      <span class="icons8-delete-2" />
    </div>
    <div slot="modal-header" class="modal-header">
      <div class="fl">
        <div class="ics_logo">
          <img src="~assets/images/logo_igloo.png">
        </div>
      </div>
    </div>
    <div v-bar slot="modal-body" class="modal-body modal-body-scroll" >
      <div style="padding: 15px;">
        <div>
          <input
            v-debounce="500"
            v-model.lazy="search"
            class="modal-sidebar__settings-input search-img"
            placeholder="Search for a icon">
          <div class="icons-list">
            <div
              v-for="(icon, index) in filteredIcons"
              :key="index"
              class="icons-item"
              @click="selectIcon(icon)">
              <i :class="icon.class" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapActions} from 'vuex';
  import {ICONS_FA5} from 'config/widgets/icons';
  import debounce from 'plugins/v-debounce-master';

  export default {
    directives: {
      debounce,
    },
    props: {
      keyForChange: {
        type: null,
        default: undefined,
      },
      object: {
        type: null,
        default: undefined,
      },
    },
    data() {
      return {
        'icons': ICONS_FA5,
        'search': '',
      };
    },
    computed: {
      filteredIcons() {
        return this.icons.filter((icon) => {
          return icon.class.toLowerCase()
            .includes(this.search.toLowerCase().trim());
        });
      },
    },
    methods: {
      ...mapActions([
        'addContainer',
        'removeContainer',
      ]),
      cancelTrigger() {
        this.$emit('out');
      },
      selectIcon(item) {
        this.object[this.keyForChange] = item.class;
        this.$emit('out');
      },
    },
  };
</script>
