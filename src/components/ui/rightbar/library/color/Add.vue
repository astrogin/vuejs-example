<template>
  <div>
    <input
      v-model="libraryTitle"
      class="settings__title-page mt20 mb-15"
      placeholder="Library name">
    <div class="row style-row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <inline-color-picker
          :value="true"
          :color="color"
          class="el-color-picker__panel inline"
          show-alpha
          no-buttons
          @pick="addColor"/>
        <span
          v-for="(color, index) in libraryColors"
          :key="index"
          style="position: relative">
          <div :class="[
            'el-color-picker',
            'style-color color-in-library',
            'new-style-color'
          ]">
            <div class="el-color-picker__trigger">
              <span class="el-color-picker__color is-alpha">
                <span
                  :style="{backgroundColor: color}"
                  class="el-color-picker__color-inner"/>
              </span>
            </div>
          </div>
          <span class="color-delete" @click="deleteColor(index)" />
        </span>
        <p v-if="libraryColors.length == 0" class="library__description">
          Please, add one and more color in library.
        </p>
        <button
          :disabled="libraryTitle === '' || libraryColors.length == 0"
          class="library__add-library"
          @click="saveToLibrary">
          Create library
        </button>
        <button class="library__add-library" @click="clear">
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import Color from 'plugins/ExtendedColorPicker/src/color';
  import InlineColorPicker
    from 'plugins/ExtendedColorPicker/src/components/picker-dropdown';

  export default {
    components: {
      InlineColorPicker,
    },
    data() {
      const color = new Color({
        enableAlpha: true,
      });
      return {
        color,
        libraryTitle: '',
        libraryColors: [],
      };
    },
    methods: {
      ...mapActions([
        'createColorLibrary',
      ]),
      addColor() {
        if (this.color.value) {
          this.libraryColors.push(this.color.value);
        }
      },
      deleteColor(id) {
        this.libraryColors.splice(id, 1);
      },
      saveToLibrary() {
        if (this.libraryColors.length > 0) {
          this.createColorLibrary({
            title: this.libraryTitle,
            colors: this.libraryColors,
          });

          this.clear();
        }
      },
      clear() {
        this.libraryTitle = '';
        this.libraryColors = [];
        this.$parent.isAddingColor = false;
      },
    },
  };
</script>
