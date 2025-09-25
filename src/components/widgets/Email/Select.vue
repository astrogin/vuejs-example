<template>
  <select :name="name" :required="item.required" class="form-control">
    <template v-if="list.hasOwnProperty('group')">
      <optgroup v-for="grp in list.groups" :key="grp.value" :label="grp.label">
        <option
          v-for="(opt, index) in grp.states"
          :key="index + '-' + opt.value"
          :value="opt.value">
          {{opt.label}}
        </option>
      </optgroup>
    </template>
    <template v-else>
      <option
        v-for="(opt, index) in list"
        :key="index + '-' + opt.value"
        :value="opt.value">
        {{opt.label}}
      </option>
    </template>
  </select>
</template>

<script>
  import {loadJson} from 'api/local';

  export default {
    props: {
      item: {
        type: Object,
        required: true,
      },
      customListName: {
        type: String,
        default: null,
      },
    },
    data() {
      return {
        jsonList: [],
      };
    },
    computed: {
      name() {
        return this.item['input-type'] === 'custom' ?
          this.item['input-custom-name'] : this.item['input-type'];
      },
      list() {
        if (this.item['input-type'] !== 'custom') {
          return this.jsonList;
        }
        return this.item['input-custom'];
      },
    },
    watch: {
      item: {
        handler(newValue, oldValue) {
          this.updateList();
        },
        deep: true,
      },
    },
    created() {
      this.updateList();
    },
    methods: {
      updateList() {
        let type = this.item['input-type'];
        if (this.customListName) {
          type = this.customListName;
        }
        if (type !== 'none' && type !== 'custom') {
          loadJson(type, (list) => {
            this.jsonList = list;
          });
        }
      },
    },
  };
</script>
