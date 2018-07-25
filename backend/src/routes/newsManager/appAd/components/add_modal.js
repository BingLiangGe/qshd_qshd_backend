import React, { Component } from 'react';
import { Form, Input, Modal, Upload, Button, InputNumber } from 'antd';
import { connect } from 'dva';

const FormItem = Form.Item;

@connect(
  ({ appAd }) => ({ appAd })
)
@Form.create()
export default class AddModal extends Component {

  state = {
    file: '',
  }

  componentWillReceiveProps(nextProps) {
    if (!nextProps.appAd.addVisible && this.props.appAd.addVisible) {
      this.props.form.resetFields();
      this.setState({
        file: '',
      });
      this.upload.setState({
        fileList: [],
      });
    }
  }

  onCancel = () => {
    this.props.dispatch({
      type: 'appAd/set',
      addVisible: false,
    });
  }

  onOk = () => {
    const { dispatch, form: { validateFieldsAndScroll } } = this.props;
    validateFieldsAndScroll((err, values) => {
      if (err) {
        return;
      }
      dispatch({
        type: 'appAd/create',
        payload: values,
      });
    });
  }

  // 选择文件
  selApk = ({ onSuccess }) => {
    onSuccess();
  }

  fileChange = async ({ file, fileList }) => {
    file.status = 'done';
    await this.setState({
      file: fileList.length ? file : '',
    });
    await this.props.form.setFieldsValue({
      file: fileList.length ? file.originFileObj : '',
    });
  }

  render() {
    const { form: { getFieldDecorator }, appAd } = this.props;
    const FormItemCol = {
      labelCol: {
        span: 6,
      },
      wrapperCol: {
        span: 15,
      }
    };
    return (
      <Modal
        title="添加广告图片"
        visible={appAd.addVisible}
        onOk={this.onOk}
        onCancel={this.onCancel}
      >
        <Form>
          <FormItem label="广告名称" {...FormItemCol}>
            {getFieldDecorator('name', {
              rules: [
                {
                  required: true,
                  message: '请输入广告名称',
                }
              ]
            })(<Input />)}
          </FormItem>
          <FormItem label="展示时间（秒）" {...FormItemCol}>
            {getFieldDecorator('showTime', {
              rules: [
                {
                  required: true,
                  message: '请输入展示时间',
                }
              ]
            })(<InputNumber style={{ width: '100%' }} min={1} />)}
          </FormItem>
          <FormItem label="展示顺序" {...FormItemCol}>
            {getFieldDecorator('sort', {
              rules: [
                {
                  required: true,
                  message: '请输入展示顺序',
                }
              ]
            })(<InputNumber style={{ width: '100%' }} min={1} />)}
          </FormItem>
          <FormItem label="广告链接" {...FormItemCol}>
            {getFieldDecorator('url', {
              rules: [
                {
                  required: true,
                  message: '请输入广告链接',
                },
                {
                  type: 'url',
                  message: '请输入正确的链接',
                }
              ]
            })(<Input />)}
          </FormItem>
          <FormItem label="广告图片" {...FormItemCol}>
            {getFieldDecorator('file', {
              rules: [
                {
                  required: true,
                  message: '请选择APP安装包',
                }
              ]
            })(
              <Upload
                ref={node => this.upload = node}
                listType="picture"
                customRequest={this.selApk}
                onChange={this.fileChange}
              >
                {!this.state.file && <Button icon="upload">选择文件</Button>}
              </Upload>
            )}
          </FormItem>
        </Form>
      </Modal >
    );
  }
}
