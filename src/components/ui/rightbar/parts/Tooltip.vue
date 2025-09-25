<template>
  <el-tooltip
    :visible-arrow="false"
    :content="title"
    :enterable="false"
    :open-delay="delay"
    :placement="type"
    :popper-class="pclass">>
    <slot/>
  </el-tooltip>
</template>

<script>
  export default {
    props: {
      title: {
        type: String,
        required: true,
      },
      type: {
        type: String,
        default: 'left',
      },
      delay: {
        type: Number,
        default: 500,
      },
    },
    computed: {
      pclass() {
        return this.title === '' ? 'rb_btn-text dn' : 'rb_btn-text';
      },
    },
  };
</script>
