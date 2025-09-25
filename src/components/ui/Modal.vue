<template>
  <div
    :class="['modal',effect]"
    role="dialog"
    style="align-items: center"
    @click="backdrop&&action(false,1)"
    @transitionend="transition = false">
    <div
      :class="['modal-dialog',{'modal-lg':large,'modal-sm':small,'modal-xl': xl}]"
      :style="{width: defaultWidth?defaultWidth+'px':null}"
      role="document"
      @click.stop="action(null)">
      <div ref="modalContent" class="igloo-modal-content">
        <slot name="modal-content"/>
      </div>
    </div>
  </div>
</template>

<script>
// This component based on https://github.com/wffranco/vue-strap
// https://github.com/wffranco/vue-strap/blob/master/src/Modal.vue
  import {getScrollBarWidth} from 'utils/utils.js';
  import $ from 'jquery';
  import 'jquery-ui/ui/version';
  import 'jquery-ui/ui/plugin';
  import 'jquery-ui/ui/widget';
  import 'jquery-ui/ui/widgets/mouse';
  import 'jquery-ui/ui/widgets/resizable';
  import 'jquery-ui/ui/widgets/draggable';

  export default {
    props: {
      backdrop: {type: Boolean, default: false},
      callback: {type: Function, default: null},
      cancelText: {type: String, default: 'Close'},
      effect: {type: String, default: null},
      large: {type: Boolean, default: false},
      xl: {type: Boolean, default: false},
      okText: {type: String, default: 'Save changes'},
      small: {type: Boolean, default: false},
      title: {type: String, default: ''},
      value: {type: Boolean, required: true},

      width: {type: null, default: null},
      height: {type: null, default: null},
      top: {type: null, default: null},
      left: {type: null, default: null},

      defaultWidth: {type: null, default: null},
      defaultHeight: {type: null, default: null},

      draggable: {type: null, default: false},
    },
    data() {
      return {
        transition: false,
        val: null,
        currentPositionData: {
          width: null,
          height: null,
          top: 0,
          left: 0,
        },
      };
    },
    computed: {
      optionalWidth() {
        if (this.width === null) {
          return null;
        } else if (Number.isInteger(this.width)) {
          return this.width + 'px';
        }
        return this.width;
      },
      optionalHeight() {
        if (this.height === null) {
          return null;
        } else if (Number.isInteger(this.height)) {
          return this.height + 'px';
        }
        return this.height;
      },
    },
    watch: {
      transition(val, old) {
        if (val === old) {
          return;
        }
        const el = this.$el;
        const body = document.body;
        if (val) {// starting
          if (this.val) {
            el.querySelector('.igloo-modal-content').focus();
            el.style.display = 'flex';
            setTimeout(() => el.classList.add('in'), 0);
            body.classList.add('modal-open');
            if (getScrollBarWidth() !== 0) {
              body.style.paddingRight = getScrollBarWidth() + 'px';
            }
          } else {
            el.classList.remove('in');
          }
        } else {// ending
          this.$emit(this.val ? 'opened' : 'closed');
          if (!this.val) {
            el.style.display = 'none';
            body.style.paddingRight = null;
            body.classList.remove('modal-open');
          }
        }
      },
      val(val, old) {
        let $contentEl = $(this.$refs.modalContent);
        this.$emit('input', val);
        if (old === null ? val === true : val !== old) this.transition = true;

        if (val && !old) {
          this.setCurrentPositionData({
            width: this.width,
            height: this.height,
            top: this.top,
            left: this.left,
          });

          $contentEl.css({
            'top': this.top,
            'left': this.left,
            'width': this.width||'',
            'height': this.height||(this.defaultHeight?this.defaultHeight:''),
          });

          if (this.draggable) {
            $contentEl.resizable({
              minHeight: 300,
              minWidth: 300,
              handles: 'se, sw',
              stop: ( event, ui ) => {
                let {size: {width: width=null, height: height=null}} = ui;
                this.currentPositionData.width = width;
                this.currentPositionData.height = height;
              },
            });
            $contentEl.draggable({
              handle: '.modal-header',
              stop: ( event, ui ) => {
                let {position: {top: top=0, left: left=0}} = ui;
                this.currentPositionData.top = top;
                this.currentPositionData.left = left;
              },
            });
          }
        }
        if (!val && old) {
          if (this.draggable) {
            $contentEl.resizable('destroy');
            $contentEl.draggable('destroy');
          }
        }
      },
      value(val, old) {
        if (val !== old) this.val = val;
      },
    },
    mounted() {
      this.val = this.value;
    },
    methods: {
      action(val, p) {
        if (val === null) {
          return;
        }
        if (val && this.callback instanceof Function) this.callback();
        this.$emit(val ? 'ok' : 'cancel', p);
        this.val = val || false;
      },
      setCurrentPositionData(data) {
        this.currentPositionData = data;
      },
    },
  };
</script>

<style lang="scss">
.modal {
  transition: all 0.2s ease;
  h4 span {
    color: #fff;
    font-size: 12px;
    text-transform: uppercase;
    margin: 0px 3px 0px 15px;
  }
}
.modal.in {
  z-index: 50000;
  background-color: rgba(0,0,0,.9);
}
.modal-lg {
  width: calc(100vw - 190px);
  .modal-body {
    height: calc(100vh);
  }
}
.modal-body {
    max-height: calc(100vh - 230px);
    overflow: hidden;
    padding: 15px;
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
}
.modal-body.modal-body-scroll {
    padding: 15px 0;
}
.modal-header {
  border: none;
  background: linear-gradient(to bottom,#2c2c31 0,#242328 100%);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}
.modal-footer {
  border: none;
  background: linear-gradient(to bottom,#242328 0,#2c2c31 100%);
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
}
</style>
