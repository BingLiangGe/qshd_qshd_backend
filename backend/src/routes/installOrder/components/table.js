import React from 'react';
import Table from '@/components/basicTable';
import { Link } from 'dva/router';
import { connect } from 'dva';

export const columns = [
  {
    title: '初装费单号',
    dataIndex: 'orderNo',
  },
  {
    title: '用户昵称',
    dataIndex: 'userName',
  },
  {
    title: '设备Mac',
    dataIndex: 'mac',
  },
  {
    title: '装机金额',
    dataIndex: 'fee',
  },
  {
    title: '支付时间',
    dataIndex: 'payTime',
  },
  {
    title: '支付方式',
    dataIndex: 'payTypeDesc',
  },
  {
    title: '操作',
    dataIndex: 'opt',
    key: 'opt',
    render: (text, record) => <Link to={`/installOrder/${record.orderNo}`}>详情</Link>
  }
];

@connect(state => state)
export default class BasicTable extends Table {
  columns = columns
}

