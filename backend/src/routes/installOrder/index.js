import React, { Component } from 'react';
import { Table, Filter } from './components';

export default class InstallOrder extends Component {
  render() {
    return (
      <div className="content-inner">
        <Filter
          defaultSearchKey="name"
        />
        <Table
          namespace="installOrder"
          exportTitle="test"
        />
      </div>
    );
  }
}
