import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import getPagination from '../../../../components/pagination';

export const columns = [
  {
    title: '序号',
    dataIndex: 'index',
  },
  {
    title: '名称',
    dataIndex: 'name',
  },
  {
    title: '展示时间(秒)',
    dataIndex: 'showTime',
  },
  {
    title: '展示顺序',
    dataIndex: 'sort',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    render: (text, record) => (<Link to={`/appAd/${record.id}`}>详情</Link>),
  }
];

@connect(({ appAd }) => ({ appAd }))
export default class BaseTable extends Component {

  componentDidMount() {
    this.query();
  }

  query = (queryData = {}) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'appAd/queryList',
      payload: queryData,
    });
  }

  onShowSizeChange = (current, size) => {
    this.query({
      current,
      size,
    });
  }

  onPageChange = (current) => {
    this.query({
      current,
    });
  }

  rowSelectionChange = (selectedKeys) => {
    this.props.dispatch({
      type: 'appAd/set',
      selectedKeys,
    });
  }

  render() {
    const { appAd: { list, queryData, selectedKeys }, } = this.props;
    const rowSelection = {
      onChange: this.rowSelectionChange,
      selectedRowKeys: selectedKeys,
    };
    return (
      <Table
        columns={columns}
        dataSource={list}
        pagination={getPagination({
          current: queryData.current,
          size: queryData.size,
          total: queryData.total,
          onChange: this.onPageChange,
          onShowSizeChange: this.onShowSizeChange,
        })}
        rowSelection={rowSelection}
        rowKey="id"
      />
    );
  }
}
