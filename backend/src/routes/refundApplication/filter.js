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
import services, { api } from "../../services/refundApplication"
import ImportComponent from "../../components/importComponent"

const { importMtRefundList, template } = services


const styles = {
    textAlignRight: {
        textAlign: "right",
        padding: "0px 1em"
    }
}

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
            key: 'userId',
            importVisible: false
        }
    }

    onToggleImportVisible = (flag, reload) => {
        this.setState({ importVisible: flag })
        this.fillterComponentRef && this.fillterComponentRef.search(reload)
    }

    render() {
        const { key, importVisible } = this.state
        const { keys, exportTitle, dispatch, refundApplication: { tableDisplay }, monthlyFreezing: { cityMsg } } = this.props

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
                            ref={ref => this.fillterComponentRef = ref}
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
                        >
                            <div style={styles.textAlignRight}>
                                <Pc url={api.importMtRefundList}>
                                    <Button icon="upload" className="opt-but"
                                            onClick={() => this.setState({ importVisible: true })}>导入</Button>
                                </Pc>
                            </div>
                        </FillterComponent>
                        : null
                }
                {
                    importVisible ?
                        <ImportComponent
                            title="导入退款信息"
                            visible={importVisible}
                            downloadTemlete={template}
                            importApi={importMtRefundList}
                            successBack={() => this.onToggleImportVisible(false, 1)}
                            onCancel={() => this.onToggleImportVisible(false)}
                        />
                        : null
                }
            </div>
        )
    }
}

export default IndexFilter
