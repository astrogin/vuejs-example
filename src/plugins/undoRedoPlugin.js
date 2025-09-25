window.canRecord = false;

class UndoRedoHistory {
  constructor() {
    this.store = null;
    this.history = [];
    this.inProgress = false;
    this.currentIndex = 0;
    this.historyLength = 21;
  }

  init(store) {
    this.store = store;
  }

  watchChanges() {
    if (window.canRecord && this.store._committing === false) {
      let snapshot = {
        timestamp: new Date().getTime(),
        value: JSON.stringify(this.store.state),
      };
      if (!this.history.length ||
        ((snapshot.timestamp - this.history[0].timestamp) > 1000)) {
        if (this.currentIndex !== 0) {
          this.history.splice(0, this.currentIndex);
          this.currentIndex = 0;
        }
        this.addState(snapshot);
      }
    }
  }

  addState(snapshot) {
    if (this.history.length) {
      window.hasUnsavedChanges = true;
    }
    this.history.unshift(snapshot);
    if (this.history.length > this.historyLength) {
      this.history.pop();
    }
  }

  undo() {
    let self = this;
    return new Promise(function(resolve, reject) {
      if (self.currentIndex < (self.historyLength - 1)) {
        self.currentIndex++;
        const prevState = self.history[self.currentIndex];
        window.canRecord = false;
        self.store.replaceState(JSON.parse(prevState.value));
        setTimeout(() => {
          window.canRecord = true;
          resolve();
        }, 0);
      } else {
        resolve();
      }
    });
  }

  redo() {
    let self = this;
    return new Promise(function(resolve, reject) {
      if (self.currentIndex > 0) {
        self.currentIndex--;
        const nextState = self.history[self.currentIndex];
        window.canRecord = false;
        self.store.replaceState(JSON.parse(nextState.value));
        setTimeout(() => {
          window.canRecord = true;
          resolve();
        }, 0);
      } else {
        resolve();
      }
    });
  }
}

export const undoRedoHistory = new UndoRedoHistory();

export const undoRedoPlugin = (store) => {
  undoRedoHistory.init(store);

  let dataForWatch = [
    'columns',
    'components',
    'containers',
    'data',
    'membershipGroups',
    'membershipZones',
    'popups',
    'rows',
    'responsive',
  ];

  dataForWatch.forEach((element) => {
    store.watch((state) => {
      return state.grid[element];
    },
    function() {
      undoRedoHistory.watchChanges();
    },
    {
      immediate: true,
      deep: true,
    });
  });
};
