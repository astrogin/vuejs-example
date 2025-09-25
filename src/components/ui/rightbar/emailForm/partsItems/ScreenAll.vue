<template>
  <div id="form-drag" class="ml-20 mr-20">
    <draggable
      v-model="object.items"
      :options="{
        ghostClass: 'sortable-ghost',
      }
      ">
      <transition-group>
        <div
          v-for="(item, index) in object.items"
          :key="index"
          class="modal-sidebar__settings-item move-cursor">
          <div class="row d-flex align-items-center">
            <div class="col-xs-8 d-flex align-items-center">
              <h3 class="settings__section__title">{{item.title}}</h3>
            </div>
            <div class="col-xs-4 d-flex align-items-center">
              <div
                class="modal-sidebar__settings-img_btn"
                @click="customizeItem(item)">
                <img src="~assets/icons/rightbar-settings.svg">
              </div>
              <div
                class="modal-sidebar__settings-img_btn"
                @click="deleteItem(index)">
                <img src="~assets/icons/rightbar-delete.svg">
              </div>
            </div>
          </div>
        </div>
      </transition-group>
    </draggable>
    <div class="row">
      <div class="col-xs-12">
        <div class="modal-sidebar__settings-save-in-library" @click="toAdd">
          <font-awesome-layers class="plus-container">
            <font-awesome-icon icon="circle"/>
            <font-awesome-icon icon="plus" class="plus" />
          </font-awesome-layers>
          <span>Add the items</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import draggable from 'vuedraggable';

  export default {
    components: {
      draggable,
    },
    props: {
      object: {
        type: Object,
        required: true,
      },
    },
    methods: {
      toAdd() {
        this.$parent.isAdding = true;
      },
      deleteItem(index) {
        this.object.items.splice(index, 1);
      },
      customizeItem(item) {
        this.$parent.isCustomize = true;
        this.$parent.itemToCustomize = item;
      },
    },
  };
</script>
