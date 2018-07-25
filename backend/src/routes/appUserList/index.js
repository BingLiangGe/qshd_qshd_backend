import React, { Component } from 'react';
import { connect } from 'dva';
import { Table, Filter } from './components';

@connect(({ app }) => ({ app }))
export default class AppUserList extends Component {
  render() {
    return (
      <div className="content-inner">
        <Filter />
        <Table />
      </div>
    );
  }
}
