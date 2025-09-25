
import {mapGetters, mapActions} from 'vuex';

export const tools = {
  computed: {
    ...mapGetters([
      'isStatic',
      'toolsElement',
      'issetGuides',
    ]),
    isSelected() {
      if (!this.isStatic) {
        if (this.toolsElement.id === this.id) {
          return 'selected';
        } else if (this.issetGuides(this.elType)) {
          return 'highlighted';
        }
      }
    },
    toolObject() {
      switch (this.elType) {
        case 'container':
          return {
            containerId: this.id,
            containerIndex: this.index,
            name: 'section',
          };
        case 'row':
          return {
            rowId: this.id,
            containerId: this.containerId,
            containerIndex: this.containerIndex,
            rowIndex: this.rowIndex,
            name: 'row',
          };
        case 'column':
          return {
            name: 'column',
          };
        case 'component':
          return {
            componentId: this.id,
            colId: this.colId,
            index: this.componentIndex,
            columnId: this.$parent.$parent.$parent.id,
            name: this.data.name,
          };
        default:
          return {};
      }
    },
  },
  methods: {
    ...mapActions([
      'getObjectTool',
    ]),
    selectElement(event) {
      if (this.issetGuides(this.elType) || this.issetGuides('free')) {
        event.stopPropagation();
        this.getObjectTool({
          type: this.elType,
          id: this.id,
          object: this.toolObject,
        });
      }
    },
  },
};
