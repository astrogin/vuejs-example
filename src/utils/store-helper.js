import Vue from 'vue';

import _cloneDeep from 'lodash.clonedeep';
import _cloneDeepWith from 'lodash.clonedeepwith';
import _forEach from 'lodash.foreach';
import _uniqueId from 'lodash.uniqueid';

export function makeSectionCopy(container, source, state) {
  return _cloneDeepWith(container, function(value, key) {
    if (key === 'rows') {
      let copyRows = [];
      _forEach(value, function(rowId, rowIndex) {
        let rowCopy = makeRowCopy(source.rows[rowId], source, state);
        let rowIdOriginal = rowCopy.id;
        let id = Date.now() + _uniqueId();
        rowCopy.id = id;
        Vue.set(state.rows, id, rowCopy);
        copyRows.push(rowCopy.id);
      });

      return copyRows;
    }
  });
}

export function makeRowCopy(row, source, state) {
  return _cloneDeepWith(row, function(rowValue, rowKey) {
    if (rowKey === 'columns') {
      let copyCols = [];
      _forEach(rowValue, function(colId, colIndex) {
        let colCopy = makeColumnCopy(source.columns[colId], source, state);
        let id = Date.now() + _uniqueId();
        colCopy.id = id;
        Vue.set(state.columns, id, colCopy);
        copyCols.push(colCopy.id);
      });
      return copyCols;
    }
  });
}

export function makeColumnCopy(column, source, state) {
  return _cloneDeepWith(column, function(colValue, colKey) {
    if (colKey === 'components') {
      let copyComponents = [];
      _forEach(colValue, function(componentId, componentIndex) {
        let componentCopy = _cloneDeep(source.components[componentId]);
        let id = Date.now() + _uniqueId();
        componentCopy.id = id;
        Vue.set(state.components, id, componentCopy);
        copyComponents.push(componentCopy.id);
      });
      return copyComponents;
    }
  });
}

export function getColumnByComponentId(columns, componentId) {
  for (let _column in columns) {
    if (columns.hasOwnProperty(_column)) {
      for (let component of columns[_column].components) {
        if (component === componentId) {
          return columns[_column];
        }
      }
    }
  }
}
