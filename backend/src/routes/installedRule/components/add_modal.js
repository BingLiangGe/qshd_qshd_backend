import React, { Component } from 'react';
import { Modal, Form, Select, InputNumber } from 'antd';
import { connect } from 'dva';
import { FormItem } from '@c/filters';
import { pull } from '@s/product';
import { isSuccess } from '@/configs/error';

const Option = Select.Option;

@connect(({ installedRule }) => ({ installedRule }))
@Form.create()
export default class AddModal extends Component {


  state = {
    productList: [],
  }

  componentWillMount() {
    this.queryProductList();
  }

  componentWillReceiveProps(nextProps) {
    if (!nextProps.installedRule.addVisible && this.props.installedRule.addVisible) {
      this.props.form.resetFields();
    }
  }

  queryProductList = async () => {
    const res = await pull();
    if (isSuccess(res)) {
      this.setState({
        productList: res.data,
      });
    }
  }

  add = () => {
    const { form: { validateFields }, dispatch } = this.props;
    validateFields((err, values) => {
      if (err) { return; }
      dispatch({
        type: 'installedRule/addNew',
        payload: { ...values }
      });
    });
  }

  cancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'installedRule/set',
      addVisible: false,
    });
  }

  render() {
    const { form: { getFieldDecorator }, installedRule: { addVisible } } = this.props;
    const { productList } = this.state;
    return (
      <Modal
        title="添加规则"
        visible={addVisible}
        onOk={this.add}
        onCancel={this.cancel}
      >
        <Form>
          <FormItem
            getFieldDecorator={getFieldDecorator}
            label="规则名称"
            id="name"
            required={false}
            rules={[{ required: true, message: '请输入规则名称' }]}
          />
          <FormItem
            getFieldDecorator={getFieldDecorator}
            label="适用产品"
            id="productId"
            rules={[{ required: true, message: '请选择适用产品' }]}
          >
            <Select>
              {productList.map(p => <Option value={p.id}>{p.name}</Option>)}
            </Select>
          </FormItem>
          <FormItem
            getFieldDecorator={getFieldDecorator}
            label="装机金额"
            id="fee"
            required={false}
            rules={[{ required: true, message: '请输入装机金额' }]}
          >
            <InputNumber style={{ width: '100%' }} min={0} />
          </FormItem>
        </Form>
      </Modal>
    );
  }
}
