<template>
  <div class="section-slideshow">
    <div
      v-if="object != undefined && object.settings.settings.items.length != 0"
      class="modal-sidebar__settings-item">
      <draggable
        v-model="slideshowItems"
        :options="{
          ghostClass: 'sortable-ghost',
        }
        ">
        <transition-group>
          <div
            v-for="(item, index) in images"
            :key="item + '_' +index"
            class="slideshow_item w100p mb10">
            <div class="row d-flex">
              <div class="col-xs-7 d-flex just-content-between">
                <h3 class="settings__section__title">Image {{index+1}}</h3>
              </div>
              <div class="col-xs-5 d-flex just-content-end align-items-center">
                <i class="icon-update" @click="selectItem(index)"/>
                <i class="icon-close" @click="deleteItem(index)"/>
              </div>
            </div>
            <div class="row">
              <div class="col">
                <img :src="item" class="slideshow-img__item" >
              </div>
            </div>
          </div>
        </transition-group>
      </draggable>

    </div>
    <div class="row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <div
          class="modal-sidebar__settings-save-in-library"
          @click="openImageSelector(object['background'])">
          <font-awesome-layers class="plus-container">
            <font-awesome-icon icon="circle"/>
            <font-awesome-icon icon="plus" class="plus" />
          </font-awesome-layers>
          <span>Add image</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import Vue from 'vue';
  import uploadImage from 'components/modals/UploadImage';
  import draggable from 'vuedraggable';

  export default {
    components: {
      draggable,
    },
    computed: {
      object() {
        return this.$store.getters.currentComponent;
      },
      images() {
        return this.$store.getters.currentComponent.settings.settings.items;
      },
      slideshowItems: {
        get() {
          return this.images;
        },
        set(value) {
          const set = this.$store.getters.currentComponent.settings.settings;
          Vue.set(set, 'items', value);
        },
      },
    },
    methods: {
      selectItem(index) {
        this.$bus.$emit('switchModal', uploadImage, {
          keyForChange: index,
          object: this.object.settings.settings.items,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      openImageSelector() {
        this.$bus.$emit('switchModal', uploadImage, {
          keyForChange: 'items',
          object: this.object.settings.settings,
          push: true,
        }, {
          title: 'Add row',
          large: true,
        });
      },
      deleteItem(index) {
        const settings = this.object.settings;
        const items = settings.settings.items;
        window.$('#carousel' + this.object.id)
          .slick('slickRemove', index, false);
        this.$delete(items, index);
      },
    },
  };
</script>
