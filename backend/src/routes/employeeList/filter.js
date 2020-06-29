import React, { Component } from 'react'
import { Button, Input, Modal, Select, message, Form, Row, Col } from 'antd'
import axios from 'axios'
import { config } from '../../configs'

const { appKey } = config
import { getVersion } from '../../utils/request'

const { TextArea } = Input
import FillterComponent from "@/components/pages/FillterComponent"

let APIV1 = ''
if (process.env.NODE_ENV !== 'production') {
    APIV1 = '/api/v1'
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
        paddingLeft: '10px'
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
        width: "5em"
    },
    remarkInput: {
        display: "inline-block",
        width: "15em"
    }
}

const formItemLayout = {
    labelCol: {
        span: 8
    },
    wrapperCol: {
        span: 12
    }
}

export const options1 = [
    { name: '员工昵称', value: 'nickname' },
    { name: '员工电话', value: 'mobile' },
    { name: '员工ID', value: 'userId' },
    { name: '备注', value: 'remark' }
]

export const options2 = [
    { name: '所有员工', value: '' },
    { name: '无押金', value: 0 },
    { name: '自费', value: 1 },
    { name: '押金代缴', value: 2 },
    { name: '延缴押金', value: 3 }
]

export const options3 = [
    { name: '员工ID', value: 'userId' },
    { name: '手机号', value: 'userMobile' }
]

@Form.create()
class Filter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'nickname',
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
            modalLoading: false,
            delayModalVisible: false
        }
    }

    delete = () => {
        const { keys } = this.props
        this.setState({ modalVisible: false })
        this.props.delete(keys)
    }
    closeModal = () => {

        const { keys } = this.props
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
    preDeleteModal = () => {

        const { keys } = this.props
        if (keys && keys.length) {
            if (keys.length == 1) {
                this.setState({ modal2Visible: 3 })
            } else {
                message.warning('请选择单个用户')
            }
        } else {
            message.warning('请选择要预剔除的用户')
        }
    }
    payModal = () => {
        const { keys } = this.props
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
        const { keys } = this.props
        if (keys && keys.length) {
            this.setState({ modal2Visible: 2 })
        } else {
            message.warning('请选择要退租的员工')
        }
    }
    delayModal = () => {
        this.setState({delayModalVisible: true})
    }
    setDelayDeposit = () => {
        const { userID, province, city } = this.props.keys[0]
        axios.post(APIV1 + '/company/companyUser/delayDeposit', {
            appKey,
            data: {
                companyUserId: userID, province, city
            },
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then(res => {
            if (res.data.code === '200') {
                message.success("设为延押成功")
                this.setState({delayModalVisible: false})
                this.search(1)
            } else {
                message.error(res.data.message)
            }
        })
    }
    rentModal = () => {
        const { keys } = this.props
        const _this = this
        if (keys && keys.length) {
            if (keys.length == 1) {
                Modal.confirm({
                    title: '代缴租金',
                    content: <p>租金代缴确认 :{this.props.keys.length >= 1 ? this.props.keys[0].nickName : null}</p>,
                    onOk() {
                        _this.setState({ modal5Visible: true })
                    },
                    onCancel() {
                    }
                })
            } else {
                message.warning('请选择单个用户')
            }
        } else {
            message.warning('请选择要代缴的用户')
        }
    }
    backModal = () => {
        const { keys } = this.props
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
    change = e => {
        this.setState({ keyWord1: e.target.value })
    }
    changeRemark = e => {
        this.setState({ keyWord2: e.target.value })
    }
    keyChange3 = key => {
        this.setState({ key3: key })
    }

    rentPay = () => {
        this.setState({ modalLoading: true })
        const { form: { validateFields } } = this.props
        validateFields((err, values) => {
            if (err) {
                this.setState({ modalLoading: false })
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
                    this.search(1)
                    this.props.deleteRows()
                } else {
                    message.error(res.data.message)
                }
                this.setState({ modalLoading: false })
            })
        })
    }

    search = (reload) => {
        this.fillterComponentRef && this.fillterComponentRef.search(reload)
    }

    depositPay2 = () => {
        if (this.props.keys[0].chargeOrderNo == '' || this.props.keys[0].chargeOrderNo == null) {
            message.error('非代缴员工无法退还')
            return
        }
        this.setState({ modalLoading: true })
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
                this.search(1)
                this.props.deleteRows()
            } else {
                message.error(res.data.message)
            }
            this.setState({ modalLoading: false })
        })
    }
    depositPay = () => {
        this.setState({ modalLoading: true })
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
                this.search(1)
                this.props.deleteRows()
            } else {
                message.error(res.data.message)
            }
            this.setState({ modalLoading: false })
        })
    }

    deletePerson = () => {
        this.setState({ modalLoading: true })
        const { modal2Visible } = this.state
        const { keys, query, deleteRows } = this.props
        let url, queryData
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
        } else if (modal2Visible === 3) {
            url = "/company/companyUser/preDelete"
            queryData = {
                "companyUserId": keys[0].userID
            }
        }
        axios.post(APIV1 + url, {
            appKey,
            data: queryData,
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                message.success(modal2Visible === 2 ? "退租成功" : modal2Visible === 3 ? "预剔除员工操作成功" : "删除员工成功")
                this.setState({ modal2Visible: 0 })
                this.search(1)
                deleteRows()
            } else {
                message.error(res.data.message)
            }
            this.setState({ modalLoading: false })
        })
    }

    addEmployee = () => {
        this.setState({ modalLoading: true })
        const { key3, keyWord1, keyWord2 } = this.state
        let reg = /^(13[0-9]|14[5-9]|15[012356789]|166|17[0-8]|18[0-9]|19[8-9])[0-9]{8}$/
        if (!keyWord1) {
            message.warning('请填写内容')
            this.setState({ modalLoading: false })
            return
        }
        if (key3 === "userMobile" && !reg.test(keyWord1)) {
            message.warning('请选择正确的手机号')
            this.setState({ modalLoading: false })
            return
        }
        axios.post(APIV1 + '/company/companyUser/add', {
            appKey,
            data: {
                //"companyId": 0,
                [key3]: keyWord1,
                remark: keyWord2
                // companyUserId:12164
            },
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                message.success("添加员工成功")
                this.setState({ keyWord1: '', keyWord2: '', modalVisible: false })
                this.search(1)
                this.props.deleteRows()
            } else {
                message.error(res.data.message)
            }
            this.setState({ modalLoading: false })
        })

    }

    render() {
        const { key, key2, key3, modalLoading, keyWord1, keyWord2, dateRange, modalVisible, modal2Visible, modal3Visible, modal4Visible, modal5Visible, modal6Visible, delayModalVisible } = this.state
        const { keys, exportTitle, tableDisplay, form: { getFieldDecorator }, showDelayDeposit } = this.props

        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options: options1,
                        key
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "begin",
                        endParamName: "end"
                    }}
                    workStatusList={[
                        {
                            key: "status",
                            options: options2,
                            initKey: ""
                        }
                    ]}
                />
                <div>
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button onClick={this.openModal} icon="plus" className="opt-but">添加员工</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button onClick={this.closeModal} icon="minus" className="opt-but">剔除员工</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button
                                onClick={this.preDeleteModal}
                                icon="minus"
                                className="opt-but"
                                title="当标记为预剔除的骑手归还电池后，结束业务（换电时只还不借）。并返还代缴费用的剩余部分到企业账号余额，同时生成预剔除回款的流水记录"
                            >预剔除员工</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button onClick={this.payModal} icon="minus" className="opt-but">归还押金</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button onClick={this.retreat} icon="minus" className="opt-but">员工退租</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button onClick={this.backModal} icon="plus" className="opt-but">代缴押金</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 ?
                            <Button onClick={this.rentModal} icon="plus" className="opt-but">代缴租金</Button> : null
                    }
                    {
                        window.location.href.indexOf('/employeeList') != -1 && showDelayDeposit?
                            <Button onClick={this.delayModal} icon="plus" className="opt-but">设为延押</Button> : null
                    }


                    {/*<Pc url={api.movein}>*/}
                    {/*<Button onClick={this.openModal} icon="plus" className="opt-but">移入黑名单</Button>*/}
                    {/*</Pc>*/}
                </div>
                <Modal
                    title="添加员工"
                    visible={modalVisible} style={{ textAlign: 'center' }}
                    onOk={this.addEmployee}
                    confirmLoading={modalLoading}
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
                            title={modal2Visible === 2 ? "员工退租" : modal2Visible === 3 ? "预剔除员工" : "删除员工"}
                            visible={modal2Visible} style={{ textAlign: 'center' }}
                            onOk={this.deletePerson}
                            confirmLoading={modalLoading}
                            onCancel={() => this.setState({ modal2Visible: 0 })}
                        >
                            {
                                this.props.keys ?
                                    <p>{`是否${modal2Visible === 2 ? "给员工退租" : modal2Visible === 3 ? "预剔除员工" : "删除员工"}：`}{
                                        modal2Visible === 2 ? this.props.keys.map((item, index) => {
                                            return <span style={{ paddingRight: "10px" }}>{item.nickName}</span>
                                        }) : this.props.keys.length >= 1 ? this.props.keys[0].nickName : null
                                    }</p> : null
                            }
                            {
                                modal2Visible === 1 ?
                                    <p style={{ color: '#ff0000' }}>删除员工将不再退还押金，如需退还押金，请先单独操作员工退押金。</p>
                                    :
                                    modal2Visible === 3 ?
                                        <p style={{ textAlign: "left", color: '#ff0000' }}>
                                            当标记为预剔除的骑手归还电池后，结束业务（换电时只还不借）。并返还代缴费用的剩余部分到企业账号余额，同时生成预剔除回款的流水记录。
                                        </p>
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
                    confirmLoading={modalLoading}
                    onCancel={() => this.setState({ modal4Visible: false })}
                >
                    {
                        this.props.keys ?
                            <p>押金归还确认 :{this.props.keys.length >= 1 ? this.props.keys[0].nickName : null}</p> : null
                    }
                </Modal>
                <Modal
                    title="押金代缴"
                    visible={modal3Visible} style={{ textAlign: 'center' }}
                    onOk={this.depositPay}
                    confirmLoading={modalLoading}
                    onCancel={() => this.setState({ modal3Visible: false })}
                >
                    {
                        this.props.keys ?
                            <p>押金代缴确认 :{this.props.keys.length >= 1 ? this.props.keys[0].nickName : null}</p> : null
                    }
                </Modal>

                <Modal
                    title="租金代缴"
                    visible={modal5Visible}
                    onOk={this.rentPay}
                    confirmLoading={modalLoading}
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
                                        <Option value={1}>余额</Option>
                                        <Option value={2}>不可退余额</Option>
                                    </Select>
                                )
                            }
                        </Form.Item>
                    </Form>
                </Modal>
                <Modal
                    title="设为延押"
                    visible={delayModalVisible} style={{ textAlign: 'center' }}
                    onOk={this.setDelayDeposit}
                    confirmLoading={modalLoading}
                    onCancel={() => this.setState({ delayModalVisible: false })}
                >
                    <p>您确定要将{this.props.keys && this.props.keys.length ? this.props.keys[0].nickName : ''}设定为{this.props.delayCycle}天延押用户吗？</p>
                </Modal>
            </div>
        )
    }
}

Filter.propTypes = {}

export default Filter
