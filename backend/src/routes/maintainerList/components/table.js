import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import getPagination from '../../../components/pagination';

export const columns = [
  {
    title: '序号',
    dataIndex: 'index',
  },
  {
    title: '姓名',
    dataIndex: 'username',
  },
  {
    title: '手机号',
    dataIndex: 'mobile',
  },
  {
    title: '当前所属',
    dataIndex: 'ownerName',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    render: (text, record) => (<Link to={`/maintainerList/${record.id}`}>详情</Link>)
  },
];

@connect(
  ({ maintainerList }) => ({ maintainerList })
)
export default class BaseTable extends Component {

  componentDidMount() {
    this.query();
  }

  query = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'maintainerList/query',
      payload: {}
    });
  }

  onChange = (selectedKeys) => {
    this.props.dispatch({
      type: 'maintainerList/updateState',
      payload: {
        selectedKeys,
      }
    });
  }

  onPageChange = (current) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'maintainerList/query',
      payload: {
        current,
      }
    });
  }

  onShowSizeChange = (current, size) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'maintainerList/query',
      payload: {
        current, size,
      }
    });
  }

  render() {
    const { maintainerList } = this.props;
    const { selectedKeys, list, queryData } = maintainerList;
    const { current, size, total } = queryData;
    const rowSelection = {
      onChange: this.onChange,
      selectedRowKeys: selectedKeys,
    };
    return (
      <Table
        columns={columns}
        dataSource={list}
        rowSelection={rowSelection}
        pagination={getPagination({
          current, size, total,
          onChange: this.onPageChange,
          onShowSizeChange: this.onShowSizeChange,
        })}
      />
    );
  }
}
