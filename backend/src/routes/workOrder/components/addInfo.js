/**
 * 工单基本信息
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button, DatePicker, Select, Modal, Card, message } from 'antd';
import { connect } from 'dva';
import moment from 'moment';
import { defaultData, api as apiPaths, getMaintainerList, getMacInfo } from '../../../services/workOrder';
import { config } from '../../../configs';
import { isSuccess } from '../../../configs/error';
import HandleList from './handleTable';
import PlaceList from './placeTable';
import ImageUpload from '../../../components/ImageUpload';
import axios from 'axios';
import { isReleaseVersion } from '../../../components/permissionControl';

const FormItem = Form.Item;
const Option = Select.Option;
const { TextArea } = Input;

const workOrderType = [
  { value: '', name: '请选择工单类型' },
  { value: 1, name: '装机' },
  { value: 2, name: '维护' },
];

const timeQuantum = [
  { value: '09:00-12:00' },
  { value: '12:00-15:00' },
  { value: '15:00-18:00' },
  { value: '18:00-21:00' },
];

export class BaseInfo extends Component {
  state = {
    place: {},
    handle: {},
    imgs: [],
    macList: [''],
    isRelease: false,
    theSamePlace: true
  }

  componentWillMount() {
    const { user: { permissions } } = this.props;
    const is = isReleaseVersion(permissions, apiPaths.query);
    this.setState({ isRelease: !!is });
  }

  componentWillReceiveProps(nextProps, prevState) {
    if (!nextProps.workOrder.modalVisible && this.props.workOrder.modalVisible) {
      this.props.form.resetFields();
      this.setState({
        imgs: [],
        handle: {},
        place: {},
      });
    }
    // if (prevState.place !== this.state.place && this.state.place.id) {
    //   const { dispatch } = this.props;
    //   dispatch({
    //     type: 'workOrder/getMaintainerList',
    //     payload: {launchAreaId: this.state.place.id}
    //   });
    // }
  }

  // 隐藏modal
  onCancel = () => {
    const { dispatch, form: { setFieldsValue } } = this.props;
    const { userName, userMobile, type, userDescription, description, address, maintainerId } = {};

    // 恢复默认值
    this.setState({
      place: {}, handle: {}, imgs: [], macList: [''], theSamePlace: true
    }, () => {
      setFieldsValue({
        userName, userMobile, type, userDescription, description, address, maintainerId
      });
    });

    dispatch({
      type: 'workOrder/hideModal',
    });
  }

  setHandle = (v) => {
    const { setFieldsValue } = this.props.form;
    setFieldsValue({ maintainerId: '' });
    this.setState({ handle: v, place: {} });
    // 获取处理人下的维护人员
    if (!v.accountId) return;
    this.queryMaintainer({ handlerId: v.accountId });
  }
  setPlace = async (v) => {
    const { setFieldsValue } = this.props.form;
    this.setState({ place: v });
    // 获取投放点下的维护人员
    if (!v.id) return;
    const res = await getMaintainerList({ launchAreaId: v.id });
    if (isSuccess(res)) {
      const mls = res.data;
      setFieldsValue({ maintainerId: mls && mls.length !== 0 && mls[0] && mls[0].id }); // 设置默认值
    }
  }
  getHandleMan = () => {
    const { dispatch } = this.props;
    dispatch({
      type: 'workOrder/showHandleModal',
    });
  }
  getPlace = () => {
    const { dispatch } = this.props;
    const { handle } = this.state;
    if (JSON.stringify(handle) === '{}' || !handle.name) {
      message.warning('请先选择处理人');
      return;
    }
    dispatch({
      type: 'workOrder/showPlaceModal',
    });
  }
  getMaintainerWarning = () => {
    const { isRelease } = this.state;
    const { place } = this.state;
    if ((JSON.stringify(place) === '{}' || !place.name) && isRelease) {
      message.warning('请先选择投放点');
      return;
    }
  }
  queryMaintainer = (payload, onSuccess) => {
    const { dispatch } = this.props;
    dispatch({ type: 'workOrder/getMaintainerList', payload, onSuccess });
  }

  addMac = () => {
    const { macList } = this.state;
    if (macList.some(v => !v)) {
      message.warning('前一个mac不能为空');
      return;
    }
    macList.push('');
    this.setState({ macList });
  }
  delMac = () => {
    const { macList } = this.state;
    if (macList.length === 1) return;
    macList.pop();
    this.checkMac(macList);
  }
  macChange = (e, i) => {
    const { macList } = this.state;
    macList[i] = e.target.value;
    this.checkMac(macList);
  }
  checkMac = async (macList) => {
    const res = await getMacInfo(macList.join(','));
    let data = {};
    if (res.code === '200') data = res.data;
    const { handlerId = '', handlerName = '', launchAreaId = '', launchAreaName = '', maintainerId = '' } = data;
    const { setFieldsValue } = this.props.form;
    this.setState({
      macList,
      theSamePlace: res.data,
      handle: { name: handlerName, accountId: handlerId },
      place: { name: launchAreaName, id: launchAreaId }
    }, () => setFieldsValue({ maintainerId }));
  }

  // 提交表单
  submit = () => {
    const { dispatch, form, location: { query } } = this.props;
    const { imgs, handle, macList, place, theSamePlace } = this.state;
    form.validateFields(async (err, values) => {
      if (err) return;
      const formData = new FormData();
      // console.log('values', moment(values.time).format('YYYY-MM-DD HH:mm'));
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

      if (mac.length) {
        mac.forEach(v => formData.append('mac', v));
      }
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
          formData.append('files', v.blob, v.blob.name);
        });
      }
      if (JSON.stringify(handle) !== '{}') formData.append('handlerId', handle.accountId);
      if (JSON.stringify(place) !== '{}') formData.append('launchAreaId', place.id);
      const Authorization = localStorage.getItem('access_token');
      const res = await axios.post(config.api.workOrderManualAdd, formData, { headers: { Authorization } });
      this.setState({ btnLoading: false });
      if (isSuccess(res.data)) {
        this.onCancel();
        !query.status ? query.status = 1 : '';
        const { current, size } = query;
        const data = { current, size };
        delete query.current;
        delete query.size;
        data.query = query;
        dispatch({
          type: 'workOrder/query',
          payload: {
            ...defaultData.query,
            ...data
          }
        });
      }
    });
  }

  disabledDate = (current) => {
    return current && current < moment().subtract(1, 'days').endOf('day') || current > moment().add(6, 'days').endOf('day');
  }

  canSelectTime = (i) => {
    const workDate = this.props.form.getFieldValue('workDate');
    if (workDate &&
      (workDate.format('YYYY-MM-DD') === moment().format('YYYY-MM-DD')) &&
      (parseInt(i.value.split('-')[0]) < parseInt(moment().format('HH')))) {
      return true;
    }
    return false;
  }

  checkWorkDate = (rule, value, cb) => {
    this.props.form.validateFields(['workTime'], { force: true });
    cb();
  }

  checkWorkTime = (rule, value, cb) => {
    const workDate = this.props.form.getFieldValue('workDate');
    if (value &&
      (workDate.format('YYYY-MM-DD') === moment().format('YYYY-MM-DD')) &&
      (parseInt(value.split('-')[0]) < parseInt(moment().format('HH')))) {
      cb('当日工单上门服务时段必须要大于当前时间');
    }
    cb();
  }

  removeImg = (i) => {
    const a = this.state.imgs;
    a.splice(i, 1);
    this.setState({ imgs: a });
  }

  render() {
    const { form: { getFieldDecorator }, workOrder } = this.props;
    const { imgs, macList, btnLoading, handle, place, isRelease } = this.state;
    const { modalVisible, maintainerList } = workOrder;
    return (
      <Modal
        visible={modalVisible}
        onCancel={this.onCancel}
        onOk={this.submit}
        okText="添加"
        title="添加工单"
        width={760}
        footer={[
          <Button key="back" onClick={this.onCancel}>取消</Button>,
          <Button key="submit" type="primary" loading={btnLoading} onClick={this.submit}>添加</Button>,
        ]}
      >
        <div>
          <HandleList setHandle={(v) => this.setHandle(v)} />
          <PlaceList setPlace={(v) => this.setPlace(v)} ownerId={handle.accountId} />
          <Form>
            <Card noHovering title="客户信息">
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
                    })(<Input placeholder="请输入用户姓名" />)}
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
                    })(<Input placeholder="请输入用户手机号" />)}
                  </FormItem>
                </Col>
                <Col span={8}>
                  <FormItem label="上门服务日期" >
                    {getFieldDecorator('workDate', {
                      rules: [
                        {
                          validator: this.checkWorkDate,
                        }
                      ]
                    })(<DatePicker disabledDate={this.disabledDate} format="YYYY-MM-DD" />)}
                  </FormItem>
                </Col>
              </Row>
              <Row gutter={24}>
                <Col span={8}>
                  <FormItem label="上门服务时间" >
                    {getFieldDecorator('workTime', {
                      rules: [
                        {
                          validator: this.checkWorkTime
                        }
                      ]
                    })(
                      <Select allowClear placeholder="请选择上门服务时间">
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
                      <TextArea style={{ borderRadius: '4px' }} placeholder="例子说明：如王三家里需要一台设备" autosize={{ minRows: 4, maxRows: 8 }} />
                    )}
                  </FormItem>
                </Col>
              </Row>
              <Row gutter={24}>
                <FormItem label="图片上传" >
                  <ImageUpload
                    imgs={imgs}
                    setFile={(imgs) => { this.setState({ imgs }); }}
                    remove={this.removeImg}
                  />
                </FormItem>
              </Row>
            </Card>
            <Card noHovering title="工单信息">
              <Row gutter={24}>
                <Col span={8}>
                  <FormItem label="工单类型" hasFeedback >
                    {getFieldDecorator('type', {
                      rules: [
                        {
                          required: true,
                          message: '请选择工单类型!',
                        }
                      ]
                    })(
                      <Select placeholder="请选择工单类型">
                        {workOrderType.map((i, index) => (<Option value={i.value} key={index}>{i.name}</Option>))}
                      </Select>
                    )}
                  </FormItem>
                </Col>
                <Col span={16}>
                  <FormItem label="设备MAC" >
                    <div>
                      {
                        macList.map((v, i) => {
                          return <Input style={{ width: '120px' }} value={v} onChange={(e) => { this.macChange(e, i); }} placeholder="请输入设备Mac" />;
                        })
                      }
                      <Button onClick={this.delMac}>删除</Button>
                      <Button onClick={this.addMac}>添加</Button>
                    </div>
                  </FormItem>
                </Col>
              </Row>
              <Row gutter={24}>
                <Col span={8}>
                  <FormItem label="处理人" >
                    <Input onClick={this.getHandleMan} value={this.state.handle.name} placeholder="请选择处理人员" />
                  </FormItem>
                </Col>
                {isRelease &&
                  <Col span={8}>
                    <FormItem label="所在投放点" >
                      <Input onClick={this.getPlace} value={this.state.place.name} placeholder="请选择投放点" />
                    </FormItem>
                  </Col>
                }
                {JSON.stringify(place) === '{}' ? (
                  <Col span={8}>
                    <FormItem label="委派对象" >
                      <Input placeholder="请选择维护人员" onClick={this.getMaintainerWarning} />
                    </FormItem>
                  </Col>
                ) : (
                    <Col span={8}>
                      <FormItem label="委派对象" >
                        {getFieldDecorator('maintainerId', {
                        })(
                          <Select placeholder="请选择维护人员">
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
                      <Input placeholder="请输入设备具体地址" />
                    )}
                  </FormItem>
                </Col>
                <Col span={20}>
                  <FormItem label="任务描述" >
                    {getFieldDecorator('description', {
                    })(<TextArea style={{ borderRadius: '4px' }} placeholder="例子说明：请急速前往”XXXX地点“，安装”X台空气净化器" autosize={{ minRows: 4, maxRows: 8 }} />)}
                  </FormItem>
                </Col>
              </Row>
            </Card>
          </Form >
        </div>
      </Modal>
    );
  }
}

const AddInfo = Form.create()(BaseInfo);

export default connect(({ workOrder, app }) => ({ workOrder, user: app.user }))(AddInfo);
