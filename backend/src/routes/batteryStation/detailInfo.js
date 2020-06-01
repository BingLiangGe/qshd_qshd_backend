/**
 * 设备基本信息
 */
import React, { Component } from 'react'
import { Input, Card, Row, Col, Form, Switch, Table, Modal, Button, Tooltip, Icon, Spin } from 'antd'
import { getDeviceStatus, getOnlineStatus } from '../../utils/util'
import MapLocation from './mapLocation'
import { Link } from 'dva/router'
// import StreetSelect from '../../components/StreetSelect';
import StreetSelect from '../../components/areaSelect'
import { tableDecorator } from "../../components/tableDecorator"
import InputEnterTags from "../../components/InputEnterTags"
import { mobileExp } from "../../utils/regExp"
import _ from "lodash"
import Pc from '@/components/permissionControl'
import { api } from '../../services/batteryStation'


const styles = {
    detail: {
        width: '100%',
        minHeight: '380px',
        overflow: 'hidden',
        marginBottom: '20px'
    },
    rowContainer: {
        padding: '0 20px'
    },
    rowStyle: {
        paddingTop: '15px'
    },
    col: {
        marginTop: '1em'
    },
    p: {
        lineHeight: '28px'
    },
    label: {
        marginBottom: '5px',
        marginTop: '1.5em'
    },
    img: {
        width: '8em',
        height: '8em'
    },
    colStyle: {
        border: '1px solid #cccccc',
        padding: '0px',
        paddingBottom: '30px',
        marginBottom: '20px',
        marginRight: '15px'
    },
    tt: {
        backgroundColor: '#3a94d2',
        padding: '4px 8px'
    },
    ht: {
        display: 'inline-block',
        color: 'white'
    },
    ic: {
        float: 'right',
        color: 'white',
        marginTop: '4px',
        cursor: 'pointer'
    },
    it: {
        padding: '4px 8px'
    },
    container: {
        width: '100%',
        minHeight: '400px',
        padding: '1px',
        overflow: 'hidden'
    },
    tabs: {
        padding: '0 17px'
    },
    exclusiveCss: {
        marginTop: "10px"
    }
}

const columns = [
    {
        title: '柜门编号',
        dataIndex: 'doorNo',
        key: 'doorNo',
        render: t => t !== null ? t : "---"
    },
    {
        title: '柜门状态',
        dataIndex: 'cabinetDoorStatusDesc',
        key: 'cabinetDoorStatusDesc',
        render: t => t || "---"
    },
    {
        title: '是否有电池',
        dataIndex: 'existBar',
        key: 'existBar',
        render: t => t !== null ? t ? "有" : "没有" : "---"
    },
    {
        title: '电池条码',
        dataIndex: 'barSn',
        key: 'barSn',
        render: t => t || "---"
    },
    {
        title: '电池容量',
        dataIndex: 'barElectricity',
        key: 'barElectricity',
        render: t => t !== null ? t : "---"
    },
    {
        title: '电池温度',
        dataIndex: 'battery_chip_realtime_highest_temperature',
        key: 'battery_chip_realtime_highest_temperature',
        render: t => t !== null ? t : "---"
    },
    {
        title: '更新时间',
        dataIndex: 'utime',
        key: 'utime',
        render: t => t !== null ? t : "---"
    }
]

class DetailInfo extends Component {

    state = {
        detailData: {},
        queryData: {},
        modalVisible: false,
        exclusiveChecked: false,
        exclusiveValue: null
    }

    modalTableQeury = "batteryStation/lastDoorInfo"
    wifiQuery = "batteryStation/updateWifi"

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } })
        } else {
            this.setState({ queryData: newQueryData })
        }
    }

    componentDidMount() {
        const detailData = this.props.batteryStation.detailData
        this.changeExclusive(detailData)

        const { longitude, latitude, province, city, area, street } = detailData
        this.map ? this.map.setData({ value: [longitude, latitude], inputValue: '' }) : null
        // this.area ? this.area.setValue([province, city, area, street], "street") : null;
        this.area ? this.area.setValue([province, city, area], "street") : null
    }

    componentWillReceiveProps(nextProps) {
        const { detailData } = nextProps.batteryStation
        if (!_.isEqual(detailData, this.props.batteryStation.detailData)) {
            this.changeExclusive(detailData)
            const { longitude, latitude, province, city, area, street } = detailData
            this.map ? this.map.setData({ value: [longitude, latitude], inputValue: '' }) : null
            // this.area ? this.area.setValue([province, city, area, street], "street") : null;
            this.area ? this.area.setValue([province, city, area], "street") : null
        }
    }

    componentWillUnmount() {
        const { dispatch } = this.props
        this.setState({
            exclusiveChecked: false,
            exclusiveValue: null
        })
        dispatch({
            type: "batteryStation/set",
            payload: {
                detailData: {}
            }
        })
    }

    changeExclusive = (detailData) => {
        const exclusive = detailData.exclusive
        this.setState({ detailData, exclusiveChecked: exclusive })
        try {
            const { exclusiveValue } = this.state
            if (exclusive && !exclusiveValue) {
                const newExclusiveVal = exclusive.split(",")
                this.setState({ exclusiveValue: newExclusiveVal })
            }
        } catch (e) {
            console.log(e)
        }
    }

    changeDetailData = () => {
        const { detailData: { exclusive } } = this.state
        const newExclusive = exclusive ? exclusive.split(",") : []
        this.setState({ exclusiveValue: newExclusive })
        this.InputTags.setState({ tags: newExclusive })
    }

    getValue = () => {
        return [this.state.detailData, this.map.getValue(), this.area.getValue(), this.state.exclusiveChecked, this.state.exclusiveValue]
    }

    onInputChange = e => {
        const { target: { name, value } } = e
        const { detailData } = this.state
        this.setState({ detailData: { ...detailData, [name]: value } })
    }

    switchChange = (key, v) => {
        const { detailData } = this.state
        this.setState({ detailData: { ...detailData, [key]: v } })
    }

    updateWifi = (v) => {
        const { dispatch } = this.props
        const { detailData } = this.state
        dispatch({
            type: this.wifiQuery,
            payload: {
                mac: detailData.mac,
                type: !!v
            }
        })
    }

    renderItem(label, key, render) {
        const { detailData } = this.state
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                <p style={styles.p}>{
                    detailData ? render ? render(detailData[key], detailData) : (detailData[key] || "---") : ''
                }</p>
            </Col>
        )
    }

    renderClickItem = (label, key, render) => {
        const { detailData } = this.state
        const { dispatch } = this.props
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：<a onClick={() => {
                    this.setState({
                        modalVisible: true
                    })
                    dispatch({
                        type: this.modalTableQeury,
                        payload: detailData["mac"]
                    })
                }
                }>[ 快照 ]</a></p>
                <p style={styles.p}>
                    {
                        detailData ? render ? render(detailData[key], detailData) : (detailData[key] || "---") : ''
                    }
                </p>
            </Col>
        )
    }

    renderInput(label, value, key) {
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                {key ?
                    <Input
                        name={key}
                        value={value}
                        onChange={this.onInputChange}
                    /> : value
                }
            </Col>
        )
    }

    renderComponentItem(label, component) {
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>{label}：</p>
                {component}
            </Col>
        )
    }

    renderCustomItem(label, value, key) {
        const { exclusiveChecked, exclusiveValue } = this.state
        const { loading } = this.props
        const loadingFlag = loading.effects['batteryStation/detail']
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>
                    <Tooltip
                        title={
                            <div>
                                <p>专属企业的骑手既能使用专属柜子, 还能使用当前月卡绑定的城市柜子</p>
                                <hr style={{ margin: "5px 0", backgroundColor: "transparent" }}/>
                                <p>普通骑手无法使用该专属柜子</p>
                            </div>
                        }
                    >
                        <Icon type="question-circle-o"/>
                    </Tooltip>
                    <span style={{ marginLeft: "2px" }}>{label}：</span>
                    <Switch checkedChildren="开启" unCheckedChildren="关闭"
                            checked={exclusiveChecked}
                            onChange={(val) => {
                                this.setState({
                                    exclusiveChecked: val
                                })
                            }}/>
                </p>
                < div style={styles.exclusiveCss}>
                    {
                        exclusiveChecked &&
                        <InputEnterTags
                            ref={ref => this.InputTags = ref}
                            setTagsValue={(val) => {
                                this.setState({ exclusiveValue: val })
                            }}
                            tags={exclusiveValue}
                            placeholder="专属企业ID, 多个可回车或者按分号( ; )隔开"
                            regRules={this.mobileTagsReg}
                            submitValidor={this.submitValidor}
                            requestLoading={loadingFlag}
                        />
                    }
                </div>
            </Col>
        )
    }

    mobileTagsReg = (tar) => {
        return tar.replace(/(^\s*)|(\s*$)|(^\;)/ig, "")
    }
    submitValidor = (newVal) => {
        const reg = /^[0-9]{1,12}$/
        if (!reg.test(String(newVal))) {
            return false
        } else {
            return newVal
        }

    }

    parseServiceDetails = ({ discountType, giveList, promotionList }) => {
        if (discountType === 0) return '无优惠'
        if (discountType === 1) {
            let result = ''
            promotionList.forEach((obj) => {
                result += `${obj.fee}元/${obj.num}天；`
            })
            return result.substr(0, result.length - 1)
        }
        if (discountType === 2) {
            let result = ''
            giveList.forEach((obj) => {
                result += `满${obj.fullNum}天，赠送${obj.giveNum}天；`
            })
            return result.substr(0, result.length - 1)
        }
    }

    renderFeeStandard = () => {
        const { detailData } = this.state
        const { feeStandard } = detailData
        if (!feeStandard) {
            return (
                <Col span={8} style={styles.col}>
                    <p style={styles.label}>收费模式: </p>
                    <div>该地区暂无收费模式</div>
                </Col>
            )
        }
        return (
            <Col span={8} style={styles.col}>
                <p style={styles.label}>收费模式:</p>
                <div style={styles.colStyle}>
                    <div style={styles.tt}>
                        <h3 style={styles.ht}>{feeStandard.name}</h3>
                    </div>
                    <div style={styles.it}><span>基础单价：</span>{`${feeStandard.price}元/天`}</div>
                    <div style={styles.it}><span>押金金额：</span>{`￥${feeStandard.deposit}`}</div>
                    <div style={styles.it}><span>优惠信息：</span>{this.parseServiceDetails(feeStandard)}</div>
                </div>
            </Col>
        )
    }

    render() {
        const { detailData, modalVisible } = this.state
        const { name, address, remarks, sno, showInClient, settlementDay, onlineStatus, exclusive, wifiStatus } = detailData
        const { batteryStation: { lastDoorInfoList }, loading, dispatch, ...props } = this.props
        const wifiStatusFlag = loading.effects[this.wifiQuery]

        return (
            <div>
                <Spin spinning={!!wifiStatusFlag} tip="请求中...">
                    <Card title="基本信息" style={styles.detail}>
                        <div style={styles.rowContainer}>
                            <Form layout="vertical">
                                <Row gutter={16} style={styles.rowStyle}>
                                    {this.renderInput('站点名称', name, 'name')}
                                    {this.renderItem('柜门数量', 'doors')}
                                    {this.renderItem('剩余电池数量', 'batterys')}

                                    {this.renderComponentItem('站点经纬度', <MapLocation ref={d => this.map = d}/>)}
                                    {this.renderComponentItem('所属行政区', <StreetSelect
                                        ref={d => this.area = d}
                                        placeholder="请选择所属行政区"
                                    />)}
                                    {this.renderInput('详细地址', address, 'address')}

                                    {this.renderInput('备注', remarks, 'remarks')}

                                    {this.renderItem('机柜状态', 'workStatus', getDeviceStatus)}
                                    {this.renderItem('在线状态', 'onlineStatus', getOnlineStatus)}
                                    {this.renderComponentItem('是否展示在用户端', <Switch checkedChildren="是"
                                                                                  unCheckedChildren="否"
                                                                                  checked={showInClient}
                                                                                  onChange={(v) => this.switchChange("showInClient", v)}/>)}
                                    {this.renderItem('iccid', "iccid")}
                                    {this.renderItem('消防固件版本', "fireDeviceVer")}
                                    {this.renderItem('水泵固件版本', "pumpDeviceVersion")}
                                    {this.renderClickItem('离线时间', "offlineTime")}
                                    {this.renderItem('柜子负责人的用户名', "userName")}
                                    {this.renderItem('柜子负责人电话', "mobile")}
                                    {this.renderItem('下发电池电量阈值', "borrowBarValue")}
                                    {this.renderItem('设备日志', "mac", (mac) => <Link
                                        to={`/otaDeviceList/${mac}`}>查看日志</Link>)}
                                    {this.renderItem('柜子网络地址', "cabinet2HostAddress")}
                                    {this.renderItem('信号强度', "rssi")}
                                    {this.renderCustomItem('专属配置')}
                                </Row>
                                <Row>
                                    <Pc url={api.updateWifi}>
                                        {this.renderComponentItem('热点开关', <Switch checkedChildren="打开"
                                                                                  unCheckedChildren="关闭"
                                                                                  checked={!!wifiStatus}
                                                                                  onChange={this.updateWifi}/>)}
                                    </Pc>
                                </Row>
                                <Row>
                                    {this.renderComponentItem('二维码', <img src={`/qrcode/${sno}.jpg`}
                                                                          style={styles.img}/>)}
                                    {this.renderFeeStandard()}
                                    {/*{this.renderInput('电费结算日', settlementDay, 'settlementDay')}*/}
                                </Row>
                            </Form>
                        </div>
                    </Card>
                </Spin>
                {
                    modalVisible &&
                    <Modal
                        title={`快照: ${name}`}
                        width="70%"
                        footer={null}
                        maskClosable={false}
                        visible={modalVisible}
                        onCancel={() => {
                            this.setState({
                                modalVisible: false
                            })
                            dispatch({
                                type: "batteryStation/set",
                                payload: {
                                    lastDoorInfoList: []
                                }
                            })
                        }}
                    >
                        <Table
                            dataSource={lastDoorInfoList}
                            columns={columns}
                            pagination={false}
                            loading={loading.effects[this.modalTableQeury]}
                            {...props}
                            rowKey="doorNo"
                        />
                    </Modal>
                }

            </div>
        )
    }
}

export default DetailInfo

