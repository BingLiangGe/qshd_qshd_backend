import React, { Component } from 'react';
import { Table, Filter, AddModal } from './components';

export default class AppAd extends Component {
  render() {
    return (
      <div className="content-inner">
        <Filter />
        <Table />
        <AddModal />
      </div>
    );
  }
}
