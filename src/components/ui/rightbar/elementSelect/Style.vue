<template>
  <div>
    <el-collapse class="element-select">
      <el-collapse-item
        class="element-select__title element-select_text"
        title="Text Blocks"
        name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row element-select__block">
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="textComponent">
                  <img src="~assets/images/textblock.svg">
                  <div>Text block</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="headline">
                  <img src="~assets/images/headline.svg">
                  <div>Headline</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="bullets">
                  <img src="~assets/images/bullets.svg">
                  <div>Bullets</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="number">
                  <img src="~assets/images/number.svg">
                  <div>Numbers</div>
                </div>
              </draggable>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="element-select">
      <el-collapse-item
        class="element-select__title element-select_image"
        title="Image. Media"
        name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row element-select__block">
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="imageSelector">
                  <img src="~assets/images/imageblock.svg">
                  <div>Image</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column
              mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="iconSelector">
                  <img src="~assets/images/rb-dnd-icons.svg">
                  <div>Icon</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="videoComponent">
                  <img src="~assets/images/video.svg">
                  <div>Video</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="slideshow">
                  <img src="~assets/images/slideshow.svg">
                  <div>Slideshow</div>
                </div>
              </draggable>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="element-select">
      <el-collapse-item
        class="element-select__title element-select_contact"
        title="Contact. Social"
        name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row element-select__block">
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column
              mb-25">
              <draggable
                :options="draggableOptions"
                class="w-100"
                @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="social">
                  <img src="~assets/images/social.svg">
                  <div>Social</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column
              mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="fb">
                  <img src="~assets/images/facebooks.svg">
                  <div>Facebook</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="emailForm">
                  <img src="~assets/images/form.svg">
                  <div>Form</div>
                </div>
              </draggable>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="element-select">
      <el-collapse-item
        class="element-select__title element-select_menublock"
        title="Menu. Navigation"
        name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row element-select__block">
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="menuComponent">
                  <img src="~assets/images/menu.svg">
                  <div>Menu</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="mobileMenuComponent">
                  <img src="~assets/images/menumobile.svg">
                  <div>Mobile menu</div>
                </div>
              </draggable>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="element-select">
      <el-collapse-item
        class="element-select__title element-select_other"
        title="Other Elements"
        name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row element-select__block">
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column
              mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="buttonComponent">
                  <img src="~assets/images/btn.svg">
                  <div>Button</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column
              mb-25">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="timer">
                  <img src="~assets/images/timer.svg">
                  <div>Timers</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="custom">
                  <img src="~assets/images/custom.svg">
                  <div>Custom</div>
                </div>
              </draggable>
            </div>
            <div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column">
              <draggable :options="draggableOptions" @end="endDrag">
                <div
                  class="element-select__icon"
                  data-component-name="divider">
                  <img src="~assets/images/divider.svg">
                  <div>Divider</div>
                </div>
              </draggable>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-collapse class="element-select">
      <el-collapse-item
        class="element-select__title element-select_ready"
        title="Ready blocks"
        name="1">
        <div class="modal-sidebar__settings-item">
          <div class="row element-select__block">
            <div
              class="col-sm-6
                d-flex
                align-items-center
                just-content-center
                flex-column"
              @click="togglePopup">
              <div class="element-select__icon"/>
              <img src="~assets/images/popup.svg">
              Popup
            </div>
            <!--<div class="col-sm-6
              d-flex
              align-items-center
              just-content-center
              flex-column
              mb-10">
              <div class="element-select__icon" />
              <img src="~assets/images/icontext.svg">
              Icon+text
            </div>-->
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex';
  import draggable from 'vuedraggable';

  export default {
    components: {
      draggable,
    },
    computed: {
      ...mapGetters([
        'popupState',
      ]),
      draggableOptions() {
        return {
          group: {name: 'componentsList', pull: 'clone', put: false},
          clone: true,
          handle: '.element-select__icon',
          ghostClass: 'sortable-ghost',
          animation: 0,
        };
      },
    },
    methods: {
      ...mapActions([
        'addComponent',
        'togglePopup',
      ]),

      endDrag(event) {
        try {
          if (event.item.offsetParent.attributes['data-id'].value) {
            let columnId = event.item.offsetParent.attributes['data-id'].value;
            let name = event.item.attributes['data-component-name'].value;
            let indexTo = this.findRow(event.item);

            event.item.parentNode.removeChild(event.item);

            this.addComponent({
              data: {name: name},
              columnId: columnId,
              indexTo: indexTo}
            );
          }
        } catch (err) {
          return;
        }

        return false;
      },

      findRow(node) {
        let i = 0;

        while (node.previousSibling) {
          node = node.previousSibling;
          if (node.nodeType === 1) {
            i++;
          }
        }

        return i;
      },
    },
  };
</script>
