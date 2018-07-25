import React, { Component } from 'react';
import { Card, Button, message } from 'antd';
import { connect } from 'dva';
import { browserHistory } from 'dva/router';
import { NotPassModal, AuditTable } from './components';
import { audit, perform } from '../../services/refund';
import { isSuccess } from '../../configs/error';
import showSecondBread from '../../components/decorator/showSecondBread';

const sty = {
  msgWrapper: {
    display: 'flex',
    padding: 10,
  },
  msgCol: {
    flex: '0 0 30%',
  },
  title: {
    padding: 10,
  },
  tips: {
    fontWeight: 700,
    fontSize: 14,
    marginBottom: 5,
  },
  redPoint: {
    color: 'red',
  },
};


@connect(({ refund }) => ({ refund }))
@showSecondBread('审核详情')
export default class Audit extends Component {

  componentDidMount() {
    this.queryList();
  }

  queryList = () => {
    const { dispatch, refund: { selectedRowKeys, list }, params: { id } } = this.props;
    dispatch({
      type: 'refund/statisticalData',
      payload: !!selectedRowKeys.length ? selectedRowKeys : [id],
    });
  }

  goBack = () => {
    browserHistory.goBack();
  }

  openNotPassModal = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        notPassVisible: true,
      }
    });
  }

  /**
   * @param status: 1审核 2退款
   */
  pass = async () => {
    const { refund: { selectedKeys }, params: { status }, dispatch } = this.props;
    if (!selectedKeys.length) {
      message.warn(`请先选择要${status == 1 ? '通过' : '退款'}的订单!`);
      return;
    }
    let res = '';
    if (status == 1) {
      res = await audit({
        refundNos: selectedKeys,
        audit: true,
      });
    } else {
      res = await perform(selectedKeys);
    }
    if (isSuccess(res)) {
      message.success('操作成功!');
      dispatch({
        type: 'refund/updateState',
        payload: {
          selectedRowKeys: [],
        }
      });
      browserHistory.goBack();
    }
  }

  render() {
    const { refund, params: { id, status } } = this.props;
    const { statisticalData: { count = 0, amount = 0 }, } = refund;
    const extra = (
      <div>
        <Button
          type="primary"
          onClick={this.pass}
          style={{ marginRight: 15 }}
        >{status == 1 ? '通过' : '退款'}</Button>
        {status == 1 && <Button
          style={{ marginRight: 15 }}
          onClick={this.openNotPassModal}
        >不通过</Button>}
        <Button
          onClick={this.goBack}
        >返回</Button>
      </div>
    );
    return (
      <div className="content-inner">
        <Card
          noHovering
          title={status == 1 ? '审核申请' : '订单退款'}
          extra={extra}
        >
          <div style={sty.msgWrapper}>
            <div style={sty.msgCol}>
              <p>已选订单数</p>
              <p>{count}</p>
            </div>
            <div style={sty.msgCol}>
              <p>总退款金额</p>
              <p>&yen;{amount}</p>
            </div>
          </div>
          <h3 style={sty.title}>退款订单列表</h3>
          <AuditTable
            id={id}
          />
          <p style={sty.tips}>温馨提示:</p>
          <p><font style={sty.redPoint}>*</font>若退款申请-审核通过后，可操作“退款”，将款项退回用户</p>
        </Card>
        <NotPassModal />
      </div>
    );
  }
}

