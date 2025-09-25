<template>
  <div class="modal-sidebar__settings-item">
    <div class="row">
      <div class="col-xs-12 d-flex align-items-center just-content-end">
        <div class="element-box-select single">
          <el-select
            v-model="object[objKey]"
            :style="{'font-family': object[objKey] + ', serif'}"
            filterable
            @change="$emit('change')">
            <el-option
              v-for="(value, index) in fontFamilies"
              :value="value.value"
              :key="index">
              <span :style="{'font-family': value.value + ', serif'}">
                {{value.name}}
              </span>
            </el-option>
          </el-select>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {COMMON_DATA} from 'config/common-data.js';

  export default {
    props: {
      object: {
        type: Object,
        required: true,
      },
      objKey: {
        type: String,
        default: 'font-family',
      },
    },
    data() {
      return {
        fontFamilies: COMMON_DATA['font-families'],
      };
    },
  };
</script>
