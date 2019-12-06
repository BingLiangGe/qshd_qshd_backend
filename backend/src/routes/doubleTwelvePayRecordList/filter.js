/**
 * Created by C:\Users\admin on 2019/11/04.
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
    { name: '用户名称', value: 'nickName' },
    { name: '手机号码', value: 'mobile' },
    { name: '订单编号', value: 'chargeOrderNo' }
]

export const workStatus = [
    { name: '缴费类型', value: '' },
    { name: '骑士季卡', value: 4 },
    { name: '骑士大神卡', value: 6 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userId'
        }
    }

    render() {
        const { key } = this.state
        const { keys, exportTitle, doubleTwelvePayRecordList: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) })
                        }
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "walletType",
                            options: workStatus,
                            initKey: ""
                        }
                    ]}
                >
                </FillterComponent>
            </div>
        )
    }
}

export default IndexFilter
