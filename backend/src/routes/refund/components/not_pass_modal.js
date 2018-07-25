import React, { Component } from 'react';
import { Modal, Radio, message } from 'antd';
import { connect } from 'dva';

const RadioGroup = Radio.Group;

@connect(
  ({ refund }) => ({ refund })
)
export default class NotPassModal extends Component {

  change = e => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        rejectReason: e.target.value,
      }
    });
  }

  cancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'refund/updateState',
      payload: {
        notPassVisible: false,
        rejectReason: '',
      }
    });
  }

  ok = () => {
    const { dispatch, refund: { rejectReason } } = this.props;
    if (!rejectReason) {
      message.warn('请先选择不通过的原因!');
      return;
    }
    dispatch({
      type: 'refund/reject',
      payload: {}
    });
  }

  render() {
    const { refund: { notPassVisible, rejectReason } } = this.props;
    return (
      <Modal
        title="请选择不通过的原因"
        visible={notPassVisible}
        onCancel={this.cancel}
        onOk={this.ok}
      >
        <RadioGroup
          value={rejectReason}
          onChange={this.change}
        >
          <Radio value="设备损坏">设备损坏</Radio>
          <Radio value="其他">其他</Radio>
        </RadioGroup>
      </Modal>
    );
  }
}
