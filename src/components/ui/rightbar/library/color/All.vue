<template>
  <div>
    <el-collapse>
      <el-collapse-item
        v-for="(library, index) in colorLibraries"
        :key="index"
        :title="library.title"
        :name="index">
        <div class="row style-row" style="padding: 0 15px;">
          <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
            <span
              v-for="(color, index) in library.colors"
              :key="index"
              style="position: relative">
              <e-color-picker
                v-model="library.colors[index]"
                class="style-color color-in-library"
                show-alpha
                no-buttons/>
              <span
                class="color-delete"
                @click="deleteColorFromLibrary({id: library.id, index})"/>
            </span>
            <e-color-picker
              class="style-color color-in-library new-style-color"
              show-alpha
              no-buttons
              @change="addColorToLibrary({id: library.id, color: $event})"/>
            <div
              class="col-sm-12 d-flex align-items-center"
              style="padding: 10px 0;">
              <div
                class="text-style__duplicate"
                @click="duplicateColorLibrary(library.id)">
                Duplicate
              </div>
              <div
                class="text-style__delete"
                @click="removeColorLibrary(library.id)">
                Delete
              </div>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <div class="box-library__add-style box-btn-mew-style">
      <button
        class="library__add-style"
        @click="$parent.isAddingColor = true">
        Add new color set
      </button>
    </div>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';

  export default {
    computed: {
      ...mapGetters([
        'colorLibraries',
      ]),
    },
    methods: {
      ...mapActions([
        'removeColorLibrary',
        'duplicateColorLibrary',
        'addColorToLibrary',
        'deleteColorFromLibrary',
      ]),
    },
  };
</script>
