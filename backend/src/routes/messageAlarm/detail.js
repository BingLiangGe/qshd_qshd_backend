/**
 *
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button, Icon, Select, Modal, Radio, message } from 'antd';
import { connect } from 'dva';
import { add, update, defaultData } from '../../services/messageAlarm';
import { detail } from '../../services/product';
import { config } from '../../configs';
import { isSuccess } from '../../configs/error';

const FormItem = Form.Item;
const Option = Select.Option;
const RadioGroup = Radio.Group;
const { TextArea } = Input;

const styles = {
    item: {
        position: 'relative',
    },
    icon: {
        position: 'absolute',
        right: '95px',
        top: '5px',
        border: '1px solid #ccc',
        borderRadius: '100px',
        padding: '4px',
        cursor: 'pointer'
    },
    btn: {
        position: 'absolute',
        right: '0px',
        top: '5px',
        zIndex: '1000',
    }
};

const typeOption = [
    { name: '租赁提醒', value: 5 },
    { name: '设备提醒', value: 4 },
];
const rangs = [
    { name: '=', value: 1 },
    { name: '>=', value: 2 },
    { name: '<=', value: 3 },
    { name: '>', value: 4 },
    { name: '<', value: 5 },
];
const depend = [
    { name: '后台统计判断', value: 0 },
    { name: '数据点上报判断', value: 1 },
];


export class Detail extends Component {
    state = {
        triggers: [{ points: [] }]
    }
    componentWillMount() {

    }
    async componentWillReceiveProps(nextProps) {
        const { detail, productDataPoints } = nextProps.messageAlarm;
        if (this.props.messageAlarm.detail !== detail) {
            if (detail) {
                const { form: { setFieldsValue } } = this.props;
                const { title, productId, type, content, rate, rateType, dependOnDataPoint, serviceId, command } = detail;
                let setData = { title, productId, type, content };
                type === 5 ? setData = { ...setData, dependOnDataPoint, serviceId } : '';
                // 整理triggers数组
                let triggers = [{ points: [] }];
                command ? triggers = this.getTriggers(command, productDataPoints) : '';

                let rateDate = '';
                rateType === 1 ? rateDate = rate.toString().split('.')[1] : rateDate = rate;

                this.setState({ productId, type, rateType, rate: rateDate, dependOnDataPoint, triggers }, () => setFieldsValue(setData));
            }
        }
    }

    // 隐藏modal
    onCancel = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'messageAlarm/querySuccess',
            payload: { detail: null }
        });
    }

    getTriggers = (command, productDataPoints) => {
        const pp = JSON.parse(command);
        const keys = Object.keys(pp);
        const triggers = [];
        keys.forEach(val => {
            const obj = {};
            const pointObj = productDataPoints.find(v => v.identityName === val);
            let points = [];
            let pointType = '';
            const { dataType, valueLimit, id, identityName } = pointObj;
            if (dataType === 'bool') {
                points = JSON.parse(valueLimit);
                pointType = dataType;
            } else if (dataType === 'enum') {
                const values = `["${valueLimit.slice(1, valueLimit.length - 1).replace(/,\s/g, '", "')}"]`;
                points = JSON.parse(values);
                pointType = dataType;
            } else if (dataType === 'uint8' || dataType === 'uint16' || dataType === 'uint32') {
                pointType = 'uint';
            }
            obj.triggerId = id;
            obj.points = points;
            obj.pointType = pointType;
            obj.identityName = identityName;
            if (pointType === 'uint') {
                obj.range = pp[val].value;
                obj.limit = pp[val].operator;
            } else {
                obj.limit = pp[val];
            }
            triggers.push(obj);
        });
        return triggers;
    }

    // 提交表单
    submit = () => {
        const { dispatch, form, messageAlarm: { mList, detail } } = this.props;
        form.validateFields(async (err, values) => {
            if (err) return;
            const { triggers, dependOnDataPoint, type, rateType, rate } = this.state;

            // 获取收费模式名称
            const { serviceId } = values;
            let serviceName = '';
            if (serviceId) {
                const mode = mList.find(v => v.id === serviceId);
                serviceName = mode.serviceMode;
            }

            // 判断是否有空和收集trigger
            let isFillAll = true;
            const command = {};
            // type 4为设备提醒 5为租赁提醒
            if (type === 4 || dependOnDataPoint) {
                // 判断是否有空输入框
                triggers.map(v => {
                    if (!v.pointType) isFillAll = false;
                    else if (v.pointType === 'bool' || v.pointType === 'enum') {
                        if (!v.triggerId || !v.limit && v.limit !== false) isFillAll = false;
                    } else if (v.pointType === 'uint') {
                        if (!v.triggerId || !v.range || !v.limit) isFillAll = false;
                    }
                });
                if (!isFillAll) {
                    message.warning('触发条件所有的输入框都不能为空');
                    return;
                }
                // 收集trigger
                triggers.map(v => {
                    if (v.pointType === 'bool') {
                        command[v.identityName] = v.limit ? 1 : 0;
                    } else if (v.pointType === 'enum') {
                        command[v.identityName] = v.limit;
                    } else if (v.pointType === 'uint') {
                        command[v.identityName] = { operator: v.limit, value: v.range };
                    }
                });
            }
            if (type === 5 && !dependOnDataPoint) {
                if (!rate || !rateType) {
                    message.warning('触发条件所有的输入框都不能为空');
                    return;
                }
            }

            let rateDate = '';
            rateType === 1 ? rateDate = `0.${parseInt(rate)}` : rateDate = rate;

            let queryData = {};
            type === 4 ? queryData = { ...values, command: JSON.stringify(command) } : '';
            type === 5 && dependOnDataPoint ? queryData = { ...values, command: JSON.stringify(command), serviceName } : '';
            type === 5 && !dependOnDataPoint ? queryData = { ...values, rate: rateDate, rateType } : '';

            let res = {};
            if (detail && detail.id) {
                res = await update({ ...queryData, templateId: detail.id });
            } else res = await add(queryData);

            if (isSuccess(res)) {
                message.success('添加消息成功');
                this.onCancel();
                this.query();
            }
        });
    }

    query() {
        const { dispatch } = this.props;
        dispatch({
            type: 'messageAlarm/query',
            payload: { ...defaultData.query, query: {} }
        });
    }

    productChange = (v) => {
        const { dispatch } = this.props;
        dispatch({ type: 'messageAlarm/pDetail', id: v });
    }

    add = () => {
        const { triggers } = this.state;
        triggers.push({
            points: [],
        });
        this.setState({ triggers });
    }

    del = (idx) => {
        const { triggers } = this.state;
        if (triggers.length === 1) return;
        const arr = triggers.filter((v, i) => i !== idx);
        this.setState({ triggers: arr });
    }

    triggerChange = (v, i) => {
        const { productDataPoints } = this.props.messageAlarm;
        const { triggers } = this.state;
        const arr = triggers.concat();
        const point = productDataPoints.find(val => val.id === v);
        const { dataType, valueLimit, identityName } = point;
        let points = [];
        let pointType = '';
        // console.log(point);
        if (dataType === 'bool') {
            points = JSON.parse(point.valueLimit);
            pointType = dataType;
        } else if (dataType === 'enum') {
            const values = `["${valueLimit.slice(1, valueLimit.length - 1).replace(/,\s/g, '", "')}"]`;
            points = JSON.parse(values);
            pointType = dataType;
        } else if (dataType === 'uint8' || dataType === 'uint16' || dataType === 'uint32') {
            pointType = 'uint';
        }
        const obj = {};
        obj.triggerId = v;
        obj.points = points;
        obj.pointType = pointType;
        obj.identityName = identityName;
        obj.range = arr[i].range;
        obj.limit = arr[i].limit;
        arr[i] = obj;
        this.setState({ triggers: arr });
    }

    pointChange = (k, v, i, num) => {
        const reg = /^-?(0|[1-9][0-9]*)(\.[0-9]*)?$/;
        let val = v;
        if (num) {
            val = v - 0;
            if (val !== val || !reg.test(val)) {
                message.warning('请输入数字');
                return;
            }
        }
        const { triggers } = this.state;
        const arr = triggers.concat();
        const obj = { ...arr[i], [k]: val };
        arr[i] = obj;
        this.setState({ triggers: arr });
    }

    cycleChange = (k, v) => {
        const reg = /^-?(0|[1-9][0-9]*)(\.[0-9]*)?$/;
        if ((isNaN(v) && !reg.test(v))) {
            message.warning('请输入数字');
            return;
        }
        this.setState({ [k]: v });
    }

    render() {
        const { form: { getFieldDecorator }, messageAlarm } = this.props;
        const { btnLoading, productId, type, triggers, dependOnDataPoint, rateType, rate } = this.state;
        const { detail, list, pList, mList, productDataPoints } = messageAlarm;

        return (
            <Modal
                visible={detail}
                onCancel={this.onCancel}
                onOk={this.submit}
                title="提醒信息"
                width={700}
                footer={[
                    <Button key="back" onClick={this.onCancel}>取消</Button>,
                    <Button key="submit" type="primary" loading={btnLoading} onClick={this.submit}>{detail && detail.id ? '修改' : '添加'}</Button>,
                ]}

            >
                <Form>
                    <Row gutter={24}>
                        <Col span={8}>
                            <FormItem label="标题" hasFeedback>
                                {getFieldDecorator('title', {
                                    rules: [
                                        { required: true, message: '请输入推送标题' },
                                    ],
                                })(
                                    <Input placeholder="请输入推送标题" />
                                )}
                            </FormItem>
                        </Col>
                        <Col span={8}>
                            <FormItem label="适用产品" hasFeedback>
                                {getFieldDecorator('productId', {
                                    rules: [
                                        { required: true, message: '请选择产品' },
                                    ],
                                })(
                                    <Select placeholder="请选择适用的产品" onChange={this.productChange}>
                                        {pList.map(i => (<Option value={i.id} key={i.id}>{i.name}</Option>))}
                                    </Select>
                                )}
                            </FormItem>
                        </Col>
                        <Col span={8}>
                            <FormItem label="提醒类型" hasFeedback>
                                {getFieldDecorator('type', {
                                    rules: [
                                        { required: true, message: '请选择提醒类型' },
                                    ],
                                })(
                                    <Select placeholder="请选择提醒类型" onChange={(v) => this.setState({ type: v })}>
                                        {typeOption.map(i => (<Option value={i.value} key={i.value}>{i.name}</Option>))}
                                    </Select>
                                )}
                            </FormItem>
                        </Col>
                    </Row>
                    {
                        type === 5 ? (
                            <Row gutter={24}>
                                <Col span={8}>
                                    <FormItem label="收费模式" hasFeedback>
                                        {getFieldDecorator('serviceId', {
                                            rules: [
                                                { required: true, message: '请选择收费模式' },
                                            ],
                                        })(
                                            <Select placeholder="请选择收费模式">
                                                {mList.map(i => (<Option value={i.id} key={i.id}>{i.serviceMode}</Option>))}
                                            </Select>
                                        )}
                                    </FormItem>
                                </Col>
                                <Col span={8}>
                                    <FormItem label="判断方式" hasFeedback>
                                        {getFieldDecorator('dependOnDataPoint', {
                                            rules: [
                                                { required: true, message: '请选择判断方式' },
                                            ],
                                        })(
                                            <Select placeholder="请选择判断方式" onChange={(v) => this.setState({ dependOnDataPoint: v })}>
                                                {depend.map(i => (<Option value={i.value} key={i.name}>{i.name}</Option>))}
                                            </Select>
                                        )}
                                    </FormItem>
                                </Col>
                            </Row>
                        ) : null
                    }
                    {
                        type === 4 || dependOnDataPoint ? (
                            <Row gutter={24}>
                                <Col span={24}>
                                    <FormItem label="触发条件" hasFeedback required>
                                        <Button style={styles.btn} type="primary" size="small" onClick={this.add}>添加</Button>
                                        {
                                            triggers.map((v, i) => {
                                                return (
                                                    <div style={styles.item}>
                                                        <Select placeholder="请选择数据点" onChange={(v) => this.triggerChange(v, i)} style={{ width: '200px', marginRight: '20px' }} value={v.triggerId}>
                                                            {productDataPoints.map(i => (<Option value={i.id} key={i.id}>{i.showName}</Option>))}
                                                        </Select>
                                                        {
                                                            v.pointType === 'bool' || v.pointType === 'enum' ? (
                                                                <Select placeholder="请选择触发值" onChange={(v) => this.pointChange('limit', v, i)} style={{ width: '150px' }} value={v.limit}>
                                                                    {v.points.map((v, i) => (<Option value={v} key={i}>{JSON.stringify(v)}</Option>))}
                                                                </Select>
                                                            ) : null
                                                        }
                                                        {
                                                            v.pointType === 'uint' ? [
                                                                <Select placeholder="请选择条件" onChange={(v) => this.pointChange('limit', v, i)} style={{ width: '150px' }} value={v.limit}>
                                                                    {rangs.map((v, i) => (<Option value={v.name} key={`tj${i}`}>{v.name}</Option>))}
                                                                </Select>,
                                                                <Input placeholder="请填写范围" style={{ width: '150px', marginLeft: '20px' }} value={v.range} onChange={(e) => this.pointChange('range', e.target.value, i, 1)} />
                                                            ] : null
                                                        }
                                                        <Icon type="minus" style={styles.icon} onClick={() => this.del(i)} />
                                                    </div>
                                                );
                                            })
                                        }
                                    </FormItem>
                                </Col>
                            </Row>
                        ) : null
                    }
                    {
                        !dependOnDataPoint && type === 5 ? (
                            <Row gutter={24}>
                                <Col span={24}>
                                    <FormItem label="触发条件" hasFeedback required>
                                        <div>
                                            <span style={{ marginRight: '20px' }}>租赁周期</span>
                                            {/* <Select placeholder="请选择条件" onChange={v => this.cycleChange('cycleLimit', v)} style={{ width: '150px', marginRight: '20px' }} value={cycleLimit}>
                                        <Option value={1}>数值</Option>
                                        <Option value={2}>百分比</Option>
                                    </Select> */}
                                            <Select placeholder="请选择类型" onChange={v => this.cycleChange('rateType', v)} style={{ width: '150px' }} value={rateType}>
                                                <Option value={2}>数值</Option>
                                                <Option value={1}>百分比</Option>
                                            </Select>
                                            {rateType === 1 ? <Input placeholder="请填写百分比" addonBefore="0." style={{ width: '150px', marginLeft: '20px' }} onChange={e => this.cycleChange('rate', e.target.value)} value={rate} /> : null}
                                            {rateType === 2 ? <Input placeholder="请填写数值" style={{ width: '150px', marginLeft: '20px' }} onChange={e => this.cycleChange('rate', e.target.value)} value={rate} /> : null}
                                        </div>
                                    </FormItem>
                                </Col>
                            </Row>
                        ) : null
                    }

                    <Row gutter={24}>
                        <Col span={20}>
                            <FormItem label="信息描述" hasFeedback>
                                {getFieldDecorator('content', {
                                    rules: [
                                        { required: true, message: '请输入提醒内容' },
                                    ],
                                })(
                                    <TextArea placeholder="请输入提醒内容" autosize={{ minRows: 2, maxRows: 4 }} />
                                )}
                            </FormItem>
                        </Col>
                    </Row>
                </Form >
            </Modal>
        );
    }
}

const BaseForm = Form.create()(Detail);

export default connect(({ messageAlarm }) => ({ messageAlarm }))(BaseForm);
