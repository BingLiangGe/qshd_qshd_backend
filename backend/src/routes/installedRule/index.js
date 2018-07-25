import React, { Component } from 'react';
import { Table, Filter, AddModal, LinkModal } from './components';

export default class InstalledRule extends Component {
  render() {
    return (
      <div className="content-inner">
        <Filter
          defaultSearchKey="ruleName"
        />
        <LinkModal />
        <AddModal />
        <Table
          namespace="installedRule"
          exportTitle="test"
          showSelected
        />
      </div>
    );
  }
}
