<template>
  <span>
    <input
      :value="currentValue"
      type="number"
      class="input-number-changer"
      @mousedown="onMouseDown"
      @input="update($event.target.value)">
    <span v-if="unit !== ''" class="unit">{{unit}}</span>
  </span>
</template>

<script>
  export default {
    props: {
      value: {
        type: null,
        required: true,
      },
      min: {
        default: 0,
        type: Number,
      },
      max: {
        default: 2000,
        type: Number,
      },
      step: {
        default: 1,
        type: Number,
      },
      unit: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        mousePositionY: null,
        isDragging: false,
        currentValue: this.value,
      };
    },
    watch: {
      value(value) {
        if (value !== this.currentValue) {
          this.currentValue = this.value;
        }

        if (this.step < 1) {
          const newVal = parseFloat(Number(this.currentValue).toPrecision(1));
          this.currentValue = newVal;
        }
      },
    },
    methods: {
      update(value) {
        this.$emit('input', Number(value));
      },
      onMouseMove(e) {
        let delta = e.clientY - this.mousePositionY;

        if (delta === 0) {
          return false;
        }

        this.mousePositionY = e.clientY;

        let sum = this.calc(delta);

        if (delta > 0) {
          sum *= -1;
        }

        sum += this.currentValue;

        if (sum < this.min) {
          this.currentValue = this.min;
        } else if (sum > this.max) {
          this.currentValue = this.max;
        } else {
          this.currentValue = sum;
        }

        this.update(this.currentValue);
      },
      getStep() {
        return Math.pow(
          10,
          Math.floor(Math.log(Math.abs(this.step)) / Math.LN10)) / 10;
      },
      calc(delta) {
        // return Math.ceil(Math.abs(delta) / (Math.PI * 1000 /this.getStep()));
        const val = Math.ceil(Math.abs(delta) / (Math.PI *1000/this.getStep()));
        return val * this.step;
        // const val = Math.abs(delta) / (Math.PI * 1000 / this.getStep());
        // console.log(val);
        // const strVal = val.toFixed(1);
        // console.log(strVal + ' ' + parseFloat(strVal));
        // return parseFloat(strVal);
      },
      onMouseUp() {
        this.isDragging = false;

        document.removeEventListener('mousemove', this.onMouseMove, false);
        document.removeEventListener('mouseup', this.onMouseUp, false);
      },
      onMouseDown(e) {
        this.isDragging = true;
        this.mousePositionY = e.clientY;

        document.addEventListener('mousemove', this.onMouseMove, false);
        document.addEventListener('mouseup', this.onMouseUp, false);
      },
    },
  };
</script>
<style>
  .input-number-changer {
    cursor: ns-resize;
    transition: all 0.1s ease-out;
  }
</style>
