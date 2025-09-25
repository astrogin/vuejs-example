import Vue from 'vue';

import * as types from 'store/mutation-types';
import _cloneDeep from 'lodash.clonedeep';
import _merge from 'lodash.merge';
import _uniqueId from 'lodash.uniqueid';
import _capitalize from 'lodash.capitalize';
import _has from 'lodash.has';
import _keys from 'lodash.keys';
import _forEach from 'lodash.foreach';

import move from 'lodash-move';
import { COMPONENTS_CONFIG } from 'config/components';
import { DEFAULT_POPUP_CONFIG } from 'config/grid/popup';
import { makeSectionCopy, makeRowCopy } from 'utils/store-helper';

const state = {
  data: [], // Array of container ids in their rendering order
  containers: {},
  rows: {},
  columns: {},
  components: {},
  popups: [],

  selectedContainer: {},
  selectedRow: {},
  selectedColumn: {},
  selectedComponent: {},

  responsive: {
    containers: {
      tablet: {},
      mobile: {},
    },
    rows: {
      tablet: {},
      mobile: {},
    },
    columns: {
      tablet: {},
      mobile: {},
    },
    components: {
      tablet: {},
      mobile: {},
    },
  },
};

const getters = {
  data: () => [],

  customSettings: state => (device, type, id) => (_has(state.responsive[type], `${device}.${id}`)
    ? state.responsive[type][device][id] : null),
  currentContainer: state => state.containers[state.selectedContainer],
  currentRow: state => state.rows[state.selectedRow],
  currentComponent: state => state.components[state.selectedComponent],
  currentColumn: state => state.columns[state.selectedColumn],
  nRows: state => (containerId) => {
    if (!containerId) return [];
    const container = state.containers[containerId];
    const rows = container.rows.map(rowId => state.rows[rowId]);
    return rows;
  },
  nContainers: state => state.data.map(containerId => state.containers[containerId]),
  nColumns: state => (rowId) => {
    if (!rowId) return [];
    const row = state.rows[rowId];
    const columns = row.columns.map(columnId => state.columns[columnId]);
    return columns;
  },
  nComponents: state => (columnId) => {
    if (!columnId) return [];
    const column = state.columns[columnId];
    const components = column.components.map(
      componentId => state.components[componentId],
    );
    return components;
  },
  allComponents: state => _keys(state.components),
  nPopups: state => state.popups.map(containerId => state.containers[containerId]),
};


const mutations = {
  [types.ADD_CONTAINER](state, payload) {
    let { data } = payload;
    const { containerIndex, formLayout } = payload;
    const id = Date.now();

    data = {
      ...data,
      popupSettings: DEFAULT_POPUP_CONFIG,
    };

    data = _cloneDeep(data);

    Vue.set(state.containers, id, {
      id,
      levelType: 'container',
      rows: [],
      ...data,
    });

    if (typeof containerIndex === 'number') {
      state.data.splice(containerIndex + 1, 0, id);
    } else {
      state.data.push(id);
    }

    const container = state.containers[id];
    const rowId = Date.now() + _uniqueId();

    const columnsArray = formLayout.type.split('-');
    const ids = [];
    const colConfig = COMPONENTS_CONFIG.column;

    if (formLayout.isPaddingCol) {
      colConfig['padding-left'] = 20;
      colConfig['padding-right'] = 20;
    }

    _forEach(columnsArray, (val) => {
      const columnId = Date.now() + _uniqueId();

      this.commit(types.ADD_COLUMN, {
        rowId: null,
        data: {
          id: columnId,
          widthType: val,
          settings: COMPONENTS_CONFIG.column,
        },
      });

      ids.push(columnId);
    });

    Vue.set(state.rows, rowId, {
      id: rowId,
      levelType: 'row',
      columns: ids,
      ..._cloneDeep(formLayout),
    });

    container.rows.push(rowId);

    this.dispatch('getObjectTool', {
      type: 'container',
      id,
      object: {
        containerId: id,
        containerIndex: containerIndex + 1,
        name: 'section',
      },
    });


    // this.commit(types.UPDATE_GUIDES, 'free');
  },
  [types.REMOVE_CONTAINER](state, payload) {
    const { containerId } = payload;
    state.data = state.data.filter(id => id !== containerId);
    Vue.delete(state.containers, containerId);
  },
  [types.UPDATE_CONTAINERS_LIST](state, payload) {
    const { list } = payload;
    state.data = list;
  },
  [types.MOVE_CONTAINER_UP](state, payload) {
    const { containerIndex } = payload;
    if ((containerIndex - 1) >= 0) {
      state.data = move(state.data, containerIndex, containerIndex - 1);
    }
  },
  [types.MOVE_CONTAINER_DOWN](state, payload) {
    const { containerIndex } = payload;
    state.data = move(state.data, containerIndex, containerIndex + 1);
  },
  // Rows
  [types.ADD_ROW](state, payload) {
    const { data, containerId, rowIndex } = payload;
    const container = state.containers[containerId];

    const id = payload.newRowId ? payload.newRowId : Date.now();

    Vue.set(state.rows, id, {
      id,
      levelType: 'row',
      columns: [],
      ..._cloneDeep(data),
    });

    if (typeof rowIndex === 'number') {
      container.rows.splice(rowIndex + 1, 0, id);
    } else {
      container.rows.push(id);
    }
  },
  [types.MOVE_ROW_UP](state, payload) {
    const {
      containerId, containerIndex, rowIndex, rowId,
    } = payload;

    if ((rowIndex - 1) >= 0) {
      state.containers[containerId].rows = move(
        state.containers[containerId].rows, rowIndex, rowIndex - 1,
      );
    } else if ((containerIndex - 1) >= 0) {
      const neighborId = state.data[containerIndex - 1];
      state.containers[neighborId].rows.push(rowId);
      state.containers[containerId].rows.splice(rowIndex, 1);
    }
  },
  [types.MOVE_ROW_DOWN](state, payload) {
    const {
      containerId, containerIndex, rowIndex, rowId,
    } = payload;

    if ((rowIndex + 1) === state.containers[containerId].rows.length) {
      const neighborId = state.data[containerIndex + 1];
      if (neighborId) {
        state.containers[neighborId].rows.unshift(rowId);
        state.containers[containerId].rows.splice(rowIndex, 1);
      }
    } else {
      state.containers[containerId].rows = move(
        state.containers[containerId].rows, rowIndex, rowIndex + 1,
      );
    }
  },
  [types.COPY_ROW](state, payload) {
    const {
      containerId, rowIndex, rowId, newRowId,
    } = payload;

    const copy = makeRowCopy(state.rows[rowId], state, state);

    copy.id = newRowId;
    Vue.set(state.rows, newRowId, copy);
    state.containers[containerId].rows.splice(rowIndex + 1, 0, newRowId);
  },
  [types.REMOVE_ROW](state, payload) {
    const { rowId, containerId } = payload;
    const container = state.containers[containerId];
    container.rows = container.rows.filter(id => id !== rowId);
    Vue.delete(state.rows, rowId);
  },
  [types.UPDATE_ROWS_LIST](state, payload) {
    const { list, containerId } = payload;
    const container = state.containers[containerId];
    container.rows = list;
  },
  [types.ADD_COLUMN](state, payload) {
    const { data, rowId } = payload;
    const id = data.id || Date.now();

    Vue.set(state.columns, id, {
      id,
      levelType: 'column',
      components: [],
      ..._cloneDeep(data),
    });

    if (rowId) {
      const row = state.rows[rowId];
      row.columns.push(id);
    }
  },
  [types.REMOVE_COLUMN](state, payload) {
    const { columnId, rowId } = payload;
    const row = state.rows[rowId];
    row.columns = row.columns.filter(id => id !== columnId);
    Vue.delete(state.columns, columnId);
  },
  [types.COPY_COMPONENT](state, payload) {
    const { colId, componentId, componentIndex } = payload;
    const componentCopy = _cloneDeep(state.components[componentId]);
    const id = Date.now() + _uniqueId();
    componentCopy.id = id;
    Vue.set(state.components, id, componentCopy);
    state.columns[colId].components.splice(componentIndex + 1, 0, id);
  },
  [types.ADD_COMPONENT](state, payload) {
    let { data } = payload;
    const { columnId } = payload;
    const column = state.columns[columnId];
    const id = Date.now();

    const componentName = data.name;

    if (componentName && _has(COMPONENTS_CONFIG, componentName)) {
      data = {
        ...data,
        settings: COMPONENTS_CONFIG[componentName],
      };
    }

    data = _cloneDeep(data);

    Vue.set(state.components, id, {
      id,
      levelType: 'component',
      ...data,
    });

    if (payload.indexTo === undefined) {
      column.components.push(id);
    } else {
      column.components.splice(payload.indexTo, 0, id);
    }
  },
  [types.REMOVE_COMPONENT](state, payload) {
    const { componentId, columnId } = payload;
    const column = state.columns[columnId];
    column.components = column.components.filter(id => id !== componentId);
    Vue.delete(state.components, componentId);
    setTimeout(() => {
      setTimeout(this.commit(types.UPDATE_PAGE_FONTS), 0);
    }, 1000);
  },
  [types.UPDATE_COMPONENTS_LIST](state, payload) {
    const { list, columnId } = payload;
    const column = state.columns[columnId];
    column.components = list;
  },
  [types.COPY_CONTAINER](state, payload) {
    const id = Date.now();
    const { containerId, containerIndex } = payload;

    const container = state.containers[containerId];
    const copy = makeSectionCopy(container, state, state);

    copy.id = id;
    Vue.set(state.containers, id, copy);
    state.data.splice(containerIndex + 1, 0, id);
  },
  [types.SET_SELECTED_GRID_ELEMENT](state, payload) {
    const { type, id } = payload;
    state[`selected${_capitalize(type)}`] = id;
  },
  [types.ADD_POPUP_CONTAINER](state, payload) {
    const { name } = payload;
    const id = Date.now();

    let data = {
      popupSettings: DEFAULT_POPUP_CONFIG,
    };

    data = _cloneDeep(data);
    data.popupSettings.name = name;

    Vue.set(state.containers, id, {
      id,
      levelType: 'container',
      rows: [],
      type: 'popup',
      ...data,
    });

    state.popups.push(id);
  },
  [types.REMOVE_POPUP_CONTAINER](state, payload) {
    const { containerId } = payload;
    state.popups = state.popups.filter(id => id !== containerId);
    Vue.delete(state.containers, containerId);
  },

  [types.INSERT_TPL_CONTAINER](state, payload) {
    // console.log(payload);
    const { containerIndex, tpl } = payload;

    const containerId = Date.now();


    Vue.set(state.containers, containerId, {
      id: containerId,
      levelType: 'container',
      rows: [],
    });

    if (typeof containerIndex === 'number') {
      state.data.splice(containerIndex + 1, 0, containerId);
    } else {
      state.data.push(containerId);
    }

    const tplContainer = tpl.grid.containers[tpl.grid.data[0]];
    const copy = makeSectionCopy(tplContainer, tpl.grid, state);

    copy.id = containerId;
    Vue.set(state.containers, containerId, copy);
  },

  [types.CHANGE_COLUMN_WIDTH](state, { columnId, newWidth }) {
    state.columns[columnId].widthType = newWidth;
  },

  [types.DELETE_LAST_COLUMN_FROM_ROW](state, { rowId }) {
    state.rows[rowId].columns.splice(-1, 1);
  },
  [types.SET_CUSTOM_SETTINGS](state, payload) {
    const {
      device, type, id, copyObject,
    } = payload;
    Vue.set(state.responsive[type][device], id, copyObject);
  },
  [types.UNSET_CUSTOM_SETTING](state, payload) {
    const { device, type, id } = payload;
    Vue.delete(state.responsive[type][device], id);
  },
};

const actions = {
  addContainer: ({ commit }, payload) => {
    commit(types.ADD_CONTAINER, payload);
  },
  removeContainer: ({ commit }, payload) => {
    commit(types.REMOVE_CONTAINER, payload);
    commit(types.UNSET_OBJECT_TOOL);
  },
  updateContainersList: ({ commit }, payload) => {
    commit(types.UPDATE_CONTAINERS_LIST, payload);
  },
  moveContainerUp: ({ commit }, payload) => {
    commit(types.MOVE_CONTAINER_UP, payload);
  },
  moveContainerDown: ({ commit }, payload) => {
    commit(types.MOVE_CONTAINER_DOWN, payload);
  },
  copyContainer: ({ commit }, payload) => {
    commit(types.COPY_CONTAINER, payload);
  },
  addRow: ({ dispatch, commit }, payload) => {
    const { data: { type, isPaddingCol } } = payload;
    const columnsArray = type.split('-');
    const ids = [];

    payload.newRowId = Date.now() + _uniqueId();

    const colConfig = COMPONENTS_CONFIG.column;

    if (isPaddingCol) {
      colConfig['padding-left'] = 20;
      colConfig['padding-right'] = 20;
    }
    _forEach(columnsArray, (val) => {
      const id = Date.now() + _uniqueId();
      commit(types.ADD_COLUMN, {
        rowId: payload.rowId ? payload.rowId : null,
        data: {
          id,
          widthType: val,
          isPaddingCol,
          settings: colConfig,
        },
      });
      ids.push(id);
    });

    if (!payload.rowId) {
      commit(types.ADD_ROW, _merge({}, payload, { data: { columns: ids } }));
    }
    dispatch('getObjectTool', {
      type: 'row',
      id: payload.newRowId,
      object: {
        containerId: payload.containerId,
        containerIndex: payload.containerIndex,
        name: 'row',
        rowId: payload.newRowId,
        rowIndex: payload.rowIndex + 1,
      },
    });
    return payload.newRowId;
  },
  copyRow: ({ commit }, payload) => {
    payload.newRowId = Date.now() + _uniqueId();
    commit(types.COPY_ROW, payload);
    return payload.newRowId;
  },
  addRowEmptyRow: ({ commit }, payload) => {
    commit(types.ADD_ROW, payload);
  },
  addColumnToRow: ({ commit }, { rowId, columnWidth, isPaddingCol }) => {
    const columnId = Date.now() + _uniqueId();
    commit(types.ADD_COLUMN, {
      rowId,
      data: {
        id: columnId,
        widthType: columnWidth,
        isPaddingCol,
        settings: COMPONENTS_CONFIG.column,
      },
    });
  },
  removeRow: ({ commit }, payload) => {
    commit(types.REMOVE_ROW, payload);
  },
  updateRowsList: ({ commit }, payload) => {
    commit(types.UPDATE_ROWS_LIST, payload);
  },
  moveRowUp: ({ commit }, payload) => {
    commit(types.MOVE_ROW_UP, payload);
  },
  moveRowDown: ({ commit }, payload) => {
    commit(types.MOVE_ROW_DOWN, payload);
  },
  copyComponent: ({ commit }, payload) => {
    commit(types.COPY_COMPONENT, payload);
  },
  addComponent: ({ commit }, payload) => {
    commit(types.ADD_COMPONENT, payload);
  },
  updateComponentsList: ({ commit }, payload) => {
    commit(types.UPDATE_COMPONENTS_LIST, payload);
  },
  removeComponent: ({ commit }, payload) => {
    commit(types.REMOVE_COMPONENT, payload);
  },
  removePopupContainer: ({ getters, dispatch, commit }, payload) => {
    const { containerId } = payload;
    if (getters.currentPopup === containerId) {
      dispatch('closePopup');
    }
    commit('REMOVE_POPUP_CONTAINER', payload);
  },
  setNewColumnCountToRow: ({ dispatch, commit }, { row, columnModel }) => {
    const columnWidth = columnModel.tpl.split('-')[0];
    const columnsCount = row.columns.length;

    // Change the width of the old columns
    _forEach(row.columns, (oldCol) => {
      commit(types.CHANGE_COLUMN_WIDTH, {
        columnId: oldCol,
        newWidth: columnWidth,
      });
    });

    // if current count more than new count then delete columns
    if (columnsCount > columnModel.sum) {
      // Delete unnecessary columns from row
      const deleteCount = columnsCount - columnModel.sum;
      for (let i = 0; i < deleteCount; i += 1) {
        commit(types.DELETE_LAST_COLUMN_FROM_ROW, { rowId: row.id });
      }
    }

    // if current count less than new count then add new columns
    if (columnsCount < columnModel.sum) {
      // Add new column to row
      for (let i = 0; i < columnModel.sum - columnsCount; i += 1) {
        const payload = {
          rowId: row.id,
          columnWidth,
          isPaddingCol: row.isPaddingCol,
        };
        dispatch('addColumnToRow', payload);
      }
    }
  },
  enableCustomSettings({ commit, state }, payload) {
    const { type, id } = payload;
    payload.copyObject = _cloneDeep(state[type][id]);
    commit(types.SET_CUSTOM_SETTINGS, payload);
  },
  disableCustomSettings({ commit }, payload) {
    commit(types.UNSET_CUSTOM_SETTING, payload);
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
