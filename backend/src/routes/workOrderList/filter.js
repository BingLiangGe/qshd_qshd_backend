/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"
import { columns } from './table'
import FillterComponent from "@/components/pages/FillterComponent"
import { api } from '@/services/workOrderList'


export const options = [
    { name: '工单标题', value: 'title' },
    { name: '发布人', value: 'createPeopleName' },
    { name: '接收人', value: 'receiverName' },
    { name: '站点名称', value: 'name' }
]

export const workStatus = [
    { name: '工单状态', value: '' },
    { name: '处理中', value: 0 },
    { name: '已解决', value: 1 },
    { name: '已关闭', value: 2 }
]

export const priorityWorkStatus = [
    { name: '优先级', value: '' },
    { name: '低', value: 0 },
    { name: '中', value: 1 },
    { name: '高', value: 2 },
    { name: '紧急', value: 3 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'title'
        }
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state
        const { keys, exportTitle, workOrderList: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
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
                            key: "streetSelector",
                            initKey: ""
                        },
                        {
                            key: "status",
                            options: workStatus,
                            initKey: ""
                        },
                        {
                            key: "priority",
                            options: priorityWorkStatus,
                            initKey: ""
                        }
                    ]}
                >
                    <Row type="flex" justify="end" gutter={4}>
                        <Col>
                            <Pc url={api.add}>
                                <Button
                                    type="primary"
                                    onClick={() => this.props.toggleModal({ id: null })}
                                    icon="plus"
                                    className="opt-but"
                                >
                                    创建工单
                                </Button>
                            </Pc>
                        </Col>
                    </Row>
                </FillterComponent>
            </div>
        )
    }
}

export default IndexFilter
