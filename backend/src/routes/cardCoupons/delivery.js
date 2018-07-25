/**
 *
 */
import React, { Component } from 'react';
import { Button, Modal } from 'antd';
import { connect } from 'dva';
import DeliveryForm from './deliveryForm';


class Delivery extends Component {

  // 隐藏modal
  onCancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'cardCoupons/querySuccess',
      payload: {
        cancel: Math.random()
      }
    });
  }

  submit = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'cardCoupons/querySuccess',
      payload: {
        submit: Math.random()
      }
    });
  }

  render() {
    const { cardCoupons: { modalVisible }, undispatchCardList } = this.props;
    return (
      <Modal
        visible={modalVisible}
        onCancel={this.onCancel}
        onOk={this.submit}
        title="新增投放"
        width={700}
        footer={[
          <Button key="back" onClick={this.onCancel}>取消</Button>,
          <Button key="submit" type="primary" onClick={this.submit}>投放</Button>,
        ]}
      ><DeliveryForm undispatchCardList={undispatchCardList} /></Modal>
    );
  }
}

export default connect(({ cardCoupons }) => ({ cardCoupons }))(Delivery);
