import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import getPagination from '../../../components/pagination';

const columns = [
  {
    title: '订单号',
    dataIndex: 'orderNo',
  },
  {
    title: '用户手机号',
    dataIndex: 'userMobile',
  },
  {
    title: '退款金额',
    dataIndex: 'amount',
  },
  {
    title: '申请时间',
    dataIndex: 'ctime',
  }
];

@connect(({ refund }) => ({ refund }))
export default class AuditTable extends Component {

  state = {
    dataSource: [],
    selectedKeys: [],
  }

  componentDidMount() {
    this.setTable();
  }

  setTable = () => {
    const { refund: { list, selectedRowKeys }, id, dispatch } = this.props;
    if (id === 'batch') {
      const dataSource = list.filter(l => selectedRowKeys.includes(l.refundNo));
      this.setState({
        dataSource,
        // selectedKeys: selectedRowKeys,
      });
      dispatch({
        type: 'refund/updateState',
        payload: {
          selectedKeys: selectedRowKeys,
        }
      });
    } else {
      const dataSource = list.filter(l => id == l.refundNo);
      this.setState({
        dataSource,
        // selectedKeys: [id],
      });
      dispatch({
        type: 'refund/updateState',
        payload: {
          selectedKeys: [id],
        }
      });
    }
  }

  selectedKeysChange = (selectedRowKeys, row) => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        selectedKeys: selectedRowKeys,
      }
    });
    dispatch({
      type: 'refund/selOrders',
      payload: {
        selectedRow: row,
      }
    });
  }


  render() {
    const { refund: { selectedKeys, selectedRow } } = this.props;
    // const { dataSource, } = this.state;
    return (
      <Table
        columns={columns}
        dataSource={selectedRow}
        pagination={getPagination()}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: this.selectedKeysChange
        }}
        rowKey="refundNo"
      />
    );
  }
}
