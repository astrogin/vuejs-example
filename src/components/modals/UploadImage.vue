<template>
  <div class="b-settings">
    <div class="modal__btn-close" @click="cancelTrigger">
      <span class="icons8-delete-2" />
    </div>
    <div slot="modal-header" class="modal-header">
      <div class="fl">
        <div class="box-checkbox box-checkbox-image">
          <label
            :class="{ current: tab == 'uploaded'}"
            class="control radio_label">
            <input
              type="radio"
              name="shippable"
              @click="changeTab('uploaded')">
            <div class="control__btn-checkbox">Your image</div>
          </label>
          <label
            :class="{ current: tab == 'rty'}"
            class="control radio_label radio_label-second">
            <input
              type="radio"
              name="shippable"
              @click="changeTab('rty')">
            <div class="control__btn-checkbox">ready to use</div>
          </label>
        </div>
      </div>
      <div class="fr">
        <!--<div class="dib">
            <input
              type="text"
              class="ics_input"
              placeholder="Search for a image">
        </div> -->

        <el-upload
          :on-remove="handleRemove"
          :action="actionUrl"
          :headers="headers"
          :file-list="uploadedImages"
          :show-file-list="false"
          :before-upload="beforeUpload"
          :on-success="afterUpload"
          :on-error="afterUpload"
          multiple>
          <div class="modal__btn-upload">
            {{ loading ? 'Loading...' : 'Upload File'}}
          </div>
        </el-upload>


      </div>
    </div>
    <div
      v-bar
      v-loading="loading"
      slot="modal-body"
      class="modal-body modal-body-scroll">
      <div>
        <!-- <div class="ac mt50">
            <i>You haven't uploaded any image yet</i>
            </div> -->
        <div v-if="tab == 'rty'" class="images-list">
          <input class="search-img w100p" placeholder="Search or paste URL">
          <div
            v-for="(rtyImage, index) in rtyImages"
            :key="index"
            class="images-item"
            v-on:click="selectImage(rtyImage, true)">
            <img :src="getRTYImageThumbUrl(rtyImage)">

          </div>
        </div>
        <div v-if="tab == 'uploaded'" class="images-list">
          <input class="search-img w100p hidden" placeholder="Search or paste URL">
          <div
            v-for="(image, index) in uploadedImages"
            :key="index"
            class="images-item">
            <img
              :src="getImageThumbUrl(image)"
              v-on:click="selectImage(image, false)" >
            <div class="images-delete-icon" @click="deleteImage(image)">
              <i class="fa fa-trash" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapActions} from 'vuex';
  import {Http, config} from 'bootstrap/http';
  import {READY_TO_USE_IMAGES} from 'config/widgets/ready-to-use-images';

  export default {
    props: {
      keyForChange: {
        type: null,
        default: {},
      },
      object: {
        type: null,
        default: {},
      },
      push: {
        type: null,
        default: false,
      },
    },
    data() {
      return {
        'loading': false,
        'rtyImages': READY_TO_USE_IMAGES,
        'tab': 'rty',
        'uploadedImages': [],
      };
    },
    computed: {
      actionUrl() {
        return config.baseURL + '/images';
      },
      headers() {
        return {'Authorization': config.headers['Authorization']};
      },
    },
    created() {
      this.getImages();
    },
    methods: {
      ...mapActions([
        'addContainer',
        'removeContainer',
      ]),
      afterUpload(response, file, fileList) {
        this.loading = false;
        this.getImages();
      },
      beforeUpload(file) {
        this.loading = true;
      },
      cancelTrigger() {
        this.$emit('out');
      },
      changeTab(tab) {
        this.tab = tab;
      },
      selectImage(item, isRTY) {
        let url = isRTY ?
          this.getRTYImageFullUrl(item) :
          this.getImageFullUrl(item);

        if (this.push) {
          this.object[this.keyForChange].push(url);
        } else {
          this.$set(this.object, this.keyForChange, url);
        }
        this.$emit('out');
      },
      getImageFullUrl(item) {
        let url = process.env.CDN_URL + '/o/' + item.name;

        return url;
      },
      getRTYImageFullUrl(item) {
        let url = process.env.CDN_URL + '/o/' + item.id;

        if (item.format === 'gif' || item.format === 'png') {
          url += '.' + item.format;
        } else {
          url += '.jpg';
        }

        return url;
      },
      getRTYImageThumbUrl(item) {
        let url = process.env.CDN_URL + '/z/w/120/h/120/';
        url += item.id;

        if (item.format === 'gif' || item.format === 'png') {
          url += '.' + item.format;
        } else {
          url += '.jpg';
        }

        return url;
      },
      getImageThumbUrl(item) {
        let url = process.env.CDN_URL + '/z/w/120/h/120/';
        return url + item.name;
      },
      getImages() {
        let ctx = this;
        ctx.loading = true;
        Http.get('images')
          .then(
            (response) => {
              ctx.uploadedImages = response.data.data;
              ctx.loading = false;
            }
          ).catch(() => {
            ctx.loading = false;
        });
      },
      deleteImage(image) {
        let ctx = this;
        ctx.loading = true;
        Http.delete(`images/${image.id}`)
          .then(
            (response) => {
              ctx.loading = false;
              ctx.getImages();
            }
          ).catch(() => {
            ctx.loading = false;
        });
      },
    },
  };
</script>

<style lang="sass">
.el-upload__input {
  display: none !important;
}
</style>
