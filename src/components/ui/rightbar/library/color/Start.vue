<template>
  <div>
    <div class="row style-row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <h2 class="library-start"><b>Start</b> right now!</h2>
      </div>
    </div>
    <div class="row style-row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <p class="library__description">
          This is the place where you can
          <b class="library__description__selection">
            store color palettes and
          </b> use
          <b class="library__description__selection">them at any</b> time.
        </p>
      </div>
    </div>
    <div class="row style-row">
      <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <div class="box-library__add-style first">
          <button
            class="library__add-style"
            @click="$parent.isAddingColor = true">
            Add new color set
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
