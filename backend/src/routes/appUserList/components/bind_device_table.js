import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';

const columns = [
  {
    title: 'mac地址',
    dataIndex: 'mac',
  },
  {
    title: '序列号',
    dataIndex: 'sno',
  },
  {
    title: '设备状态',
    dataIndex: 'statusDesc',
  },
  {
    title: '在线状态',
    dataIndex: 'onLineStatus',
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
        <h3 style={sty.title}>已绑定设备</h3>
        <Table
          columns={columns}
          dataSource={mockData}
        />
      </div>
    );
  }
}
