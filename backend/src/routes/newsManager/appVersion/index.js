import React, { Component } from 'react';
import { Table, Filter, AddModal } from './components';

export default class AppVersion extends Component {
  render() {
    return (
      <div className="content-inner">
        <AddModal />
        <Filter />
        <Table />
      </div>
    );
  }
}
