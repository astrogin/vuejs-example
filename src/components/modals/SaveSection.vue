<template>
  <div class="box-modal-published save-as-template">
    <div class="b-settings">
      <div class="modal__btn-close" @click="cancelTrigger">
        <span class="icons8-delete-2" />
      </div>
      <div slot="modal-header" class="modal-header">
        <h1 class="box-modal-published__title">
          Save Section as <b>Template</b>
        </h1>
      </div>
      <div slot="modal-body" class="modal-body modal-body-publish">
        <label>Template name</label>
        <input
          v-model="sectionName"
          type="text"
          class="search-img w100p"
          @keyup.enter="saveTrigger">
        <button
          :disabled="sectionName.length === 0"
          class="btn-published"
          @click="saveTrigger()">{{ loading ? 'Saving...' : 'Save' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import _remove from 'lodash.remove';
  import _forEach from 'lodash.foreach';
  import _indexOf from 'lodash.indexof';
  import api from 'api/api';

  export default {
    data() {
      return {
        sectionName: '',
        loading: false,
      };
    },
    computed: {
      ...mapGetters([
        'currentContainer',
      ]),
    },
    methods: {
      ...mapActions([
        'showSuccessAlert',
        'showErrorAlert',
      ]),
      saveTrigger() {
        if (this.sectionName.length === 0) {
          return;
        }

        let vm = this;

        vm.loading = true;

        let containerId = this.currentContainer.id;
        let store = vm.cloneWorkaround(vm.$store.state);
        let container = vm.cloneWorkaround(store.grid.containers[containerId]);
        let rows = vm.cloneWorkaround(store.grid.rows);
        let columns = vm.cloneWorkaround(store.grid.columns);
        let components = vm.cloneWorkaround(store.grid.components);

        store.grid.data = _remove(store.grid.data, function(n) {
          return n === containerId;
        });

        store.grid.containers = {};
        store.grid.rows = {};
        store.grid.columns = {};
        store.grid.components = {};

        store.grid.containers[containerId] = container;

        _forEach(rows, function(value, key) {
          if ((_indexOf(container.rows, parseInt(key)) !== -1) ||
          (_indexOf(container.rows, key.toString()) !== -1)) {
            store.grid.rows[key] = value;
            _forEach(value.columns, function(valueCol, keyCol) {
              store.grid.columns[valueCol] = columns[valueCol];
              _forEach(columns[valueCol].components, function(valC, keyC) {
                store.grid.components[valC] = components[valC];
              });
            });
          }
        });

        const callback = (data) => {
          vm.showSuccessAlert('Template has been saved successfully!');
          vm.sectionName = '';
          vm.loading = false;
          vm.$emit('out');
        };

        const fcallback = () => {
          vm.loading = false;
          vm.showErrorAlert('Sorry, something went wrong...');
        };

        api.saveSection(store, this.sectionName, callback, fcallback);
      },
      cancelTrigger() {
        this.sectionName = '';
        this.$emit('out');
      },
      cloneWorkaround(value) {
        return JSON.parse(JSON.stringify(value));
      },
    },
  };
</script>
