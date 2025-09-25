<template>
  <div>
    <modal
      ref="generalModal"
      v-model="showGeneralModal"
      v-bind="modalPropsData"
      v-on:cancel="cancelAction">
      <div slot="modal-content">
        <transition name="modal-animation">
          <component
            v-clickaway="clickaway"
            :is="modalComponent"
            v-bind="modalComponentProps"
            v-on:out="closeModalTrigger" />
        </transition>
      </div>
    </modal>
  </div>
</template>

<script>
  import modal from 'components/ui/Modal';
  import clickaway from 'element-ui/src/utils/clickoutside';

  export default {
    name: 'app',
    directives: {
      clickaway,
    },
    components: {
      modal,
    },
    data() {
      return {
        modalComponent: undefined,
        modalComponentProps: undefined,
        modalProps: undefined,

        showGeneralModal: false,

        modalDefaults: {
          width: 300,
          height: 300,
        },
        state: {
          modalData: {
            top: 0,
            left: 0,
            width: null,
            height: null,
          },
          modalDataStatic: {
            top: 0,
            left: 0,
            width: '',
            height: '',
          },
        },
      };
    },
    computed: {
      modalTitle() {
        let title = (this.modalProps && this.modalProps.title)
          ? this.modalProps.title
          : 'Modal';
        return title;
      },
      modalPropsData() {
        let data = {
          ...this.state.modalDataStatic,
          defaultWidth: null,
          defaultHeight: null,
        };

        return {...data, ...this.modalProps};
      },
    },
    watch: {
      showGeneralModal(val, old) {
        if (!val && old) {
          if (this.modalProps && this.modalProps.draggable) {
            let currentModalPosition =
              this.$refs.generalModal.currentPositionData;
            this.state.modalData = Object.assign(
              {},
              this.state.modalData,
              currentModalPosition);
          }
        }
      },
    },
    created() {
      this._switchModal = (nameOrComponent, componentProps, props) => {
        this.modalComponentProps =
          (this.modalComponent === nameOrComponent ?
            undefined : componentProps);
        this.modalProps =
        (this.modalComponent === nameOrComponent ? undefined : props);
        this.modalComponent =
        (this.modalComponent === nameOrComponent ? undefined : nameOrComponent);

        this.showGeneralModal = true;
      };
      this._closeModal = () => {
        this.modalComponentProps = undefined;
        this.modalComponent = undefined;
      };
      this.$bus.$on('switchModal', this._switchModal);
      this.$bus.$on('closeModal', this._closeModal);
    },
    methods: {
      cancelAction(actionType) {
        if (this.modalComponentProps &&
          this.modalComponentProps.hasOwnProperty('closeCallback') ) {
            this.modalComponentProps.closeCallback();
          }
        this._closeModal();
      },
      closeModalTrigger() {
        this.$refs.generalModal.action(false, 2);
      },
      clickaway() {
        if (this.modalComponent !== undefined) {
          this.closeModalTrigger();
        }
      },
    },
  };
</script>
