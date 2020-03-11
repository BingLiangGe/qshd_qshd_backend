import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Table } from "antd"
import { tableDecorator } from "../../components/tableDecorator"
import { onSetItemDecorator } from "../../components/export"
import { api, defaultData } from "../../services/workOrderList"
import Pc from "../../components/permissionControl"
import getPagination from "../../components/pagination"
import { tableScrollWidth } from "@/configs/config"


export const columns = [
    {
        title: '工单标题',
        key: 'title',
        dataIndex: 'title',
        render: t => t || "---"
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        // render: t => t === 0 ? "处理中" : t === 1 ? "已解决" : t === 2 ? "已关闭" : "---"
        render: t => t || "---"
    },
    {
        title: '优先级',
        key: 'priority',
        dataIndex: 'priority',
        // render: t => t === 0 ? "低" : t === 1 ? "中" : t === 2 ? "高" : t === 3 ? "紧急" : "---"
        render: t => t || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '发布人',
        key: 'createPeopleName',
        dataIndex: 'createPeopleName',
        render: t => t || "---"
    },
    {
        title: '受理人',
        key: 'receiverName',
        dataIndex: 'receiverName',
        render: t => t || "---"
    }
]

@tableDecorator
@onSetItemDecorator
class DocDetailList extends Component {
    constructor(props) {
        super(props)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'workOrderList/getDocDetailTable'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    render() {
        const { queryData, dispatch, modalTitle, select, selectedRowKeys, onCancel, workOrderList: { docDetailTableList, docDetailTablePagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))

        return (
            <div>
                {
                    queryData &&
                    <Modal
                        title={`${modalTitle()}未完成订单列表`}
                        width="70%"
                        footer={null}
                        maskClosable={false}
                        visible={queryData}
                        onCancel={onCancel}
                    >
                        <Table
                            scroll={tableScrollWidth(newColumns.length)}
                            dataSource={docDetailTableList}
                            columns={newColumns}
                            pagination={getPagination({
                                current,
                                onChange: this.pageChange,
                                total: docDetailTablePagination.total,
                                onShowSizeChange: this.pagesizgeChange
                            })}
                            // rowSelection={rowSelection}
                            loading={loading.effects[this.queryApi]}
                            {...props}
                            rowKey="id"
                        />
                    </Modal>
                }
            </div>
        )
    }
}

DocDetailList
    .propTypes = {}

export default DocDetailList