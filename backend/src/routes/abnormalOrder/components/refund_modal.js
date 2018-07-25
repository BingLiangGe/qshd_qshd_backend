import React, { Component } from 'react';
import { Modal, Input, Form } from 'antd';
import { connect } from 'dva';
import { columns } from './table';

const TextArea = Input.TextArea;
const FormItem = Form.Item;

const recolumns = [
  {
    title: '订单号',
    dataIndex: 'orderNo',
    detailIndex: 'orderNo',
  },
  {
    title: '用户昵称',
    dataIndex: 'userName',
    detailIndex: 'userName',
  },
  {
    title: '支付时间',
    dataIndex: 'payTime',
    detailIndex: 'payTime',
  },
  {
    title: '用户手机',
    dataIndex: 'mobile',
  },
  {
    title: '退款金额',
    dataIndex: 'pay',
  }
];

const sty = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    padding: 20,
  },
  col: {
    flex: '0 0 33%',
    height: 60,
  },
  title: {
    color: '#108ee9',
  },
  text: {
    marginTop: 5,
  },
  textArea: {
    resize: 'none',
  }
};

@connect(({ abnormalOrder }) => ({ abnormalOrder }))
@Form.create()
export default class RefundModal extends Component {


  componentWillReceiveProps(nextProps) {
    if (!nextProps.abnormalOrder.refundVisible && this.props.abnormalOrder.refundVisible) {
      this.props.form.resetFields();
    }
  }

  cancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'abnormalOrder/updateState',
      payload: {
        refundVisible: false,
      }
    });
  }

  ok = () => {
    const { dispatch, form: { validateFieldsAndScroll } } = this.props;
    validateFieldsAndScroll((err, values) => {
      if (err) {
        return;
      }
      dispatch({
        type: 'abnormalOrder/apply',
        payload: values,
      });
    });
  }

  render() {
    const { abnormalOrder: { refundVisible, refundItem }, form: { getFieldDecorator } } = this.props;
    const newItem = { ...refundItem, ...refundItem.orderBaseListDto };
    return (
      <Modal
        title="发起退款"
        visible={refundVisible}
        onCancel={this.cancel}
        onOk={this.ok}
      >
        <div style={sty.wrapper}>
          {recolumns
            .map(c => (
              <div style={sty.col}>
                <p style={sty.title}>{c.title}:</p>
                <p style={sty.text}>{newItem[c.dataIndex]}</p>
              </div>
            ))}
          <Form style={{ flex: '0 0 100%' }}>
            <FormItem label="退款原因">
              {getFieldDecorator('refundReason', {
                rules: [
                  { required: true, message: '请输入退款原因' },
                  { max: 20, message: '最多只能输入200字' },
                ]
              })(
                <TextArea
                  style={sty.textArea}
                  rows={4}
                  max={5}
                />
              )}
            </FormItem>
          </Form>
        </div>
      </Modal>
    );
  }
}
