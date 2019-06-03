import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, Select, Button } from 'antd';
import moment from 'moment';
import InputEnterTags from '../../components/InputEnterTags'
import 'moment/locale/zh-cn';
import { mobileExp } from '../../utils/regExp'
moment.locale('zh-cn');

const FormItem = Form.Item;

const styles = {
    input: {
        marginBottom: '10px',
    }
};

const typeOptions = [
    { name: "硬件故障", value: 1 },
    { name: "软件故障", value: 2 },
]

const levelOptions = [
    { name: "紧急", value: 1 },
    { name: "常规", value: 2 },
]

const msgFormOptions = [
    { name: "全部", value: 0 },
    { name: "短信", value: 1 },
    { name: "钉钉", value: 2 },
]

const dateFormat = 'YYYY-MM-DD HH:mm:ss';

const formItemLayout = {
    labelCol: {
        span: 6,
    },
    wrapperCol: {
        span: 14,
    },
    style: styles.input
};

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            informUserMobileTags: null, // 抄送人数组[]
        }
    }

    componentDidMount() {
        const { form: { setFieldsValue }, data } = this.props
        const msg = data.id
        if (msg) {
            setFieldsValue({
                warningName: msg.warningName,
                type: msg.type,
                level: msg.level,
                number: String(msg.number),
                informUser: msg.informUser,
                informUserMobile: msg.informUserMobile,
                msgForm: msg.msgForm,
            })
            const informUserMobileTags = msg.informUserMobile ? msg.informUserMobile.split(",") : []
            this.setState({ informUserMobileTags })
            if (this.InputTags) {
                this.InputTags.setState({ tags: informUserMobileTags })
            }
        }

    }

    FloatValidator = (rule, value, callback) => {
        const { data, form: { getFieldValue, setFieldsValue, setFields } } = this.props
        if (value) value = String(value).replace(/[^0-9.]/g, "")
        if (value && Number(value) > 100) {
            value = "100"
        }
        if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/.test(value)) {
            callback("格式要求: 只能输入大于0的正整数或者两位小数")
            setFields({
                totalPrice: {
                    value: "",
                    errors: [new Error("请填写单人返利金额")]
                }
            })
            return
        }
        let params = { [rule.field]: value }
        setFieldsValue(params)
        callback()
    }

    okHandler = () => {
        const { onOk, form: { validateFields }, data } = this.props;
        const { informUserMobileTags } = this.state
        validateFields((err, values) => {
            if (err) {
                return
            }
            let mobileStr = ""
            informUserMobileTags.forEach((item, index) => {
                mobileStr += (index !== (informUserMobileTags.length - 1) || index === 0 ? item : `,${item}`)
            })
            values.informUserMobile = mobileStr
            if (data.id) values.id = data.id.id
            onOk(values)
        })
    }

    disabledDate = (current) => {
        // Can not select days before today and today
        return current && current < moment().startOf('day').subtract(0, 'days');
    }

    disabledRangeTime = (_, type) => {
        const { form: { getFieldValue } } = this.props
        if (type === 'start') {
            const nowHours = moment().hours()
            const time = getFieldValue("time")
            if (time && time[0] && moment(time[0].format("YYYY-MM-DD")).valueOf() <= moment(moment().format("YYYY-MM-DD")).valueOf()) {
                return {
                    disabledHours: () => this.range(0, nowHours),
                };
            }
        }
    }

    range = (start, end) => {
        const result = [];
        for (let i = start; i < end; i++) {
            result.push(i);
        }
        return result;
    }

    onOpenChange = (status) => {
        const { form: { getFieldValue, setFields } } = this.props
        const time = getFieldValue("time")
        if (!status) {
            if (time && time[0] && (moment(time[0]).valueOf() + 120000) < moment().valueOf()) {
                setFields({
                    time: {
                        value: null,
                        errors: [new Error("开始时间不能小于当前时间")]
                    }
                })
            }
        } else {
            this.setState({ nowTime: moment().valueOf })
        }
    }
    mobileTagsReg = (tar) => {
        return tar.replace(/(^\s*)|(\s*$)|(^\;)/ig, "")
    }
    submitValidor = (newVal) => {
        const { form: { setFields } } = this.props
        if (!mobileExp.exp.test(String(newVal))) {
            // setFields({
            //     informUserMobile: {
            //         value: null,
            //         errors: [new Error("手机号码格式不正确")]
            //     }
            // })
            return false
        } else {
            // setFields({
            //     informUserMobile: {
            //         value: newVal,
            //         errors: null
            //     }
            // })
            return newVal
        }

    }

    render() {
        const { functionOpenTime, functionEndTime, title } = this.state;
        const { data, handleCancel, loading, earlyWarningSetUp, form: { getFieldDecorator, setFields } } = this.props;
        const loadingFlag = loading.effects[`earlyWarningSetUp/${data.id ? "modify" : "create"}`]
        const modalTitle = data.id ? "编辑预警" : "创建预警"
        return (
            <Modal
                title={modalTitle}
                maskClosable={false}
                visible={data}
                onOk={this.okHandler}
                onCancel={() => { handleCancel(); }}
                footer={[
                    <Button key="back" onClick={() => { handleCancel(); }}>取消</Button>,
                    <Button key="submit" type="primary" loading={loadingFlag} onClick={this.okHandler}>
                        提交
					</Button>
                ]}
            >
                <Form horizontal onSubmit={this.okHandler}>
                    <FormItem
                        {...formItemLayout}
                        label="预警标题"
                    >
                        {
                            getFieldDecorator('warningName', {
                                rules: [
                                    { required: true, message: "请填写预警标题, 位数最多10位", whitespace: true, max: 10 },
                                ]
                            })(<Input placeholder="请填写预警标题" disabled={loadingFlag} />)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="类型"
                    >
                        {
                            getFieldDecorator('type', {
                                initialValue: 1,
                                rules: [
                                    { required: true, message: "请选择类型" }
                                ]
                            })(
                                <Select style={styles.select} disabled={loadingFlag}>
                                    {typeOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="级别"
                    >
                        {
                            getFieldDecorator('level', {
                                initialValue: 1,
                                rules: [
                                    { required: true, message: "请选择级别" }
                                ]
                            })(
                                <Select style={styles.select} disabled={loadingFlag}>
                                    {levelOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="阈值"
                    >
                        {
                            getFieldDecorator('number', {
                                rules: [
                                    { required: true, message: "请填写阈值", whitespace: true },
                                    { validator: this.FloatValidator, }
                                ]
                            })(<Input
                                placeholder="请填写阈值"
                                disabled={loadingFlag}
                            // addonAfter={<div>元</div>}
                            />)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="额外处理人"
                    >
                        {
                            getFieldDecorator('informUser', {
                                rules: [
                                    { required: true, message: "请填写额外处理人, 位数最多10位", whitespace: true, max: 10 },
                                ]
                            })(<Input placeholder="请填写额外处理人" disabled={loadingFlag} />)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="短信抄送"
                    >
                        {
                            getFieldDecorator('informUserMobile', {
                                rules: [
                                    { required: true, message: "请填写短信抄送" },
                                ]
                            })(
                                <InputEnterTags
                                    ref={ref => this.InputTags = ref}
                                    setTagsValue={(val) => {
                                        setFields({
                                            informUserMobile: {
                                                value: val.length ? val : null,
                                                errors: val.length ? null : [new Error("手机号码格式不正确")]
                                            }
                                        })
                                        this.setState({ informUserMobileTags: val })
                                    }}
                                    placeholder="请输入抄送人手机号码, 可回车或者按 ';' 隔开多个"
                                    regRules={this.mobileTagsReg}
                                    submitValidor={this.submitValidor}
                                    requestLoading={loadingFlag}
                                />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="提醒方式"
                    >
                        {
                            getFieldDecorator('msgForm', {
                                initialValue: 0,
                                rules: [
                                    { required: true, message: "请选择提醒方式" }
                                ]
                            })(
                                <Select style={styles.select} disabled={loadingFlag}>
                                    {msgFormOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                </Form>
            </Modal >
        );
    }
}

MyModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func,
};

export default MyModal;
