import React, { Component } from 'react';
import { Table } from 'antd';

export default class SimpleTable extends Component {
  render() {
    return (
      <Table {...this.props} />
    );
  }
}
