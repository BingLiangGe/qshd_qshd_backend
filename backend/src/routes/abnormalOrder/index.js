import React, { Component } from 'react';
import { Table, Filter, RefundModal } from './components';

export default class AbnormalOrder extends Component {
  render() {
    return (
      <div className="content-inner">
        <Filter
          exportTitle="abnormalOrderExport"
        />
        <Table
          exportTitle="abnormalOrderExport"
        />
        <RefundModal />
      </div>
    );
  }
}
