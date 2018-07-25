import React, { Component } from 'react';
import { Button, Radio, message } from 'antd';
import { connect } from 'dva';
import { browserHistory } from 'dva/router';
import Export from '../../../components/export';
import DateRange, { dayToMoment } from '../../../components/dateRange';
import { columns, pass, refunded, reject, unAudit } from './table';

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;

const sty = {
  container: {
    display: 'flex',
    padding: 10,
    // paddingTop: 0,
  },
  groupBtn: {
    width: 80,
  }
};

const statusFlag = [
  {
    label: '待审核',
    value: 1,
  },
  {
    label: '已通过',
    value: 2,
  },
  {
    label: '已退款',
    value: 4,
  },
  {
    label: '不通过',
    value: 3,
  },
];

@connect(({ refund }) => ({ refund }))
export default class Operation extends Component {

  state = {
    key: 'orderNo',
    keyWord: '',
    status: '',
    dateRange: dayToMoment(1),
  }

  changeStatus = (e) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        refundStatus: e.target.value,
      }
    });
    dispatch({
      type: 'refund/query',
      payload: {
        query: {
          status: e.target.value,
        }
      }
    });
  }

  getQueryData() {
    // const { keyWord, key, dateRange } = this.state;
    const { refund: { refundStatus, flag, keyword, dateRange } } = this.props;
    return {
      [flag]: keyword,
      status: refundStatus,
      beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
      endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
    };
  }

  batchAudit = () => {
    const { refund: { selectedRowKeys, refundStatus } } = this.props;
    if (!selectedRowKeys.length) {
      message.warn('请先选择要审核的订单!');
      return;
    }
    browserHistory.push(`/refund/batch/${refundStatus}`);
  }

  checkStatusDesc = status => {
    let desc = '';
    switch (Number(status)) {
      case 1: desc = '批量审核'; break;
      case 2: desc = '批量退款'; break;
      default: desc = ''; break;
    }
    return desc;
  }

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

  render() {
    const { refund: { refundStatus, selectedRowKeys } } = this.props;
    const statusDesc = this.checkStatusDesc(refundStatus);
    return (
      <div style={sty.container}>
        <RadioGroup
          onChange={this.changeStatus}
          value={refundStatus}
          size="middle"
        >
          {statusFlag.map(s => (<RadioButton value={s.value}>{s.label}</RadioButton>))}
        </RadioGroup>
        <div style={{ flex: 1 }} />
        {(refundStatus === 1 || refundStatus === 2) && < Button
          icon="bars"
          className="opt-but"
          onClick={this.batchAudit}
        >{statusDesc}</Button>}
        <Export
          columns={this.getColumns(columns.filter(c => c.dataIndex !== 'opt'))}
          title="refundExport"
          custom={false}
          ids={selectedRowKeys}
          status={refundStatus}
          queryData={this.getQueryData()}
        />
      </div >
    );
  }
}
