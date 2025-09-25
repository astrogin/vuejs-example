<template>
  <div class="undo_redo">
    <div :class="{'disabled': !undoable}" class="fl undo" @click="undo"/>
    <div :class="{'disabled': !redoable}" class="fr redo" @click="redo"/>
  </div>
</template>

<script>
  import {undoRedoHistory} from 'plugins/undoRedoPlugin';
  export default {
    data() {
      return {
        undoRedoHistory: undoRedoHistory,
      };
    },
    computed: {
      undoable() {
        return this.undoRedoHistory.history.length &&
          (this.undoRedoHistory.currentIndex <
            this.undoRedoHistory.history.length - 1);
      },
      redoable() {
        return this.undoRedoHistory.currentIndex > 0;
      },
    },
    methods: {
      undo() {
        if (this.undoable) {
          this.$bus.$emit('stateReplaceInProgress', {status: true});
          this.undoRedoHistory.undo().then(() => {
            this.$bus.$emit('stateReplaceInProgress', {status: false});
          });
        }
      },
      redo() {
        this.$bus.$emit('stateReplaceInProgress', {status: true});
        this.undoRedoHistory.redo().then(() => {
          this.$bus.$emit('stateReplaceInProgress', {status: false});
        });
      },
    },
  };
</script>
<style type="text/css">
  .undo_redo .fr.redo.disabled,
  .undo_redo .fl.undo.disabled, {
    opacity: 0.4;
  }

  .undo_redo .fr.redo.disabled:hover {
    background-image: url(~assets/images/right-icons/redo.png);
  }
  .undo_redo .fl.undo.disabled:hover {
    background-image: url(~assets/images/right-icons/undo.png);
  }
</style>
