/**
 * Created by C:\Users\admin on 2020/01/13.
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
    { name: '用户昵称', value: 'userNickname' },
    { name: '退款单号', value: 'mtRefundNo' }
]

export const workStatus = [
    { name: '退款类型', value: '' },
    { name: '押金', value: 1 },
    { name: '租金', value: 2 }
]

export const channelWorkStatus = [
    { name: '渠道名称', value: '' },
    { name: '押金', value: 1 },
    { name: '租金', value: 2 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userId'
        }
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey } = this.state
        return {
            [key]: keyWord,
            status: workStatusKey,
            random: reload === 1 ? Math.random() : undefined
        }
    }

    render() {
        const { key } = this.state
        const { keys, exportTitle, refundApplication: { tableDisplay }, monthlyFreezing: { cityMsg } } = this.props

        let cityWorkStatus = [
            { name: '全部城市', value: '' }
        ]
        if (cityMsg && cityMsg.length) {
            cityWorkStatus = [...cityWorkStatus, ...cityMsg]
        }
        return (
            <div className="filterPageMain">
                {
                    cityWorkStatus && (cityWorkStatus.length > 1) ?
                        <FillterComponent
                            searchInput={{
                                options,
                                key
                            }}
                            searchDateRange={{}}
                            searchButtons={{
                                searchCallBack: this.props.query
                            }}
                            exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                            workStatusList={[
                                {
                                    key: "refundType",
                                    options: workStatus,
                                    initKey: ""
                                },
                                {
                                    key: "channelName",
                                    options: channelWorkStatus,
                                    initKey: ""
                                },
                                {
                                    key: "city",
                                    options: cityWorkStatus,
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
