/**
 * 设备表格
 */
import React, { Component } from 'react'
import { Table, Button, Spin, Popconfirm, Tooltip } from 'antd'
import { Link } from "dva/router"
import { defaultData } from '../../services/batteryStation'
import getPagination from '../../components/pagination'
import { tableDecorator } from '../../components/tableDecorator'
import { connect } from "dva"
import Pc from '@/components/permissionControl'
import { api } from '../../services/cardCoupons'
import ReasonModal from '../../components/reasonModal'
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

const chargerStatusConfig = ['充电器关闭', '充电器开启', '充电错误', '充电单节已满', '充电总电压已满', '充电超时']

export const columns = [
    {
        title: '柜门编号',
        dataIndex: 'serial',
        key: 'serial'
    },
    // {
    //     title: '柜门状态',
    //     dataIndex: 'ctrlType',
    //     render: v => v === 0 ? '正常' : v === 1 ? '已禁用' : '---',
    //     key: 'ctrlType'
    // },
    // {
    //     title: '是否有电池',
    //     dataIndex: 'isBatteryInside',
    //     render: v => v ? '是' : '否',
    //     key: 'isBatteryInside'
    // },
    {
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode',
        render: (text, record) => (text === "---" || text === "--" || text === "") ? "未读到电池条码电池" : (text || "---")
    },
    {
        title: '电池容量',
        dataIndex: 'power',
        key: 'power'
    },
    // {
    //     title: '禁用状态',
    //     dataIndex: 'doorEnable',
    //     key: 'doorEnable',
    //     render: t => t === 0 ? "启用" : t === 1 ? "禁用" : "---",
    // },
    {
        title: '舱门锁状态',
        dataIndex: 'doorLock',
        key: 'doorLock',
        render: t => t === 0 ? "已关上" : t === 1 ? "已打开" : "---"
    },
    {
        title: '电池锁状态',
        dataIndex: 'batteryLock',
        key: 'batteryLock',
        render: t => t === 0 ? "已锁上" : t === 1 ? "已打开" : "---"
    },
    {
        title: '行程开关锁状态',
        dataIndex: 'strokeLock',
        key: 'strokeLock',
        render: t => t === 0 ? "已锁上" : t === 1 ? "已打开" : "---"
    },
    {
        title: '充电状态',
        dataIndex: 'charge',
        key: 'charge',
        render: (t, i) => i.hwVer === 'v2' ? chargerStatusConfig[i.chargerStatus] : t === 1 ? "充电中" : "无充电"
    },
    {
        title: '使能状态',
        dataIndex: 'chargeEnable',
        key: 'chargeEnable',
        render: t => t === 1 ? "充电功能开启" : "充电功能关闭"
    },
    {
        title: '舱门活跃状态',
        dataIndex: 'ifActive',
        key: 'ifActive',
        render: t => t === 1 ? "正常" : "掉仓"
    },
    {
        title: '禁用原因',
        dataIndex: 'reason',
        key: 'reason',
        render: t => {
            const text = t && t.length > 10 ? t.substr(0, 10) + "..." : (t || "---")
            return (
                <Tooltip title={t ? <div style={{ overflowWrap: "break-word" }}>{t}</div> : null}>
                    <span>{text}</span>
                </Tooltip>
            )
        }
        // render: (t, r) => r.doorEnable === 1 && t ? <a onClick={() => info({
        //     title: '禁用原因',
        //     content: t,
        //     okText: "关闭",
        //     maskClosable: true
        // })}>查看</a>
        //     : "---"

    },
    {
        title: '单元仓版本号',
        dataIndex: 'cabinet_door_version',
        key: 'cabinet_door_version',
        render: t => t || "---"
    },
    {
        title: '操作',
        dataIndex: 'opt',
        key: 'opt'
    },
    {
        title: '日志',
        dataIndex: 'logs',
        key: 'logs'
    }
]

@connect(({ batteryStation }) => ({ batteryStation }))
@tableDecorator
class StationTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1,
            size: 20,
            reasonContent: "",
            stationSelectValue: "",
            stationValue: ""
        }
        this.queryApi = 'batteryStation/queryDoors'
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt } :
                c.key === 'logs' ? { ...c, render: this.renderLogs } :
                    c)
    }

    onChanges = (record, type) => {
        const { dispatch } = this.props
        this.setState({
            sno: record.cabinetSno,
            mac: record.mac,
            serial: record.serial,
            ctrlType: record.ctrlType
        })
        dispatch({
            type: 'batteryStation/updateState',
            payload:
                type === 1 ? {
                    refundVisible: true,
                    refundItem: record
                } :
                    type === 2 ? {
                        lockPositionVisible: true,
                        refundItem: record
                    } :
                        {}
        })
    }

    cancel = (idx) => {
        const { dispatch } = this.props
        dispatch({
            type: 'batteryStation/updateState',
            payload:
                idx === 1 ? {
                    refundVisible: false
                }
                    :
                    idx === 2 ? {
                        lockPositionVisible: false
                    }
                        : {}
        })
    }

    openDoor = (record) => {
        const { dispatch } = this.props
        dispatch({
            type: 'batteryStation/openDoor',
            payload: {
                barCode: record.barCode,
                door: record.serial,
                sno: record.cabinetSno,
                ctrlType: 1
            }
        })
    }

    renderOpt = (text, record) => (
        <div>
            <Button type="primary" onClick={val => this.onChanges(record, 1)}>
                {record.ctrlType == 0 ? '禁用舱门' : '启用舱门'}
            </Button>
            {
                this.props.version === 'v2' ? null : <Button type="primary" onClick={val => this.onChanges(record, 2)} style={{ marginLeft: "10px" }}>
                    {record.chargeEnable == 0 ? '开启且充电' : '禁用且断充'}
                </Button>
            }
            {
                !record.isBatteryInside && record.ctrlType == 0 ?
                    <Pc url={api.openDoor}>
                        <PopconfirmCustom
                            title="确定要开启空仓吗?"
                            onPopOk={() => this.openDoor(record)}
                        >
                            <Button type="primary" style={{ marginLeft: "10px" }}>开启空仓</Button>
                        </PopconfirmCustom>
                    </Pc> : null
            }
        </div>

    )

    renderLogs = (text, record) => {
        const { batteryStation } = this.props
        return (
            <div>
                <Link to={{
                    pathname: "/unitCabinOrderLog",
                    query: { mac: record.mac, door: record.serial, cabinetName: batteryStation.detailData.name }
                }}>详情</Link>
            </div>

        )
    }

    modalHandleOk = (stationValue, type) => {
        const { batteryStation: { refundItem }, dispatch } = this.props
        const barCode = (refundItem.barCode === "---" || refundItem.barCode === "--" || refundItem.barCode === "") ? "未读到电池条码电池" : refundItem.barCode
        if (type === 1) {
            dispatch({
                type: 'batteryStation/setCabinet',
                payload: {
                    barCode,
                    mac: refundItem.mac,
                    sno: refundItem.cabinetSno,
                    ctrlType: refundItem.ctrlType == 0 ? 1 : 0,
                    doors: [
                        {
                            idx: refundItem.serial
                        }
                    ],
                    reason: stationValue,
                    refundVisible: false
                }
            })
        } else if (type === 2) {
            dispatch({
                type: 'batteryStation/setCabinetDoorAndChargeEnableStatus',
                payload: {
                    barCode,
                    chargeCtrlType: refundItem.chargeEnable == 1 ? 1 : 0,
                    mac: refundItem.mac,
                    sno: refundItem.cabinetSno,
                    doors: [
                        {
                            idx: refundItem.serial
                        }
                    ],
                    reason: stationValue,
                    refundVisible: false
                }
            })
        }

    }

    render() {
        const { batteryStation, loading, dispatch, ...props } = this.props
        const { current, ctrlType, chargeEnable } = this.state
        const { refundVisible, lockPositionVisible, doorList, doorListPagination, reasonList, refundItem } = batteryStation

        const reasonMsg = reasonList ? reasonList[ctrlType] : []
        const modalTitle = `${ctrlType === 0 ? "禁用" : "启用"}原因`
        const lockPosition = `${chargeEnable === 1 ? "开启且充电" : "禁用且断充"}`
        const inputErrorMessage = `请输入${ctrlType === 0 ? "禁用" : "启用"}原因`
        const lockPositionMessage = `请输入${chargeEnable === 1 ? "开启且充电" : "禁用且断充"}原因`
        const loadingModal = loading.effects["batteryStation/setCabinet"]
        const lockPositionLoadingModal = loading.effects["batteryStation/setCabinetDoorAndChargeEnableStatus"]

        const newColumns = this.columns
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={doorList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: doorListPagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="serial"
                />
                {
                    refundVisible ? <ReasonModal
                        refundVisible={refundVisible} //是否显示隐藏modal
                        reasonMsg={reasonMsg} //原因列表
                        modalTitle={modalTitle} //弹窗title
                        inputErrorMessage={inputErrorMessage} //输入框错误提示信息
                        loadingModal={loadingModal} //加载loading
                        dispatch={dispatch}
                        modalHandleOk={(arg) => this.modalHandleOk(arg, 1)} //确定回调函数
                        cancel={() => this.cancel(1)} //取消回调函数
                    />
                        : null
                }
                {
                    lockPositionVisible ?
                        <ReasonModal
                            refundVisible={lockPositionVisible} //是否显示隐藏modal
                            reasonMsg={reasonMsg} //原因列表
                            modalTitle={lockPosition} //弹窗title
                            inputErrorMessage={lockPositionMessage} //输入框错误提示信息
                            loadingModal={lockPositionLoadingModal} //加载loading
                            dispatch={dispatch}
                            modalHandleOk={(arg) => this.modalHandleOk(arg, 2)} //确定回调函数
                            cancel={() => this.cancel(2)} //取消回调函数
                        />
                        : null
                }

            </div>
        )
    }
}

StationTable.propTypes = {}

export default StationTable

