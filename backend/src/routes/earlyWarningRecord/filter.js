/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react'
import { columns } from './table'
import { dayToMoment } from "../../components/dateRange"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '预警名称', value: 'warningName' },
    { name: '预警设备', value: 'sn' },
    { name: '柜子MAC', value: 'cabinetMac' },
    { name: '柜子名称', value: 'cabinetName' },
    { name: '柜子单元仓', value: 'cabinetIdx' }
]

export const workStatus = [
    { name: '预警状态', value: '' },
    { name: '未处理', value: 0 },
    { name: '处理中', value: 1 },
    { name: '已处理', value: 2 }
]

export const workType = [
    { name: '预警类型', value: '' },
    { name: '硬件故障', value: 1 }
    // { name: '软件故障', value: 2 },
]

export const workLevel = [
    { name: '预警级别', value: '' },
    { name: '常规', value: 1 },
    { name: '低风险', value: 2 },
    { name: '高风险', value: 3 },
    { name: '事故', value: 4 }
]

export const workParameter = [
    { name: '参数', value: "" },
    { name: '电池温度', value: "check_error_CELL_TEMP" },
    { name: '压差', value: "check_error_CELL_VOLTAGE_DIFF" },
    { name: '放电过度', value: "check_error_BATTERY_DISCHARGE_ABNORMAL" },
    { name: '消防泵备用电池电压', value: "backup_bat_voltage_fire_pump" },
    { name: '工控板备用电池电压', value: "backup_bat_voltage_industrial_control_panel" },
    { name: '消防水箱', value: "water_tanks" },
    { name: '烟感触发', value: "smoke_enable" },
    { name: '放电MOS错误', value: "check_error_BMS_Fang" },
    { name: '充电MOS错误', value: "check_error_BMS_Chong" }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'warningName',
            dateRange: dayToMoment(30)
        }
    }

    render() {
        const { key, dateRange } = this.state
        const { keys, exportTitle, earlyWarningRecord: { tableDisplay, cityMsg, parameterList } } = this.props
        return (
            <div className="filterPageMain">
                {
                    cityMsg && (cityMsg.length > 1) ?
                        <FillterComponent
                            searchInput={{
                                options,
                                key
                            }}
                            searchDateRange={{ dateRange }}
                            searchButtons={{
                                searchCallBack: this.props.query,
                                beginParamName: "begin",
                                endParamName: "end"
                            }}
                            exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                            workStatusList={[
                                {
                                    key: "msgStatus",
                                    options: workStatus,
                                    initKey: ""
                                },
                                {
                                    key: "warningType",
                                    options: workType,
                                    initKey: ""
                                },
                                {
                                    key: "level",
                                    options: workLevel,
                                    initKey: ""
                                },
                                {
                                    key: "city",
                                    options: cityMsg,
                                    initKey: ""
                                },
                                {
                                    key: "parameter",
                                    options: parameterList,
                                    initKey: ""
                                }
                            ]}
                        />
                        : null
                }
            </div>
        )
    }
}

export default IndexFilter
