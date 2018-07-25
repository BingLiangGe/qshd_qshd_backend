/**
 * 添加信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Button, Row, Col, Form, Checkbox, Select, TimePicker, DatePicker, Input, notification } from 'antd';
import { Link } from 'dva/router';
const { TextArea } = Input;
import moment from 'moment';
import 'moment/locale/zh-cn';
moment.locale('zh-cn');
const FormItem = Form.Item;
import { defaultData, add, role } from '../../services/message';
import { fetchHelper } from '../../utils/util';

const timeSel = [
    { name: '立即推送', value: 1 },
    { name: '定时推送', value: 0 },
];

const styles = {
    back: {
        marginLeft: '1em'
    },
    bv: {
        padding: '0 1em',
        textAlign: 'right',
        float: 'right'
    },
    hed: {
        borderBottom: '1px solid #eee',
        paddingBottom: '20px'
    },
    form: {
        padding: '40px 20px 15px 40px'
    }
};

class Msg extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            isSendNow: 1,
            sendObj: [
                { name: '系统成员', checked: 0 },
                { name: '微信公众号', checked: 0 },
            ],
            sendRole: [
                { roleName: '运营商', checked: false },
                { roleName: '代理商', checked: false },
            ],
            title: '',
            content: ''
        };
    }

    componentWillMount() {
        this.getRole();
    }
    getRole = async () => {
        const { dispatch } = this.props;
        const res = await role({});
        if (res.code === '200') {
            const roleList = res.data.roleDtoList;
            roleList.forEach((v) => { v.checked = false; });
            this.setState({ sendRole: roleList });
        }
    }
    send = () => {
        if (fetchHelper.fetching('messageAdd')) return;
        const { isSendNow, sendObj, sendRole, title, content, sendtime } = this.state;
        this.props.form.validateFields(async (err, values) => {
            if (!err) {
                const selRole = [];
                sendRole.forEach((v) => {
                    if (v.checked) {
                        const value = v;
                        delete value.checked;
                        selRole.push(value);
                    }
                });
                const data = {};
                data.content = content;
                data.title = title;
                data.isSendNow = isSendNow;
                data.isBindWeChat = sendObj[1].checked;
                data.isSendToSysUser = sendObj[0].checked;
                data.sendtime = sendtime;
                data.roleDtoList = selRole;
                if (!selRole.length) delete data.roleDtoList;
                const res = await add(data);
                fetchHelper.unfetching('messageAdd');
                if (res.code === '200') {
                    this.openNotificationWithIcon('success', res.message);
                    const { history } = this.props;
                    history.push('/messageList');
                } else this.openNotificationWithIcon('error', res.message);
            }
        });
    }
    openNotificationWithIcon = (type, msg) => {
        notification[type]({
            message: msg,
            duration: 2
        });
    };
    inputChange = (e, inp) => {
        // let {title,content} = this.state;
        this.setState({ [inp]: e.target.value });
    }
    // 选择推送的对象
    selObj = (i) => {
        const { sendObj, sendRole } = this.state;
        // 为false的时候把selRole全变为false
        if (!sendObj[0].checked) {
            sendRole.forEach((v) => { v.checked = false; });
            this.setState({ sendRole });
        }
        sendObj[i].checked ? sendObj[i].checked = 0 : sendObj[i].checked = 1;
        this.setState({ sendObj });
    }
    // 选择推送的角色
    selRole = (i) => {
        const { sendRole } = this.state;
        sendRole[i].checked ? sendRole[i].checked = false : sendRole[i].checked = true;
        this.setState({ sendRole });
    }
    keyChange = isSendNow => {
        this.setState({ isSendNow });
        if (!isSendNow) this.setState({ sendtime: moment().format('YYYY-MM-DD HH:mm:ss') });
    }
    DateChange = (time, timeString) => {
        this.setState({ sendtime: timeString });
    }
    disabledDate = (current) => {
        return current && current.valueOf() < Date.now();
    }
    range = (start, end) => {
        const result = [];
        for (let i = start; i < end; i++) {
            result.push(i);
        }
        return result;
    }

    disabledDateTime = () => {
        return {
            disabledHours: () => this.range(0, 24).splice(4, 20),
            disabledMinutes: () => this.range(30, 60),
            disabledSeconds: () => [55, 56],
        };
    }
    render() {
        const { isSendNow, sendObj, sendRole } = this.state;
        const { getFieldDecorator } = this.props.form;
        return (
            <div className="content-inner">
                <div style={styles.hed}>
                    <h2>
                        添加信息
						<div style={styles.bv}>
                            <Button style={styles.back} type="primary" onClick={this.send}>保存</Button>
                            <Link to="/messageList">
                                <Button style={styles.back}>返回列表</Button>
                            </Link>
                        </div>
                    </h2>
                </div>
                <div style={styles.form}>
                    <Form>
                        <Row>
                            <Col span={24}>
                                <FormItem label="标题：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                    {getFieldDecorator('title', {
                                        rules: [
                                            { required: true, message: '请输入标题' },
                                            { max: 40, message: '最多输入40个字符' }
                                        ],
                                    })(
                                        <Input placeholder="请输入标题" onChange={(e) => this.inputChange(e, 'title')} />
                                    )}
                                </FormItem>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <FormItem label="内容：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                    {getFieldDecorator('content', {
                                        rules: [
                                            { required: true, message: '请输入内容' },
                                            { max: 400, message: '最多输入400个字符（能填写中文、数字、英文字母）' }
                                        ],
                                    })(
                                        <TextArea placeholder="请输入内容" autosize={{ minRows: 5, maxRows: 5 }} onChange={(e) => this.inputChange(e, 'content')} />
                                    )}
                                </FormItem>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24}>
                                <FormItem label="推送对象：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                    <Row>
                                        {sendObj.map((v, i) => {
                                            return <Col span={8}><Checkbox checked={v.checked} onChange={this.selObj.bind(null, i)}>{v.name}</Checkbox></Col>;
                                        })}
                                    </Row>
                                </FormItem>
                            </Col>
                        </Row>
                        {sendObj[0].checked ? (
                            <Row>
                                <Col span={24}>
                                    <FormItem label="推送角色：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                        <Row>
                                            {sendRole.map((v, i) => {
                                                return <Col span={8}><Checkbox checked={v.checked} onChange={this.selRole.bind(null, i)}>{v.roleName}</Checkbox></Col>;
                                            })}
                                        </Row>
                                    </FormItem>
                                </Col>
                            </Row>
                        ) : null}
                        <Row>
                            <Col span={7}>
                                <FormItem label="推送时间：" labelCol={{ span: 24 }} wrapperCol={{ span: 8 }} required>
                                    <Select style={styles.select} value={isSendNow} onChange={this.keyChange}>
                                        {timeSel.map(o => <Option value={o.value}>{o.name}</Option>)}
                                    </Select>
                                </FormItem>
                            </Col>
                        </Row>
                        {!isSendNow ? (
                            <Row>
                                <Col span={7}>
                                    <FormItem label="选择定时发送时间：" labelCol={{ span: 24 }} wrapperCol={{ span: 8 }} required>
                                        <DatePicker
                                            defaultValue={moment(moment(), 'YYYY-MM-DD HH:mm:ss')}
                                            format="YYYY-MM-DD HH:mm:ss"
                                            disabledDate={this.disabledDate}
                                            showTime={{ defaultValue: moment('00:00:00', 'HH:mm:ss') }}
                                            onChange={this.DateChange}
                                        />
                                    </FormItem>
                                </Col>
                            </Row>
                        ) : null}
                    </Form>
                </div>
            </div>
        );
    }
}

Msg.propTypes = {
    router: PropTypes.object
};
const AddMsg = Form.create()(Msg);
export default connect(({ message }) => ({ message }))(AddMsg);
