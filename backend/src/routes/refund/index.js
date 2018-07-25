import React, { Component } from 'react';
import { Table, Filter, Operation } from './components';
import { connect } from 'dva';

@connect(({ refund }) => ({ refund }))
export default class Refund extends Component {

  componentWillUnmount() {
    // this.props.dispatch({
    //   type: 'refund/updateState',
    //   payload: {
    //     refundStatus: 1,
    //   }
    // });
  }

  render() {
    return (
      <div className="content-inner">
        <Filter />
        <Operation />
        <Table exportTitle="refundExport" />
      </div>
    );
  }
}
