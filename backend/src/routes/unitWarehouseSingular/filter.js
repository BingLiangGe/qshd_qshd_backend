/**
 * Created by C:\Users\admin on 2019/07/24.
 */

import React, { Component } from 'react'
import { columns } from './table'
import DateRange, { dayToMoment } from "../../components/dateRange"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '换电柜名称', value: 'name' },
    { name: '柜子mac', value: 'mac' },
    { name: '柜子版本', value: 'version' }
]

export const workStatus = [
    { name: '无 -> 有', value: 0 },
    { name: '有 -> 无', value: 1 },
    { name: '有', value: 2 },
    { name: '无', value: 3 }
]

export const doorTypeStatus = [
    { name: '关闭', value: 0 },
    { name: '开启', value: 1 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'name',
            dateRange: dayToMoment(1)
        }
    }

    render() {
        const { key, dateRange } = this.state
        const { keys, exportTitle, unitWarehouseSingular: { tableDisplay, doorVersion } } = this.props
        return (
            <div className="filterPageMain">
                {
                    doorVersion ?
                        <FillterComponent
                            searchInput={{
                                options,
                                key
                            }}
                            searchDateRange={{
                                dateRange
                            }}
                            searchButtons={{
                                searchCallBack: this.props.query
                            }}
                            exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                            workStatusList={[
                                {
                                    key: "changeType",
                                    options: [{ name: 'CAN变化', value: '' }, ...workStatus],
                                    initKey: ""
                                },
                                {
                                    key: "batteryType",
                                    options: [{ name: '电池变化', value: '' }, ...workStatus],
                                    initKey: ""
                                },
                                {
                                    key: "switchType",
                                    options: [{ name: '行程开关变化', value: '' }, ...workStatus],
                                    initKey: ""
                                },
                                {
                                    key: "connectType",
                                    options: [{ name: '电池通讯变化', value: '' }, ...workStatus],
                                    initKey: ""
                                },
                                {
                                    key: "doorType",
                                    options: [{ name: '舱门状态', value: '' }, ...doorTypeStatus],
                                    initKey: ""
                                },
                                {
                                    key: "ver",
                                    options: [{ name: '舱门版本号', value: '' }, ...doorVersion],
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
