<template>
  <textarea
    :name="name"
    :placeholder="item['input-placeholder']"
    :required="item.required"
    :rows="item['rows-number']"
    :class="{'autoExpand': item.rows == 'auto'}"
    :data-min-rows="item['rows-number']"
    class="form-control"
    resize="none"/>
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
          this.item['input-custom-type'] : this.item['input-type'];
      },
    },
  };
</script>
