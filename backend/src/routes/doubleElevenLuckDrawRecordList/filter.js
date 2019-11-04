/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import doubleElevenLuckDrawRecordList from '../../services/doubleElevenLuckDrawRecordList'
import Pc from "../../components/permissionControl"
import Export from '../../components/export'
import { columns } from './table'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"
import ImportPage from "../vehicleList/importModal"
import ImportComponent from "../../components/importComponent"

const { template, upload } = doubleElevenLuckDrawRecordList


export const options = [
    { name: '抽奖编号', value: 'id' },
    { name: '用户名称', value: 'userName' },
    { name: '用户ID', value: 'userId' },
    { name: '手机号', value: 'mobile' },
]

export const grantStatusWorkStatus = [
    { name: '是否发货', value: '' },
    { name: '未发货', value: 0 },
    { name: '已发货', value: 1 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'id',
            importVisible: false
        }
    }

    successBack = (e) => {
        this.onCancel()
    }

    onCancel = (e) => {
        this.setState({ importVisible: false })
        if (this.fillterComponentRef) this.fillterComponentRef.search(1)
    }

    render() {
        const { key, importVisible } = this.state
        const { keys, exportTitle, doubleElevenLuckDrawRecordList: { tableDisplay } } = this.props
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
                            key: "grantStatus",
                            options: grantStatusWorkStatus,
                            initKey: ""
                        }
                    ]}
                >
                    <div className="flex flex_justify_end">
                        <Button
                            icon="upload"
                            className="opt-but marginR10"
                            onClick={() => this.setState({ importVisible: true })}
                        >导入物流信息</Button>
                    </div>
                </FillterComponent>

                {
                    importVisible ?
                        <ImportComponent
                            visible={importVisible}
                            downloadTemlete={template}
                            importApi={upload}
                            successBack={this.successBack}
                            onCancel={this.onCancel}
                        />
                        : null
                }
            </div>
        )
    }
}

export default IndexFilter
