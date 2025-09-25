<template>
  <div
    v-if="object[attribute] != undefined"
    class="modal-sidebar__settings-item">
    <div class="row">
      <div class="col-xs-12 mb-15">
        <h3 class="settings__section__title">Elements align</h3>
      </div>
      <div class="col-xs-12">
        <div :class="currentTextAlign('left')" class="align_cmd">
          <span class="align-left" @click="setTextAlign('left')"/>
        </div>

        <div :class="currentTextAlign('center')" class="align_cmd">
          <span class="align-center" @click="setTextAlign('center')"/>
        </div>

        <div :class="currentTextAlign('right')" class="align_cmd">
          <span class="align-right" @click="setTextAlign('right')"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
      attribute: {
        type: String,
        default: 'text-align',
      },
    },
    methods: {
      currentTextAlign(value) {
        if (this.object[this.attribute] === value) {
          return 'current';
        }
      },
      setTextAlign(value) {
        this.object[this.attribute] = value;
        this.$emit('change');
      },
    },
  };
</script>
