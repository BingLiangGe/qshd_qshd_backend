import React, { Component } from 'react';
import { connect } from 'dva';
import { Table, Filter, AddModal } from './components';

@connect(({ app }) => ({ app }))
export default class MaintainerList extends Component {
  render() {
    return (
      <div className="content-inner">
        <Filter />
        <AddModal />
        <Table />
      </div>
    );
  }
}
