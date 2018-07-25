import React, { Component } from 'react';
import { connect } from 'dva';
import { SearchBtn, SearchKeyword } from '@c/filters';
import { columns } from './table';

const sty = {
  container: {
    padding: '10px 20px',
    paddingBottom: 5,
  },
  search: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  operation: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 10,
  },
  but: {
    marginRight: '1em'
  },
};

@connect(({ installOrder }) => ({ installOrder }))
export default class Filter extends Component {

  reset = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installOrder/reset',
      payload: {
        defaultKey: '',
      }
    });
  }

  render() {
    return (
      <div style={sty.container}>
        <div style={sty.search}>
          <SearchKeyword
            columns={columns.filter(c => c.dataIndex === 'orderNo' || c.dataIndex === 'userName')}
            namespace="installOrder"
          />
          <SearchBtn
            namespace="installOrder"
            reset={this.reset}
          />
        </div>
      </div>
    );
  }
}
