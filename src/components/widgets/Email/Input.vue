<template>
  <!-- <div style="position: relative">
    <input
      :name="name"
      :placeholder="item['input-placeholder']"
      :required="item.required"
      type="text">
    <span class="focus-border"/>
  </div> -->
  <input
    :name="name"
    :placeholder="item['input-placeholder']"
    :required="item.required"
    :style="customStyle"
    type="text"
    class="form-control">
</template>

<script>
  export default {
    props: {
      item: {
        type: Object,
        required: true,
      },
    },
    computed: {
      name() {
        return this.item['input-type'] === 'custom' ?
          this.item['input-custom-value'] : this.item['input-type'];
      },
    },
  };
</script>
