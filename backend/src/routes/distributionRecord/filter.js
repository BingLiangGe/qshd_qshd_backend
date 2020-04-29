/**
 * Created by C:\Users\admin on 2020/04/29.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"
import Export from '../../components/export'
import { columns } from './table'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '用户ID', value: 'userId' },
    { name: '站长ID', value: 'stationUserId' },
    { name: '订单号', value: 'chargeOrderNo' }
]

export const workStatus = [
    { name: '订单类型', value: '' },
    { name: '自费', value: 1 },
    { name: '企业代缴', value: 2 }
]

export const workTypeStatus = [
    { name: '分润类型', value: '' },
    { name: '未分润', value: 0 },
    { name: '已分润', value: 1 },
    { name: '退还分润', value: 2 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userId'
        }
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state
        const { keys, exportTitle, distributionRecord: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" || that.state.key === "stationUserId" }) })
                        }
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "dealTimeBegin",
                        endParamName: "dealTimeEnd"
                    }}
                    workStatusList={[
                        {
                            key: "orderType",
                            options: workStatus,
                            initKey: ""
                        },
                        {
                            key: "type",
                            options: workTypeStatus,
                            initKey: ""
                        }
                    ]}
                />
            </div>
        )
    }
}

export default IndexFilter
