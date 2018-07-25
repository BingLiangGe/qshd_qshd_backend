import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';

export const columns = [
  {
    title: '用户账号',
    dataIndex: 'userAccount',
  },
  {
    title: '用户昵称',
    dataIndex: 'nickName',
  },
  {
    title: '联系方式',
    dataIndex: 'mobile',
  },
  {
    title: '注册时间',
    dataIndex: 'registerTime',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    render: (text, record) => (<Link to={`/appUserList/${record.id}`}>详情</Link>)
  },
];

const mockData = [
  {
    userAccount: 'hahah',
    nickName: 'heheh',
    mobile: '哗啦啦啦',
    id: 123,
  }
];

export default class BaseTable extends Component {


  render() {
    return (
      <Table
        columns={columns}
        dataSource={mockData}
      />
    );
  }
}
