import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';

const columns = [
  {
    title: '工单号',
    dataIndex: 'orderNo',
  },
  {
    title: 'mac地址',
    dataIndex: 'mac',
  },
  {
    title: '工单类型',
    dataIndex: 'workOrderType',
  },
  {
    title: '创建时间',
    dataIndex: 'ctime',
  },
  {
    title: '完成时间',
    dataIndex: 'fTime',
  },
  {
    title: '工单状态',
    dataIndex: 'status',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    render: (text, record) => (<Link to={`/device/${record.sno}`}>详情 </Link>)
  }
];

const mockData = [
  {
    mac: 123,
    sno: 456,
    dataIndex: 'statusDesc',
  }
];

const sty = {
  title: {
    display: 'inline-block',
    margin: 15,
    marginLeft: 0,
    padding: '5px 10px',
    border: '1px solid #ccc',
    borderRadius: 8,
  }
};

export default class BindDeviceTable extends Component {
  render() {
    return (
      <div>
        <h3 style={sty.title}>工单列表</h3>
        <Table
          columns={columns}
          dataSource={mockData}
        />
      </div>
    );
  }
}
