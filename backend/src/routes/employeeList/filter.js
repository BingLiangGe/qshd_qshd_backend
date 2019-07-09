
import React, { Component } from 'react';
import { Button, Input, Modal, Select, message, Form } from 'antd';
import DateRange from '../../components/dateRange';
import Export from '../../components/export';
import Pc from '../../components/permissionControl';
import { api } from '../../services/employeeList';
import { columns } from './table';
import axios from 'axios'
import { config } from '../../configs';
const { appKey } = config;
import { getVersion } from '../../utils/request';
const { TextArea } = Input;

let APIV1 = '';
if (process.env.NODE_ENV !== 'production') {
    APIV1 = '/api/v1';
}

export const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '20px'
    },
    select: {
        width: '10em',
        paddingRight: '1em',
        //borderRight: '1px solid #ccc',
        marginRight: '10px'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px',
    },
    input: {
        width: '10em',
        margin: '0 1em',
        marginLeft: '0em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em',
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    },
    tie: {
        fontSize: '18px',
        paddingLeft: '15px',
        paddingBottom: '10px',
        paddingTop: '20px',
        display: 'inline-block'
    },
    remarkTitle: {
        display: "inline-block",
        width: "5em",
    },
    remarkInput: {
        display: "inline-block",
        width: "15em",
    }
};

const formItemLayout = {
    labelCol: {
        span: 8,
    },
    wrapperCol: {
        span: 12,
    },
};

export const options1 = [
    { name: '员工昵称', value: 'nickname' },
    { name: '员工电话', value: 'mobile' },
    { name: '员工ID', value: 'userId' },
    { name: '备注', value: 'remark' },
];

export const options2 = [
    { name: '所有员工', value: '' },
    { name: '无押金', value: 0 },
    { name: '自费', value: 1 },
    { name: '押金代缴', value: 2 }
];

export const options3 = [
    { name: '员工ID', value: 'userId' },
    { name: '手机号', value: 'userMobile' },
];

@Form.create()
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key1: 'nickname',
            key2: '',
            key3: 'userId',
            keyWord: '',
            keyWord1: '',
            keyWord2: '',
            dateRange: [],

            personMobile: '',
            modalVisible: false,
            modal2Visible: 0,
            modal3Visible: false,
            modal4Visible: false,
            modal5Visible: false,
            modal6Visible: false,
        };
    }

    getQueryData() {
        const { keyWord, key1, key2, dateRange } = this.state;
        let queryData = {
            // nickname: keyWord || undefined,
            // gender: key1 || undefined,
            // hasMobile: key2 === '' ? undefined : key2,
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined
        }
        if (this.state.keyWord && this.state.keyWord != '') {
            queryData[this.state.key1] = this.state.keyWord
        }

        queryData.status = key2

        return queryData;
    }

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.delete(keys);
    }
    closeModal = () => {

        const { keys } = this.props;
        if (keys && keys.length) {
            if (keys.length == 1) {
                this.setState({ modal2Visible: 1 })
            } else {
                message.warning('请选择单个用户')
            }
        } else {
            message.warning('请选择要删除的用户')
        }
    }
    payModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            if (keys.length == 1) {
                this.setState({ modal4Visible: true })
            } else {
                message.warning('请选择单个用户')
            }
        } else {
            message.warning('请选择要归还的用户')
        }
    }
    retreat = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modal2Visible: 2 })
        } else {
            message.warning('请选择要退租的员工')
        }
    }
    rentModal = () => {
        const { keys } = this.props;
        const _this = this
        if (keys && keys.length) {
            if (keys.length == 1) {
                Modal.confirm({
                    title: '代缴租金',
                    content: <p>租金代缴确认 :{this.props.keys.length >= 1 ? this.props.keys[0].nickName : null}</p>,
                    onOk() {
                        _this.setState({ modal5Visible: true })
                    },
                    onCancel() { },
                });
            } else {
                message.warning('请选择单个用户')
            }
        } else {
            message.warning('请选择要代缴的用户')
        }
    }
    backModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            if (keys.length == 1) {
                this.setState({ modal3Visible: true })
            } else {
                message.warning('请选择单个用户')
            }
        } else {
            message.warning('请选择要代缴的用户')
        }
    }

    openModal = () => {
        this.setState({ modalVisible: true })
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }
    change2 = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }
    change = e => {
        this.setState({ keyWord1: e.target.value });
    }
    changeRemark = e => {
        this.setState({ keyWord2: e.target.value });
    }
    keyChange1 = key => {
        this.setState({ key1: key, keyWord: "" });
    }
    keyChange2 = key => {
        this.setState({ key2: key });
    }
    keyChange3 = key => {
        this.setState({ key3: key });
    }

    search = () => {
        // 收集参数，调用上层
        this.props.query(this.getQueryData());
    }


    reset = () => {
        const { keyWord, key1, key2, dateRange } = this.state;
        // 清理参数，调用上层
        this.setState({
            key1: 'nickname',
            key2: '',
            keyWord: '',
            dateRange: ['', '']
        });
        this.props.query({
            nickname: '',
            // gender: '',
            // hasMobile: '',
            begin: '',
            end: '',
        });
    }
    rentPay = () => {
        const { form: { validateFields } } = this.props
        validateFields((err, values) => {
            if (err) {
                return
            }
            axios.post(APIV1 + '/company/companyUser/payuserWalletRent', {
                appKey,
                data: {
                    "type": values.type,
                    "city": this.props.keys[0].city,
                    "companyId": this.props.keys[0].companyId,
                    "companyUserId": this.props.keys[0].userID,
                    "province": this.props.keys[0].province
                },
                version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
            }).then((res) => {
                if (res.data.code == 200) {
                    message.success("代缴租金成功")
                    this.setState({ modal5Visible: false })
                    this.props.query(this.getQueryData());
                    this.props.deleteRows();
                } else {
                    message.error(res.data.message)
                }
            })
        })
    }

    depositPay3 = () => {

    }

    depositPay2 = () => {
        if (this.props.keys[0].chargeOrderNo == '' || this.props.keys[0].chargeOrderNo == null) {
            message.error('非代缴员工无法退还')
            return
        }

        axios.post(APIV1 + '/company/companyUser/remanCompanyuser', {
            appKey,
            data: {
                "city": this.props.keys[0].city,
                "companyId": this.props.keys[0].companyId,
                "companyUserId": this.props.keys[0].userID,
                "chargeOrderNo": this.props.keys[0].chargeOrderNo,
                "province": this.props.keys[0].province
            },
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                message.success("归还押金成功")
                this.setState({ modal4Visible: false })
                this.props.query(this.getQueryData());
                this.props.deleteRows();
            } else {
                message.error(res.data.message)
            }
        })
    }
    depositPay = () => {
        axios.post(APIV1 + '/company/companyUser/payuserWallet', {
            appKey,
            data: {
                "city": this.props.keys[0].city,
                "companyId": this.props.keys[0].companyId,
                "companyUserId": this.props.keys[0].userID,
                "province": this.props.keys[0].province
            },
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                message.success("代缴押金成功")
                this.setState({ modal3Visible: false })
                this.props.query(this.getQueryData());
                this.props.deleteRows();
            } else {
                message.error(res.data.message)
            }
        })
    }

    deletePerson = () => {
        const { modal2Visible } = this.state
        const { keys, query, deleteRows } = this.props
        let url, queryData;
        if (modal2Visible === 1) {
            url = "/company/companyUser/delete"
            queryData = {
                "city": keys[0].city,
                "companyId": keys[0].companyId,
                "companyUserId": keys[0].userID,
                "province": keys[0].province
            }
        } else if (modal2Visible === 2) {
            queryData = []
            url = "/company/companyUser/retreat"
            keys.forEach((item, index) => {
                queryData.push(item.userID)
            })
        }
        axios.post(APIV1 + url, {
            appKey,
            data: queryData,
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                message.success(modal2Visible === 2 ? "退租成功" : "删除员工成功")
                this.setState({ modal2Visible: 0 })
                query(this.getQueryData());
                deleteRows();
            } else {
                message.error(res.data.message)
            }
        })
    }

    addEmployee = () => {
        const { key3, keyWord1, keyWord2 } = this.state
        let reg = /^(13[0-9]|14[5-9]|15[012356789]|166|17[0-8]|18[0-9]|19[8-9])[0-9]{8}$/
        if (key3 === "userMobile" && !reg.test(keyWord1)) {
            message.warning('请选择正确的手机号');
            return
        }
        axios.post(APIV1 + '/company/companyUser/add', {
            appKey,
            data: {
                //"companyId": 0,
                [key3]: keyWord1,
                remark: keyWord2,
                // companyUserId:12164
            },
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                message.success("添加员工成功")
                this.setState({ keyWord1: '', keyWord2: '', modalVisible: false })
                this.props.query(this.getQueryData());
                this.props.deleteRows();
            } else {
                message.error(res.data.message)
            }
        })

    }

    render() {
        const { key1, key2, key3, keyWord, keyWord1, keyWord2, dateRange, modalVisible, modal2Visible, modal3Visible, modal4Visible, modal5Visible, modal6Visible } = this.state;
        const { keys, exportTitle, tableDisplay, form: { getFieldDecorator } } = this.props;

        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key1} onChange={this.keyChange1}>
                        {options1.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                    </Select>
                    <Input
                        onPressEnter={this.search}
                        placeholder={'输入关键字'}
                        style={styles.input}
                        value={keyWord}
                        onChange={this.change2}
                    />

                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <Select style={styles.select} value={key2} onChange={this.keyChange2}>
                        {options2.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                    </Select>
                    <div style={styles.s}>
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={this.search}
                            icon="search"
                            className="search"
                        >搜索</Button>
                        <Button onClick={this.reset} icon="sync">重置</Button>
                    </div>
                </div>
                <div>
                    <h3 style={styles.tie}>企业员工列表</h3>
                    <div style={styles.bv}>
                        {/*<Export*/}
                        {/*tableDisplay={tableDisplay}*/}
                        {/*columns={columns}*/}
                        {/*title={exportTitle}*/}
                        {/*queryData={this.getQueryData()}*/}
                        {/*ids={keys}*/}
                        {/*/>*/}
                        {
                            window.location.href.indexOf('/employeeList') != -1 ? <Button onClick={this.openModal} icon="plus" className="opt-but">添加员工</Button> : null
                        }
                        {
                            window.location.href.indexOf('/employeeList') != -1 ? <Button onClick={this.closeModal} icon="minus" className="opt-but">剔除员工</Button> : null
                        }
                        {
                            window.location.href.indexOf('/employeeList') != -1 ? <Button onClick={this.payModal} icon="minus" className="opt-but">归还押金</Button> : null
                        }
                        {
                            window.location.href.indexOf('/employeeList') != -1 ? <Button onClick={this.retreat} icon="minus" className="opt-but">员工退租</Button> : null
                        }
                        {
                            window.location.href.indexOf('/employeeList') != -1 ? <Button onClick={this.backModal} icon="plus" className="opt-but">代缴押金</Button> : null
                        }
                        {
                            window.location.href.indexOf('/employeeList') != -1 ? <Button onClick={this.rentModal} icon="plus" className="opt-but">代缴租金</Button> : null
                        }



                        {/*<Pc url={api.movein}>*/}
                        {/*<Button onClick={this.openModal} icon="plus" className="opt-but">移入黑名单</Button>*/}
                        {/*</Pc>*/}
                    </div>
                </div>
                <Modal
                    title="添加员工"
                    visible={modalVisible} style={{ textAlign: 'center' }}
                    onOk={this.addEmployee}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    <div>
                        <Select style={styles.select} value={key3} onChange={this.keyChange3}>
                            {options3.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                        </Select>
                        <Input
                            placeholder={'请输入信息'}
                            style={styles.input}
                            value={keyWord1}
                            onChange={this.change}
                        />
                    </div>
                    <div style={styles.rd}>
                        <span style={{ ...styles.select, ...styles.remarkTitle }}>备注:</span>
                        <TextArea
                            rows={4}
                            placeholder={'请输入需要备注的信息'}
                            style={{ ...styles.input, ...styles.remarkInput }}
                            value={keyWord2}
                            onChange={this.changeRemark}
                        />
                    </div>
                </Modal>
                {
                    modal2Visible ?
                        <Modal
                            title={modal2Visible === 2 ? "员工退租" : "删除员工"}
                            visible={modal2Visible} style={{ textAlign: 'center' }}
                            onOk={this.deletePerson}
                            onCancel={() => this.setState({ modal2Visible: 0 })}
                        >
                            {
                                this.props.keys ? <p>{`是否${modal2Visible === 2 ? "给员工退租" : "删除员工"}：`}{
                                    modal2Visible === 2 ? this.props.keys.map((item, index) => {
                                        return <span style={{ paddingRight: "10px" }}>{item.nickName}</span>
                                    }) : this.props.keys.length >= 1 ? this.props.keys[0].nickName : null
                                }</p> : null
                            }
                            {
                                modal2Visible === 1 ?
                                    <p style={{ color: '#ff0000' }}>删除员工将不再退还押金，如需退还押金，请先单独操作员工退押金。</p>
                                    :
                                    <div style={{ color: "#f00", textAlign: "left", marginTop: "10px" }}>
                                        <p>1. 月卡代缴, 押金自费: 退款: 10天内归还电池可退; 按12元/天计算;</p>
                                        <p>2. 月卡代缴, 押金代缴: 退款: 10天内归还电池可退; 按12元/天计算(最高计费299元);</p>
                                    </div>
                            }
                        </Modal>
                        : null
                }
                <Modal
                    title="押金归还"
                    visible={modal4Visible} style={{ textAlign: 'center' }}
                    onOk={this.depositPay2}
                    onCancel={() => this.setState({ modal4Visible: false })}
                >
                    {
                        this.props.keys ? <p>押金归还确认 :{this.props.keys.length >= 1 ? this.props.keys[0].nickName : null}</p> : null
                    }
                </Modal>
                <Modal
                    title="押金代缴"
                    visible={modal3Visible} style={{ textAlign: 'center' }}
                    onOk={this.depositPay}
                    onCancel={() => this.setState({ modal3Visible: false })}
                >
                    {
                        this.props.keys ? <p>押金代缴确认 :{this.props.keys.length >= 1 ? this.props.keys[0].nickName : null}</p> : null
                    }
                </Modal>

                <Modal
                    title="租金代缴"
                    visible={modal5Visible}
                    onOk={this.rentPay}
                    confirmLoading={false}
                    onCancel={() => this.setState({ modal5Visible: false })}
                >
                    <Form horizontal onSubmit={this.okHandler}>
                        <Form.Item
                            {...formItemLayout}
                            label="类型"
                        >
                            {
                                getFieldDecorator('type', {
                                    initialValue: '',
                                    rules: [
                                        { required: true, message: "请选择支付余额类型" }
                                    ]
                                })(
                                    <Select style={styles.select} style={{ width: "200px", textAlign: "left" }}>
                                        <Option value="">请选择支付余额类型</Option>
                                        <Option value={1}>可退余额</Option>
                                        <Option value={2}>不可退余额</Option>
                                    </Select>
                                )
                            }
                        </Form.Item>
                    </Form>
                </Modal>

            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
