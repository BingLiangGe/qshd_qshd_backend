import React, { Component } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import { connect } from 'dva';
import { query } from '../../../services/sysUser';
import { isSuccess } from '../../../configs';

const FromItem = Form.Item;
const Option = Select.Option;

const itemCol = {
  labelCol: {
    span: 5,
  },
  wrapperCol: {
    span: 17,
  }
};

@connect(
  ({ maintainerList }) => ({ maintainerList })
)
@Form.create()
export default class AddModal extends Component {

  state = {
    ownerList: [],
  }

  componentDidMount() {
    this.queryOwner();
  }

  queryOwner = async () => {
    const res = await query({});
    if (isSuccess(res)) {
      const list = res.data.records;
      this.setState({
        ownerList: list,
      });
    }
  }

  cancel = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'maintainerList/updateState',
      payload: {
        addVisible: false,
      }
    });
  }

  submit = () => {
    const { form: { validateFieldsAndScroll }, dispatch } = this.props;
    validateFieldsAndScroll((err, values) => {
      if (err) {
        return;
      }
      dispatch({
        type: 'maintainerList/add',
        payload: values,
      });
    });
  }

  render() {
    const { form: { getFieldDecorator }, maintainerList: { addVisible } } = this.props;
    const { ownerList } = this.state;
    return (
      <Modal
        title="添加维护人员"
        visible={addVisible}
        onCancel={this.cancel}
        onOk={this.submit}
        width={400}
      >
        <Form>
          <FromItem label="姓名" {...itemCol}>
            {getFieldDecorator('nickname', {
              rules: [
                {
                  required: true,
                  message: '请输入姓名号',
                }
              ]
            })(<Input />)}
          </FromItem>
          <FromItem label="手机号" {...itemCol}>
            {getFieldDecorator('mobile', {
              rules: [
                {
                  required: true,
                  message: '请输入手机号',
                }
              ]
            })(<Input />)}
          </FromItem>
          <FromItem label="当前所属" {...itemCol}>
            {getFieldDecorator('ownerId', {
              rules: [
                {
                  required: true,
                  message: '请选择当前所属',
                }
              ]
            })(
              <Select>
                {ownerList.map(o => (<Option value={o.id}>{o.nickName}</Option>))}
              </Select>
              )}
          </FromItem>
        </Form>
      </Modal>
    );
  }
}
