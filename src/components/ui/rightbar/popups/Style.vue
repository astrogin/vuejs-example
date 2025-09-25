<template>
  <div>
    <div class="modal-sidebar__settings-item ml-20 mr-20">
      <div class="row d-flex">
        <div class="col-xs-6 d-flex align-items-center">
          <h3 class="settings__section__title">New popup</h3>
        </div>
        <div class="col-xs-6 d-flex align-items-center just-content-end">
          <input
            v-model="newPopupName"
            class="modal-sidebar__settings-input"
            type="text"
            placeholder="Popup name"
            v-on:keyup.enter="addPopupTrigger">
        </div>
      </div>
      <div class="row mt20">
        <div class="col-md-12">
          <div
            class="btn-create-popup"
            @click="addPopupTrigger">CREATE POPUP</div>
        </div>
      </div>
    </div>
    <div
      v-if="items.length"
      class="modal-sidebar__settings-item ml-20 mr-20">
      <div class="row d-flex align-items-center">
        <div class="col-xs-12 d-flex align-items-center just-content-end">
          <select-with-tooltip v-model="selected" placeholder="Select a popup">
            <el-option
              v-for="item in items"
              :key="item.id"
              :value="item.id"
              :label="item.popupSettings.name"/>
          </select-with-tooltip>
        </div>
      </div>
    </div>
    <div v-if="selectedPopup">
      <div class="modal-sidebar__settings-item ml-20 mr-20">
        <div class="row d-flex">
          <div class="col-xs-4 d-flex align-items-center">
            <h3 class="settings__section__title">Name</h3>
          </div>
          <div class="col-xs-8 d-flex align-items-center just-content-end">
            <input
              v-model="selectedPopup.popupSettings.name"
              class="modal-sidebar__settings-input"
              type="text"
              style="text-align: right;"
              placeholder="Name">
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item ml-20 mr-20">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Width</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="selectedPopup.popupSettings.width"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <div class="modal-sidebar__settings-item ml-20 mr-20">
        <div class="row">
          <div class="col-xs-7 d-flex align-items-center">
            <h3 class="settings__section__title">Height</h3>
          </div>
          <div class="col-xs-5 d-flex align-items-center just-content-end">
            <input-number-changer
              v-model.number="selectedPopup.popupSettings.height"
              unit="PX"
              class="input-width-border"/>
          </div>
        </div>
      </div>
      <part-size :object="selectedPopup.popupSettings"/>
      <part-animation :object="selectedPopup.popupSettings" :popup="true"/>
      <part-style :object="selectedPopup.popupSettings"/>
      <div v-if="selected" class="row mt20">
        <div class="col-xs-12 d-flex align-items-center">
          <div class="btn-delete-popup" @click="removePopup">DELETE POPUP</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import partAnimation from 'parts/Animation';
  import partStyle from 'parts/Style';
  import partSize from 'parts/SizeInContainer';
  import {mapActions} from 'vuex';
  import selectWithTooltip from 'parts/SelectWithTooltip';

  export default {
    components: {
      partAnimation,
      partStyle,
      partSize,
      selectWithTooltip,
    },
    props: {},
    data() {
      return {
        newPopupName: '',
        selected: '',
      };
    },
    computed: {
      selectedPopup() {
        return (this.selected !== '') ?
          this.$store.state.grid.containers[this.selected] : null;
      },
      items() {
        return this.$store.getters.nPopups;
      },
    },
    watch: {
      selected: function(val) {
        this.setPopup(val);
      },
    },
    methods: {
      ...mapActions([
        'setPopup',
        'removePopupContainer',
      ]),
      removePopup() {
        this.removePopupContainer({containerId: this.selected});
        this.selected = '';
      },
      addPopupTrigger() {
        this.$store.commit('ADD_POPUP_CONTAINER', {
          name: this.newPopupName,
        });
        this.newPopupName = '';
      },
    },
  };
</script>
