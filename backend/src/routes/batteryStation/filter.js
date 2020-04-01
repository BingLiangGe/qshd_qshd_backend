import React, { Component } from 'react'
import { Button, Input, Select, Modal, message, Form, Row, Col } from 'antd'
import Export from '../../components/export'
import ImportPage from './importModal'
import { columns } from './table'
import AreaSelect from '../../components/areaSelect'
import services, { api } from '../../services/batteryStation'
import { isSuccess } from '../../configs/error'
import Pc from "../../components/permissionControl"
import "./detailGrid.less"
import ExportMultiple from "../../components/ExportMultiple"
import ExportItem from "./exportItem"
import FilterBottons from "@/components/FilterBottons"

const { confirm } = Modal

const styles = {
    main: {
        margin: '1em 0'
    },
    select: {
        width: '10em'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
    ld: {
        float: 'right',
        padding: '1em',
        paddingBottom: "0"
    },
    searchBox: {
        padding: '10px',
        borderRadius: '6px',
        paddingBottom: "0"
    },
    rightBorder: {
        display: "inline-block",
        marginRight: "1em",
        padding: "0 1em",
        borderRight: "inset",
        marginBottom: "1em"
    },
    marginLeft: {
        marginLeft: "10px"
    },
    marginBottom1em: {
        marginBottom: "1em"
    }
}

export const options = [
    { name: '站点名称', value: 'name' },
    { name: '柜门数量', value: 'doors' },
    { name: 'MAC', value: 'mac' },
    { name: '版本号', value: 'version' },
    { name: '电量阈值小于', value: 'lessThanBorrowBarValue' },
    { name: '电量阈值大于', value: 'moreThanBorrowBarValue' }
]

export const onlineStatus = [
    { name: '在线状态', value: '' },
    { name: '在线', value: 1 },
    { name: '离线', value: 2 }
]

export const versionStatus = [
    { name: '全部版本柜子', value: '' },
    { name: '一代柜子', value: "one" },
    { name: '二代柜子', value: "two" }
]

export const deviceStatus = [
    { name: '重启类型', value: '' },
    { name: '重启程序', value: 1 },
    { name: '重启系统', value: 2 },
    { name: '断电重启', value: 3 },
    { name: '断电', value: 4 },
    { name: '重启网络', value: 5 }
]

export const childrenHandle = (values, item) => {
    if (values.waitTimeMin > values.wartTimeMax || (values.waitTimeMin !== undefined && values.wartTimeMax === undefined)) {
        const newWaitTimeMin = values.waitTimeMin
        values.waitTimeMin = values.wartTimeMax
        values.wartTimeMax = newWaitTimeMin
    }
    if (item.childrenProps.type === 1) {
        if (values.waitCountMin > values.waitCountMax || (values.waitCountMin !== undefined && values.waitCountMax === undefined)) {
            const newWaitCountMin = values.waitCountMin
            values.waitCountMin = values.waitCountMax
            values.waitCountMax = newWaitCountMin
        }
    }
    if (values.time) {
        values.startTime = values.time[0] ? values.time[0].format('YYYY-MM-DD HH:mm:ss') : ''
        values.endTime = values.time[1] ? values.time[1].format('YYYY-MM-DD HH:mm:ss') : ''
    }
    return values
}

export const exportList = [

    {
        columns: [
            {
                title: '站点名称',
                dataIndex: 'name',
                key: 'name'
            },
            {
                title: '柜子sno',
                dataIndex: 'sno',
                key: 'sno'
            },
            {
                title: '不可借电开始时间',
                dataIndex: 'startTime',
                key: 'startTime'
            },
            {
                title: '不可借电结束时间',
                dataIndex: 'endTime',
                key: 'endTime'
            },
            {
                title: '间隔时长',
                dataIndex: 'intervalLengthStr',
                key: 'intervalLengthStr'
            }
        ],
        btnName: "导出用户时长记录",
        exportTitle: "userDurationRecordExport",
        QueryData: {},
        children: ExportItem,
        childrenProps: { type: 0 },
        childrenHandle: childrenHandle
    },
    {
        columns: [
            {
                title: '站点名称',
                dataIndex: 'name',
                key: 'name'
            },
            {
                title: '柜子sno',
                dataIndex: 'sno',
                key: 'sno'
            },
            {
                title: '柜子被等待次数',
                dataIndex: 'countTotal',
                key: 'countTotal'
            }
        ],
        btnName: "导出用户时长统计数据",
        exportTitle: "userDurationStatisticsExport",
        QueryData: {},
        children: ExportItem,
        childrenProps: { type: 1 },
        childrenHandle: childrenHandle
    }
]

@Form.create()
class Filter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'name',
            onlineStatusKey: '',
            versionStatusKey: '',
            deviceStatusKey: '',
            keyWord: '',
            searchIccidLoading: false, //查询iccid按钮loading
            sendSyncUtcLoading: false, //同步时间按钮loading
            cabinetBorrowValueFlag: false, //下发电池电量阈值弹窗开关
            borrowRange: "75-95" //电量阈值范围
        }
    }

    getQueryData(reload) {
        const { key, keyWord, onlineStatusKey, versionStatusKey } = this.state
        const labels = this.area ? this.area.getValue() : []
        const [province, city, area] = labels
        return {
            search: key,
            keyword: keyWord,
            status: onlineStatusKey,
            oneOrTwoVersion: versionStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            province, city, area
        }
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })
    }

    //柜子密码输入
    changePassword = e => {
        let val = e.target.value
        val = val.replace(/[^0-9a-zA-Z]/ig, "")
        if (val.length > 8) {
            val = val.substr(0, 8)
        }
        this.setState({ pwdkeyWord: val })
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' })
    }

    onlineStatusKeyChange = key => {
        this.setState({ onlineStatusKey: key })
    }

    versionStatusKeyChange = key => {
        this.setState({ versionStatusKey: key })
    }

    deviceStatusKeyChange = key => {
        this.setState({ deviceStatusKey: key })
    }

    search = (reload) => {
        // 收集参数，调用上层
        this.props.query(this.getQueryData(reload))
    }

    showDelete = () => {
        const keys = this.props.keys
        if (!keys || !keys.length) {
            message.warning('请选择要删除的设备')
            return
        }
        this.setState({ modalVisible: true })
    }

    delete = () => {
        this.setState({ modalVisible: false })
        this.props.dispatch({
            type: 'batteryStation/delete',
            payload: this.props.keys
        })
    }

    //2018-8-29 fzr 下发柜子密码
    sendPwdAll = async () => {
        const pwds = this.state.pwdkeyWord
        if (!pwds || !pwds.length) {
            message.warning('请输入要设置的柜子密码')
            return
        }
        if (pwds.length > 8 || pwds.length < 6) {
            message.warning('请设置6-8位长度的密码')
            return
        }
        const res = await services.sendPassword({ all: true, password: pwds })
        if (isSuccess(res)) {
            message.success('全部下发柜子密码成功')
        }
    }

    sendPwd = async () => {
        const keys = this.props.keys
        const pwds = this.state.pwdkeyWord
        if (!keys || !keys.length) {
            message.warning('请选择要下发柜子密码的站点')
            return
        }
        if (!pwds || !pwds.length) {
            message.warning('请输入要设置的柜子密码')
            return
        }
        if (pwds.length > 8 || pwds < 6) {
            message.warning('请设置6-8位长度的密码')
            return
        }
        const res = await services.sendPassword({
            all: false, snos: keys, password: pwds
        })
        if (isSuccess(res)) {
            message.success('下发柜子密码成功')
            this.props.dispatch({
                type: 'batteryStation/set',
                payload: { selectedRowKeys: [] }
            })
        }
    }

    sendAll = async () => {
        const res = await services.sendQrcode({ all: true })
        if (isSuccess(res)) {
            message.success('全部下发二维码成功')
        }
    }

    showBorrow = (type) => {
        const { keys, batteryStation: { list } } = this.props
        let obj = { msg: null, Item: null, type }
        if (type === 2) {
            if (!keys || !keys.length) {
                message.warning('请选择要下发电池电量的站点')
                return
            }
            let msg = []
            let Item = []
            list.forEach(RItem => {
                keys.forEach(LItem => {
                    if (RItem.sno === LItem) {
                        msg.push(RItem.mac)
                        Item.push(RItem)
                    }
                })
            })
            obj = { ...obj, msg, Item }
        }
        this.setState({ cabinetBorrowValueFlag: obj })
    }

    cabinetBorrowValue = async () => {
        const { cabinetBorrowValueFlag } = this.state
        const { dispatch, form: { validateFieldsAndScroll }, keys } = this.props
        validateFieldsAndScroll((err, values) => {
            if (err) {
                return
            }
            new Promise((resolve) => {
                let obj = {
                    cabinetOutBatteryParam: {
                        cfg_type: "set_br_ele",
                        value: values.borrowValue
                    }
                }
                if (cabinetBorrowValueFlag.type === 2) {
                    obj.cabinetMacList = cabinetBorrowValueFlag.msg
                }
                dispatch({
                    type: cabinetBorrowValueFlag.type === 1 ? "batteryStation/setAllcabinetBorrowValue" : "batteryStation/cabinetBorrowValue",
                    payload: obj,
                    resolve
                })
            }).then(res => {
                if (isSuccess(res)) {
                    this.setState({ cabinetBorrowValueFlag: false })
                    message.success(`${cabinetBorrowValueFlag.type === 1 ? "全部" : ""}下发电池电量阈值成功`)
                    this.search(1)
                }
            })
        })
    }

    sendCode = async () => {
        const keys = this.props.keys
        if (!keys || !keys.length) {
            message.warning('请选择要下发二维码的站点')
            return
        }
        const res = await services.sendQrcode({
            all: false, snos: keys
        })
        if (isSuccess(res)) {
            message.success('下发二维码成功')
            this.props.dispatch({
                type: 'batteryStation/set',
                payload: { selectedRowKeys: [] }
            })
        }
    }

    rebootDevice = async () => {
        const keys = this.props.keys
        const deviceStatusKey = this.state.deviceStatusKey
        if (!keys || !keys.length) {
            message.warning('请选择要重启的柜子')
            return
        }
        if (!deviceStatusKey) {
            message.warning('请选择要重启的类型')
            return
        }
        confirm({
            title: <div>确定要给该柜子
                {<b style={{ color: "#f00" }}> {deviceStatus.filter(_ => _.value === deviceStatusKey)[0].name} </b>}
                吗?</div>,
            content: null,
            okText: "确定",
            okType: 'danger',
            okButtonProps: {
                disabled: true
            },
            cancelText: "取消",
            onOk: async () => {
                const res = await services.rebootDevice({
                    all: false, snos: keys, level: deviceStatusKey
                })
                if (isSuccess(res)) {
                    message.success('柜子重启成功')
                    this.props.dispatch({
                        type: 'batteryStation/set',
                        payload: { selectedRowKeys: [] }
                    })
                    this.search(1)
                }
            },
            onCancel() {

            }
        })

    }

    searchIccid = async () => {
        const { keys, batteryStation: { list } } = this.props
        if (!keys || !keys.length) {
            message.warning('请选择需要查询ICCid的柜子')
            return
        }
        this.setState({ searchIccidLoading: true })
        let cabinetMac = []
        let onlineStatusFlag = false
        list.forEach(RItem => {
            keys.forEach(CItem => {
                if (RItem.sno === CItem) {
                    cabinetMac.push(RItem.mac)
                    if (RItem.onlineStatus !== 1) {
                        onlineStatusFlag = true
                        return false
                    }
                }
            })

        })
        if (onlineStatusFlag) {
            message.warning("只能查询在线状态下的柜子, 请不要勾选非在线状态的柜子!")
            this.setState({ searchIccidLoading: false })
            return
        }
        const res = await services.searchIccid({
            cabinetMac
        })
        if (isSuccess(res)) {
            message.success('Iccid查询成功')
            this.props.dispatch({
                type: 'batteryStation/set',
                payload: { selectedRowKeys: [] }
            })
            this.search(1)
        }
        this.setState({ searchIccidLoading: false })
    }

    sendSyncUtc = async () => {
        const { keys, batteryStation: { list } } = this.props
        if (!keys || !keys.length) {
            message.warning('请选择需要同步时间的柜子')
            return
        }
        this.setState({ sendSyncUtcLoading: true })
        let cabinetSnoList = []
        let onlineStatusFlag = false
        list.forEach(RItem => {
            keys.forEach(CItem => {
                if (RItem.sno === CItem) {
                    cabinetSnoList.push(RItem.sno)
                    if (RItem.onlineStatus !== 1) {
                        onlineStatusFlag = true
                        return false
                    }
                }
            })

        })
        if (onlineStatusFlag) {
            message.warning("只能查询在线状态下的柜子, 请不要勾选非在线状态的柜子!")
            this.setState({ sendSyncUtcLoading: false })
            return
        }
        const res = await services.sendSyncUtc({
            cabinetSnoList
        })
        if (isSuccess(res)) {
            message.success('同步时间成功')
            this.props.dispatch({
                type: 'batteryStation/set',
                payload: { selectedRowKeys: [] }
            })
            this.search(1)
        }
        this.setState({ sendSyncUtcLoading: false })
    }

    reset = () => {
        // 清理参数，调用上层
        this.area.setValue([], '', () => {
            this.setState({
                key: 'name',
                keyWord: '',
                onlineStatusKey: '',
                versionStatusKey: ''
            }, this.search)
        })
    }

    onCancel = (e) => {
        this.setState({ importVisible: false })
        if (e) this.search()
    }

    handleBorrowValue = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "")
        val = val.replace(/[^0-9]/g, "")
        if (val > 95) {
            val = "95"
        }
        let ItemVal = {
            value: val,
            errors: null
        }
        if (val < 75) {
            ItemVal = {
                value: val,
                errors: [new Error(`阈值范围: ${this.state.borrowRange}`)]
            }
            callback(`阈值范围: ${this.state.borrowRange}`)
        }
        const field = rule.field
        this.props.form.setFields({ [field]: ItemVal })
        callback()
    }

    render() {
        const { key, onlineStatusKey, versionStatusKey, deviceStatusKey, keyWord, importVisible, modalVisible, pwdkeyWord, searchIccidLoading, sendSyncUtcLoading, cabinetBorrowValueFlag } = this.state
        const { keys, exportTitle, batteryStation: { tableDisplay }, dispatch, loading, form: { getFieldDecorator } } = this.props
        return (
            <div style={styles.main}>
                <Row style={styles.searchBox}>
                    <Col xs={24} sm={24} md={24} lg={16} style={styles.marginBottom1em}>
                        <Row>
                            <Col xs={24} sm={8} md={8} lg={8}>
                                <Select style={{ ...styles.marginBottom1em, ...styles.select }} value={key}
                                        onChange={this.keyChange}>
                                    {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                                <Input placeholder="输入关键字" style={{ ...styles.input, ...styles.but }} value={keyWord}
                                       onChange={this.change}/>
                            </Col>
                            <Col xs={24} sm={8} md={8} lg={8} style={styles.marginBottom1em}>
                                <Row type="flex" gutter={10}>
                                    <Col><Select style={{ width: "80px" }} value={onlineStatusKey}
                                                 onChange={this.onlineStatusKeyChange}>
                                        {onlineStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                                    </Select></Col>
                                    <Col>
                                        <AreaSelect ref={d => this.area = d} placeholder="选择地区"/>
                                    </Col>
                                </Row>
                            </Col>
                            <Col xs={24} sm={8} md={8} lg={8} style={styles.marginBottom1em}>
                                <Row type="flex" gutter={10}>
                                    <Col>
                                        <Select style={styles.input} value={versionStatusKey}
                                                onChange={this.versionStatusKeyChange}>
                                            {versionStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                                        </Select>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={8} style={{ ...styles.marginBottom1em, textAlign: "right" }}>
                        <FilterBottons search={this.search} reset={this.reset}/>
                    </Col>
                </Row>
                <div style={styles.rd}>
                    <Pc url={api.sendPassword}>
                        <span>
                            <Input placeholder="输入下发柜子密码" style={styles.input} value={pwdkeyWord}
                                   onChange={this.changePassword}/>
                            <Button icon="switcher" className="opt-but"
                                    onClick={this.sendPwdAll}>全部下发柜子密码</Button>
                            <Button icon="qrcode" className="opt-but" onClick={this.sendPwd}>下发柜子密码</Button>
                        </span>
                    </Pc>
                    <Pc url={api.sendQrcode}>
                        <span>
                            <Button icon="switcher" className="opt-but" onClick={this.sendAll}>全部下发二维码</Button>
                            <Button icon="qrcode" className="opt-but" onClick={this.sendCode}>下发二维码</Button>
                        </span>
                    </Pc>
                    <Pc url={api.importDevice}>
                        <Button icon="upload" className="opt-but" style={styles.but}
                                onClick={() => this.setState({ importVisible: true })}>导入</Button>
                    </Pc>

                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    />

                    <Pc url={api.deleteDevice}>
                        <Button icon="delete" className="opt-but" onClick={this.showDelete}>删除</Button>
                    </Pc>

                </div>
                <div className="clear"></div>
                <div style={styles.ld}>
                    <div style={{ ...styles.rightBorder, marginRight: 0 }}>
                        <Pc url={api.sendSyncUtc}>
                            <Button icon="sync" className="opt-but" loading={sendSyncUtcLoading}
                                    onClick={this.sendSyncUtc}>同步时间</Button>
                        </Pc>
                    </div>
                    <div style={{ ...styles.rightBorder, marginRight: "0", borderRight: "none" }}>
                        <Pc url={api.cabinetBorrowValue}>
                            <Button icon="switcher" className="opt-but"
                                    onClick={() => this.showBorrow(1)}>下发全部电池电量阈值</Button>
                        </Pc>
                    </div>
                    <div style={{ ...styles.rightBorder, marginRight: "0" }}>
                        <Pc url={api.cabinetBorrowValue}>
                            <Button icon="cloud-download-o" className="opt-but"
                                    onClick={() => this.showBorrow(2)}>下发电池电量阈值</Button>
                        </Pc>
                    </div>
                    <div style={styles.rightBorder}>
                        <Pc url={api.searchIccid}>
                            <Button icon="search" className="opt-but" loading={searchIccidLoading}
                                    onClick={this.searchIccid}>查询iccid</Button>
                        </Pc>
                    </div>
                    <div style={styles.rightBorder}>
                        <Pc url={api.rebootDevice}>
                            <div>
                                <Select value={deviceStatusKey} onChange={this.deviceStatusKeyChange}
                                        style={{ width: "100px" }}>
                                    {deviceStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                                <Button icon="sync" className="opt-but" style={styles.marginLeft}
                                        onClick={this.rebootDevice}>远程重启设备</Button>
                            </div>
                        </Pc>
                    </div>
                    <div style={styles.dr}>
                        <ExportMultiple exportList={exportList} btnName="导出用户时长"/>
                    </div>
                </div>
                <div className="clear"></div>
                <Modal
                    title="删除选中设备"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选择中的设备吗？
                </Modal>
                <ImportPage visible={importVisible} onCancel={this.onCancel} dispatch={dispatch}/>
                {
                    cabinetBorrowValueFlag &&
                    <Modal
                        title={`下发${cabinetBorrowValueFlag.type === 1 ? "全部" : ""}电池电量阈值`}
                        visible={cabinetBorrowValueFlag}
                        maskClosable={false}
                        onOk={this.cabinetBorrowValue}
                        confirmLoading={loading.effects[cabinetBorrowValueFlag.type === 1 ? "batteryStation/setAllcabinetBorrowValue" : "batteryStation/cabinetBorrowValue"]}
                        onCancel={() => this.setState({ cabinetBorrowValueFlag: false })}
                    >
                        <div>
                            {
                                cabinetBorrowValueFlag.type === 2 && <div>
                                    <p><b>下发站点: </b></p>
                                    <p style={{ paddingLeft: "20px" }}>
                                        {
                                            cabinetBorrowValueFlag.Item.map((item, index) =>
                                                <span>{item.name + (index < (keys.length - 1) ? ", " : "")}</span>)
                                        }
                                    </p>
                                </div>
                            }
                            <Form style={{ flex: '0 0 100%' }}>
                                <Form.Item label={<span>电量阈值(<span style={{ color: "#f00" }}> 默认91 </span>)</span>}>
                                    {getFieldDecorator('borrowValue', {
                                        rules: [
                                            {
                                                required: true,
                                                message: `请输入电量阈值, ${this.state.borrowRange}`,
                                                whitespace: true
                                            },
                                            { validator: this.handleBorrowValue }
                                        ]
                                    })(
                                        <Input placeholder={`请输入电量阈值, ${this.state.borrowRange}`}/>
                                    )}
                                </Form.Item>
                            </Form>
                        </div>
                    </Modal>
                }
            </div>
        )
    }
}

export default Filter
