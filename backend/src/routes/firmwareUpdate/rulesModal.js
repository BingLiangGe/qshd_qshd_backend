import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, DatePicker, Button, Tabs, } from 'antd';
import { connect } from 'dva';
import CitySelect from '../../components/citySelect';
const TabPane = Tabs.TabPane;
const { RangePicker } = DatePicker;



const FormItem = Form.Item;

const styles = {
    input: {
        marginBottom: '0'
    }
};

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
class RulesModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            name: '',
            error: '',
            ruleDateRange: [],
            tabsKey: "0",
            dateRange: "",
        }
    }

    change = e => {
        const { list, data } = this.props;
        const state = {
            name: e.target.value
        };
        state.error = list.find(t => t.name === state.name && t.id !== data.id) ? '产品品类已存在' : null;
        state.error = !state.error && !state.name ? '请输入产品品类' : state.error;
        state.error = !state.error && !/^[\u4e00-\u9fa5a-zA-Z0-9]{1,30}$/.test(state.name) ? '最多输入30个字符，只能输入中文、数字或英文字母' : state.error;
        this.setState(state);
    }

    handleSubmit = e => {
        const { form: { validateFields }, dispatch, params: { record } } = this.props;
        const { tabsKey } = this.state
        validateFields((err, values) => {
            console.log(values)
            if (err) { return; }
            const beginTime = values ? values[`time${tabsKey}`][0].format('YYYY-MM-DD HH:mm:ss') : undefined
            const endTime = values ? values[`time${tabsKey}`][1].format('YYYY-MM-DD HH:mm:ss') : undefined
            this.requestMsg({ otaPackageId: record, otaRuleType: tabsKey, beginTime, endTime })
            // dispatch({
            //     type: 'firmwareUpdate/addRule',
            //     payload: { ...values }
            // });
        });
    }

    requestMsg = (values) => {
        const { dispatch } = this.props
        dispatch({
            type: "firmwareUpdate/addRule",
            payload: values
        })
    }

    tabsCallback = key => {
        const { form: { setFieldsValue } } = this.props
        const { dateRange, tabsKey } = this.state
        this.setState({ tabsKey: key })
        console.log(dateRange)
        dateRange && setFieldsValue({ [`time${tabsKey}`]: dateRange })
    }

    changeTime = (value) => {
        const { form: { setFieldsValue } } = this.props
        const { tabsKey } = this.state
        console.log(value[0].format("YYYY-MM-DD HH:mm:ss"));
        this.setState({ dateRange: value })
        setFieldsValue({ [`time${tabsKey}`]: value })
    }

    renderTime = (key) => {
        const { form: { getFieldDecorator }, loading, } = this.props
        const loadingShow = loading.effects["firmwareUpdate/addRule"]
        return (
            <Form.Item
                labelCol={{ span: 5 }}
                wrapperCol={{ span: 19 }}
                label={(
                    <span>
                        开始结束时间&nbsp;
                            </span>
                )}
            >
                {getFieldDecorator(`time${key}`, {
                    rules: [{ required: true, message: '请选择开始结束时间' }],
                })(
                    <RangePicker
                        showTime={{ format: 'HH:mm:ss' }}
                        format="YYYY-MM-DD HH:mm:ss"
                        placeholder={['请选择开始时间', '请选择结束时间']}
                        onOk={this.changeTime}
                        disabled={loadingShow}
                    />
                )}
            </Form.Item>
        )
    }

    renderAll = () => {
        const { form: { getFieldDecorator, setFieldsValue }, loading, } = this.props
        const loadingShow = loading.effects["firmwareUpdate/addRule"]
        return (
            <Form {...formItemLayout} layout="horizontal">
                {this.renderTime(0)}
            </Form>
        )
    }

    renderCity = () => {
        const { form: { getFieldDecorator, setFieldsValue }, loading, } = this.props
        const loadingShow = loading.effects["firmwareUpdate/addRule"]

        return (
            <Form {...formItemLayout} layout="horizontal">
                {this.renderTime(1)}
                <Form.Item
                    labelCol={{ span: 5 }}
                    wrapperCol={{ span: 19 }}
                    label={(
                        <span>
                            规则的城市&nbsp;
                            </span>
                    )}
                >
                    {getFieldDecorator('cityList', {
                        rules: [{ required: true, message: '请选择规则的城市' }],
                    })(
                        <CitySelect ref={d => this.area = d} onChange={cityList => setFieldsValue({ cityList })} placeholder="请选择所属省市区" />
                    )}
                </Form.Item>
            </Form>
        )
    }

    renderMac = () => {
        const { form: { getFieldDecorator, setFieldsValue }, loading, } = this.props
        const loadingShow = loading.effects["firmwareUpdate/addRule"]

        return (
            <Form {...formItemLayout} layout="horizontal">
                {this.renderTime(2)}
                <Form.Item
                    labelCol={{ span: 5 }}
                    wrapperCol={{ span: 19 }}
                    label={(
                        <span>
                            规则的城市&nbsp;
                            </span>
                    )}
                >
                    {getFieldDecorator('cityList', {
                        rules: [{ required: true, message: '请选择规则的城市' }],
                    })(
                        <CitySelect ref={d => this.area = d} onChange={cityList => setFieldsValue({ cityList })} placeholder="请选择所属省市区" />
                    )}
                </Form.Item>
            </Form>
        )
    }

    render() {
        var testMsg = {
            "beginTime": "2019-03-26T09:55:50.982Z", //规则开始的时间
            "endTime": "2019-03-26T09:55:50.982Z", //规则结束时间
            "cabinetMacList": [//规则type 是1 的时候填写这个
                "string"
            ],
            "cityList": [//规则type 是0 的时候填写这个
                "string"
            ],
            "otaPackageId": 0, //ota 升级包的id
            // "otaRuleSno": "string", //升级的规则编号，这个不用填写，
            "otaRuleType": 0     // 0 代表所有 1 代表按照城市 2 代表按照规则mac
        }
        const { data, handleCancel, loading } = this.props;
        const { tabsKey } = this.state;
        const visible = data && !data.id;
        const loadingShow = loading.effects["firmwareUpdate/addRule"]
        return (
            <Modal
                title={'新增规则'}
                visible={visible}
                onOk={this.handleSubmit}
                // confirmLoading={loadingShow}
                onCancel={() => { this.setState({ name: '', error: '' }); handleCancel(); }}
                footer={[
                    <Button key="back" disabled={loadingShow} onClick={() => { this.setState({ name: '', error: '' }); handleCancel(); }}>取消</Button>,
                    <Button key="submit" type="primary" loading={loadingShow} onClick={this.handleSubmit}>
                        {loadingShow ? "提交中" : "提交"}
                    </Button>,
                ]}
            >
                <div style={{ minHeight: "200px" }}>
                    <Tabs onChange={this.tabsCallback} type="card" activeKey={tabsKey}>
                        <TabPane tab="所有" key={0}>{tabsKey === "0" ? this.renderAll() : null}</TabPane>
                        <TabPane tab="城市" key={1}>{tabsKey === "1" ? this.renderCity() : null}</TabPane>
                        <TabPane tab="MAC" key={2}>{tabsKey === "2" ? this.renderMac() : null}</TabPane>
                    </Tabs>
                </div>
            </Modal>
        );
    }
}

RulesModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func,
};

export default RulesModal;
