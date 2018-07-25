/**
 * 分润规则基本信息
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button, Select, Card, DatePicker, message } from 'antd';
import { connect } from 'dva';
import moment from 'moment';
import { accept, allot, process, complete, close } from '../../../services/workOrder';
import { config } from '../../../configs';
import { isSuccess } from '../../../configs/error';
import HandleList from './handleTable';
import PlaceList from './placeTable';
import { BaseInfo } from './addInfo';
import ImageUpload from '../../../components/ImageUpload';
import axios from 'axios';

const FormItem = Form.Item;
const Option = Select.Option;
const { TextArea } = Input;

const workOrderType = [
  { value: '', name: '请选择工单类型' },
  { value: 1, name: '装机' },
  { value: 2, name: '维护' },
  // { value: 3, name: '拆换' },
];

const timeQuantum = [
  { value: '09:00-12:00' },
  { value: '12:00-15:00' },
  { value: '15:00-18:00' },
  { value: '18:00-21:00' },
];

const styles = {
  add: {
    marginLeft: '1em'
  },
  right: {
    display: 'flex',
    justifyContent: 'flex-end',
    paddingBottom: '20px'
  }
};


class DetailInfo extends BaseInfo {

  componentWillMount() {
    this.queryDetailData();
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.workOrder.detail !== this.props.workOrder.detail) {
      const detail = nextProps.workOrder.detail;
      const { userName, userMobile, type, userDescription, handlerName, launchAreaName, handlerId, launchAreaId, address, description, maintainerId, maintainerName, pictureUrl, mac, workDate, workEndTime, workStartTime } = detail;
      const { setFieldsValue } = this.props.form;

      let macList = [''];
      if (mac) {
        macList = mac.split(',');
      }

      let imgs = [];
      if (pictureUrl) {
        imgs = pictureUrl.split(';').filter(v => v).map(v => { return { src: v }; });
      }

      this.setState({
        imgs,
        macList,
        place: { name: launchAreaName, id: launchAreaId },
        handle: { name: handlerName, accountId: handlerId },
        maintainer: { id: maintainerId, name: maintainerName }
      }, () => {
        setFieldsValue({
          userName,
          userMobile,
          type,
          userDescription,
          address,
          description,
          maintainerId,
          workDate: workDate ? moment(workDate, 'YYYY-MM-DD') : undefined,
          workTime: workStartTime && workEndTime ? `${workStartTime}-${workEndTime}` : undefined
        });
      });
    }
  }
  queryDetailData = () => {
    const { dispatch, id } = this.props;
    dispatch({
      type: 'workOrder/wDetail',
      id
    });
  }
  onAccept = async () => {
    const { id } = this.props;
    const res = await accept(id);
    if (isSuccess(res)) {
      this.queryDetailData();
    }
  }
  onClose = async () => {
    const { id } = this.props;
    const res = await close(id);
    if (isSuccess(res)) {
      this.queryDetailData();
    }
  }
  onAllot = async () => {
    const { id, form: { getFieldValue } } = this.props;
    const { handle, place } = this.state;
    const maintainerId = getFieldValue('maintainerId');
    if (!maintainerId) {
      message.warning('请选择指派对象');
      return;
    }
    if (!handle.accountId || !place.id) {
      message.warning('处理人或者投放点不能为空');
      return;
    }
    const res = await allot({
      ids: [id],
      maintainerId,
      handlerId: handle.accountId,
      launchAreaId: place.id
    });
    if (isSuccess(res)) {
      this.queryDetailData();
    }
  }
  onProcess = async () => {
    const { id } = this.props;
    const res = await process(id);
    if (isSuccess(res)) {
      this.queryDetailData();
    }
  }
  onComplete = async () => {
    const { id } = this.props;
    const res = await complete(id);
    if (isSuccess(res)) {
      this.queryDetailData();
    }
  }
  save = () => {
    const { dispatch, form, id } = this.props;
    const { imgs, handle, macList, place, theSamePlace } = this.state;
    form.validateFields(async (err, values) => {
      if (err) return;
      const formData = new FormData();
      const { userName, userMobile, type, userDescription, description, address, maintainerId, workDate, workTime } = values;
      // 必填
      formData.append('userName', userName);
      formData.append('userMobile', userMobile);
      formData.append('type', type);

      const mac = macList.filter(v => v);
      if (type === 2 && !mac.length) {
        message.warning('请填写设备mac');
        return;
      }
      if (mac.length === 1 && !theSamePlace) {
        message.warning('不存在该设备');
        return;
      }
      if (mac.length > 1 && !theSamePlace) {
        message.warning('输入的设备不属于同一个投放点');
        return;
      }

      if (!workDate && workTime) {
        message.warning('请选择上门服务日期');
        return;
      }

      if (workDate && !workTime) {
        message.warning('请选择上门服务时间');
        return;
      }

      this.setState({ btnLoading: true });

      mac.length ? formData.append('mac', mac.join(',')) : '';
      userDescription ? formData.append('userDescription', userDescription) : '';
      description ? formData.append('description', description) : '';
      address ? formData.append('address', address) : '';
      maintainerId ? formData.append('maintainerId', maintainerId) : '';

      if (workDate) {
        const formatTime = moment(workDate).format('YYYY-MM-DD');
        formData.append('workDate', formatTime);
      }
      if (workTime) {
        const time = workTime.split('-');
        formData.append('workStartTime', time[0]);
        formData.append('workEndTime', time[1]);
      }

      if (imgs.length) {
        imgs.forEach(v => {
          if (v.blob) formData.append('files', v.blob, v.blob.name);
        });
      }
      if (JSON.stringify(handle) !== '{}' && handle.accountId) formData.append('handlerId', handle.accountId);
      if (JSON.stringify(place) !== '{}' && place.id) formData.append('launchAreaId', place.id);

      formData.append('id', id);

      const Authorization = localStorage.getItem('access_token');
      const res = await axios.post(config.api.workOrderEdit, formData, { headers: { Authorization } });
      this.setState({ btnLoading: false });
      if (isSuccess(res.data)) {
        window.history.back();
      }
    });
  }

  render() {
    const { form: { getFieldDecorator }, workOrder } = this.props;
    const { macList, btnLoading, imgs, handle, place, maintainer } = this.state;
    const { detail, maintainerList } = workOrder;
    if (maintainer && maintainer.id) maintainerList.push(maintainer);
    const { status } = detail;
    const disabledChange = status === 3 || status === 4 || status === 5 || status === 6;
    const allDisabledChange = status === 3 || status === 4;
    return (
      <div>
        <HandleList setHandle={(v) => this.setHandle(v)} />
        <PlaceList setPlace={(v) => this.setPlace(v)} ownerId={handle.accountId} />
        <h3 style={{ float: 'left' }}>工单详情</h3>
        <div style={styles.right}>
          {status === 1 ? <Button type="primary" style={{ marginRight: '15px' }} onClick={this.onAccept}>受理</Button> : null}
          {status === 1 ? <Button type="primary" style={{ marginRight: '15px' }} onClick={this.onClose}>关闭</Button> : null}
          {status === 2 ? <Button type="primary" style={{ marginRight: '15px' }} onClick={this.onAllot}>指派</Button> : null}
          {status === 5 ? <Button type="primary" style={{ marginRight: '15px' }} onClick={this.onProcess}>处理</Button> : null}
          {status === 6 ? <Button type="primary" style={{ marginRight: '15px' }} onClick={this.onComplete}>已完成</Button> : null}
          {allDisabledChange ? null : <Button type="primary" style={{ marginRight: '15px' }} onClick={this.save}>保存</Button>}
          <Button onClick={() => window.history.back()}>返回</Button>
        </div>
        <Form>
          <Card style={{ padding: '0 20px' }} noHovering title="客户信息">
            <Row gutter={24}>
              <Col span={8}>
                <FormItem label="用户姓名" hasFeedback >
                  {getFieldDecorator('userName', {
                    rules: [
                      {
                        required: true,
                        message: '请输入用户姓名',
                      },
                      {
                        pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{0,}$/,
                        message: '只能包含中文，英文字母、数字'
                      },
                    ],
                  })(<Input placeholder="请输入用户姓名" disabled={allDisabledChange} />)}
                </FormItem>
              </Col>
              <Col span={8}>
                <FormItem label="用户手机号" hasFeedback >
                  {getFieldDecorator('userMobile', {
                    rules: [
                      {
                        required: true,
                        message: '请输入用户手机号',
                      },
                      {
                        pattern: /^1[3|4|5|7|8]\d{9}$/,
                        message: '请输入正确的手机号码'
                      },
                    ],
                  })(<Input placeholder="请输入用户手机号" disabled={allDisabledChange} />)}
                </FormItem>
              </Col>
              <Col span={8}>
                <FormItem label="渠道来源" >
                  <div>{detail.sourceStr}</div>
                </FormItem>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={8}>
                <FormItem label="上门服务日期" hasFeedback>
                  {getFieldDecorator('workDate', {
                    rules: [
                      {
                        validator: this.checkWorkDate,
                      }
                    ]
                  })(<DatePicker disabledDate={this.disabledDate} disabled={allDisabledChange} format="YYYY-MM-DD" />)}
                </FormItem>
              </Col>
              <Col span={8}>
                <FormItem label="上门服务时间" hasFeedback>
                  {getFieldDecorator('workTime', {
                    rules: [
                      {
                        validator: this.checkWorkTime
                      }
                    ]
                  })(
                    <Select allowClear placeholder="请选择上门服务时间" disabled={allDisabledChange}>
                      {timeQuantum.map((i, index) => (
                        <Option
                          value={i.value}
                          key={index}
                          disabled={this.canSelectTime(i)}
                        >{i.value}</Option>)
                      )}
                    </Select>
                  )}
                </FormItem>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={20}>
                <FormItem label="问题描述" >
                  {getFieldDecorator('userDescription', {
                  })(
                    <TextArea style={{ borderRadius: '4px' }} disabled={allDisabledChange} placeholder="例子说明：如王三家里需要一台设备" autosize={{ minRows: 4, maxRows: 8 }} />
                  )}
                </FormItem>
              </Col>
            </Row>
            <Row gutter={24}>
              <FormItem label="图片上传" >
                <ImageUpload imgs={imgs} setFile={(imgs) => { this.setState({ imgs }); }} disabled={allDisabledChange} />
              </FormItem>
            </Row>
          </Card>
          <Card noHovering style={{ padding: '0 20px' }} title="工单信息">
            <Row gutter={24}>
              <Col span={7}>
                <FormItem label="工单号" >
                  <div>{detail.id}</div>
                </FormItem>
              </Col>
              <Col span={7}>
                <FormItem label="工单类型" hasFeedback >
                  {getFieldDecorator('type', {
                    rules: [
                      {
                        required: true,
                        message: '请选择工单类型!',
                      }
                    ]
                  })(
                    <Select placeholder="请选择工单类型" disabled={allDisabledChange}>
                      {workOrderType.map((i, index) => (<Option value={i.value} key={index}>{i.name}</Option>))}
                    </Select>
                  )}
                </FormItem>
              </Col>
              <Col span={10}>
                <FormItem label="设备MAC" >
                  <div>
                    {
                      macList.map((v, i) => {
                        return <Input style={{ width: '120px' }} value={v} disabled={disabledChange} onChange={(e) => { this.macChange(e, i); }} placeholder="请输入设备Mac" />;
                      })
                    }
                    <Button onClick={this.delMac} disabled={disabledChange}>删除</Button>
                    <Button onClick={this.addMac} disabled={disabledChange}>添加</Button>
                  </div>
                </FormItem>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={7}>
                <FormItem label="处理人" >
                  <Input onClick={this.getHandleMan} disabled={disabledChange} value={this.state.handle.name} placeholder="请选择处理人员" />
                </FormItem>
              </Col>
              <Col span={7}>
                <FormItem label="所在投放点" >
                  <Input onClick={this.getPlace} disabled={disabledChange} value={this.state.place.name} placeholder="请选择投放点" />
                </FormItem>
              </Col>
              {JSON.stringify(place) === '{}' || !place.name ? (
                <Col span={8}>
                  <FormItem label="委派对象" >
                    <Input placeholder="请选择维护人员" onClick={this.getMaintainer} />
                  </FormItem>
                </Col>
              ) : (
                  <Col span={8}>
                    <FormItem label="委派对象" >
                      {getFieldDecorator('maintainerId', {
                      })(
                        <Select placeholder="请选择维护人员" disabled={disabledChange}>
                          {maintainerList.map((i, index) => (<Option value={i.id} key={index}>{i.name}</Option>))}
                        </Select>
                      )}
                    </FormItem>
                  </Col>
                )}
            </Row>
            <Row gutter={24}>
              <Col span={20}>
                <FormItem label="设备具体地址" >
                  {getFieldDecorator('address', {
                  })(
                    <Input placeholder="请输入设备具体地址" disabled={allDisabledChange} />
                  )}
                </FormItem>
              </Col>
              <Col span={20}>
                <FormItem label="任务描述" >
                  {getFieldDecorator('description', {
                  })(<TextArea style={{ borderRadius: '4px' }} disabled={allDisabledChange} placeholder="例子说明：请急速前往”XXXX地点“，安装”X台空气净化器" autosize={{ minRows: 4, maxRows: 8 }} />)}
                </FormItem>
              </Col>
            </Row>
          </Card>
        </Form >
      </div>
    );
  }
}

const BaseForm = Form.create()(DetailInfo);

export default connect(({ workOrder }) => ({ workOrder }))(BaseForm);

// 待受理 1 受理中 6
