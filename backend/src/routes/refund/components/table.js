import React, { Component } from 'react';
import { Link, browserHistory } from 'dva/router';
import { Table } from 'antd';
import { connect } from 'dva';
import _ from 'lodash';
import getPagination from '../../../components/pagination';
import { onSetItemDecorator } from '../../../components/export';


export const columns = [
  {
    title: '订单号',
    dataIndex: 'orderNo',
    key: 'orderNo',
    sort: 1,
  },
  {
    title: '用户手机',
    dataIndex: 'userMobile',
    key: 'userMobile',
    sort: 3,
  },
  {
    title: '退款金额',
    dataIndex: 'amount',
    key: 'amount',
    render: text => (<span>&yen;{text}</span>),
    sort: 4,
  },
  {
    title: '申请时间',
    dataIndex: 'ctime',
    key: 'ctime',
    sort: 6,
  },
  {
    title: '审核人',
    dataIndex: 'auditor',
    key: 'auditor',
    sort: 10,
  },
  {
    title: '通过时间',
    dataIndex: 'auditTime',
    key: 'auditTime1'
  },
  {
    title: '审核时间',
    dataIndex: 'auditTime',
    key: 'auditTime2',
    sort: 9,
  },
  {
    title: '退款时间',
    dataIndex: 'refundTime',
    key: 'refundTime',
    sort: 11,
  },
  {
    title: '退款人',
    dataIndex: 'refunder',
    key: 'refunder',
    sort: 12
  },
  {
    title: '退款状态',
    dataIndex: 'statusStr',
    key: 'statusStr',
    sort: 7,
  },
  {
    title: '操作',
    dataIndex: 'opt',
    key: 'opt',
    render: (text, record) => (<Link to={`refund/${record.refundNo}`}>详情</Link>)
  }
];

export const pass = ['refunder', 'payTime', 'refundTime', 'auditTime2']; // 2 已通过
export const refunded = ['auditor', 'ctime', 'auditTime2'];  // 4 已退款
export const reject = ['refundTime', 'refunder', 'payTime', 'ctime', 'auditTime1']; // 3 不通过
export const unAudit = ['auditor', 'payTime', 'refundTime', 'auditTime', 'refunder', 'auditTime1', 'auditTime2']; // 1 待审核

@connect(({ refund }) => ({ refund }))
@onSetItemDecorator
export default class BaseTable extends Component {

  componentDidMount() {
    this.query();
  }

  query = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/query',
      payload: {}
    });
  }

  onPageChange = (current, size) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/query',
      payload: {
        current,
      }
    });
  }

  onSizeChange = (current, size) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/query',
      payload: {
        size,
      }
    });
  }

  renderOpt = (text, record) => {
    const { refund: { refundStatus } } = this.props;
    return (
      <div>
        {refundStatus != 4
          && refundStatus != 3
          && <a style={{ marginRight: 10 }} onClick={() => this.toAudit(record)}>{refundStatus == 1 ? '审核' : '退款'}</a>
        }
        <Link to={`refund/${record.refundNo}`}>详情</Link>
      </div>
    );
  }

  toAudit = (record) => {
    const { dispatch, refund: { refundStatus } } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        selectedRowKeys: [record.refundNo],
        selectedRow: [record],
      }
    });
    browserHistory.push(`/refund/${record.refundNo}/${refundStatus}`);
  }

  rowChange = (selectedRowKeys, selectedRow) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        selectedRowKeys,
        selectedRow,
      }
    });
  }

  // 获取不同状态下的表头
  getColumns = (column) => {
    const { refund: { refundStatus } } = this.props;
    let newColums = columns;
    // null全部 1待审核，2审核通过，3审核不通过，4已退款
    switch (parseInt(refundStatus)) {
      // case null: newColums = column.filter(c => !unAudit.includes(c.dataIndex)); break;
      case 1: newColums = column.filter(c => !unAudit.includes(c.key)); break;
      case 2: newColums = column.filter(c => !pass.includes(c.key)); break;
      case 3: newColums = column.filter(c => !reject.includes(c.key)); break;
      case 4: newColums = column.filter(c => !refunded.includes(c.key)); break;
      default: break;
    }
    return newColums;
  }

  columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

  render() {
    const { refund } = this.props;
    const { queryParams, selectedRowKeys, list } = refund;
    const { current, size, total } = queryParams;
    return (
      <Table
        columns={this.getColumns(this.columns)}
        dataSource={list}
        rowKey="refundNo"
        rowSelection={{
          onChange: this.rowChange,
          selectedRowKeys,
        }}
        pagination={getPagination({
          current, size, total,
          onChange: this.onPageChange,
          onShowSizeChange: this.onSizeChange,
        })}
      />
    );
  }
}

