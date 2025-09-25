<template>
  <tooltip :title="title" :delay="1000" type="top">
    <div :class="{'single': single}" class="element-box-select">
      <el-select
        ref="select"
        v-model="model"
        :placeholder="placeholder"
        :no-data-text="noDataText"
        :multiple="multiple"
        :collapse-tags="collapseTags"
        @change="onChange">
        <slot/>
      </el-select>
    </div>
  </tooltip>
</template>

<script>
  import Tooltip from 'parts/Tooltip';

  export default {
    components: {
      Tooltip,
    },
    props: {
      value: {type: null, required: true},
      placeholder: {type: String, default: 'Select'},
      noDataText: {type: String, default: 'No data found!'},
      multiple: {type: Boolean, default: false},
      collapseTags: {type: Boolean, default: false},
      single: {type: Boolean, default: false},
    },
    data() {
      return {
        mounted: false,
      };
    },
    computed: {
      title() {
        if (!this.mounted) return '';
        if (!this.$refs.select.selectedLabel) return '';
        return this.$refs.select.selectedLabel.toString();
      },
      model: {
        set(value) {
          this.$emit('input', value);
        },
        get() {
          return this.value;
        },
      },
    },
    mounted() {
      this.mounted = true;
    },
    methods: {
      onChange() {
        // this.$refs.select.blur();
        this.$emit('change');
      },
    },
  };
</script>
