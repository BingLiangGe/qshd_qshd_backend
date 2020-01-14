/**
 * Created by C:\Users\CH_Wang on 2018/11/19.
 */

import React, { Component } from 'react'
import { Button, Modal, Table, Row, Col } from 'antd'
import { defaultData } from '../../services/faultRecord'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { getAlarmStatus, getfaultRecordType } from '../../utils/util'
import { tableScrollWidth } from "@/configs/config"
import moment from "moment"

export const styles = {
    detailTitle: {
        textAlign: "right",
        fontSize: "1.1em",
        paddingRight: "1em",
        marginBottom: "1em"
    },
    detailContent: {
        fontSize: "1.2em",
        fontWeight: "550"
    }
}

export const columns = [
    {
        title: '站点名称',
        dataIndex: 'name',
        key: 'name',
        render: t => t || "---"
    },
    {
        title: '舱门号',
        dataIndex: 'serial',
        key: 'serial',
        render: t => t || "---"
    },
    {
        title: '设置类型',
        dataIndex: 'type',
        key: 'type',
        render: (text, record) => getfaultRecordType(record.type)
    },
    {
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode',
        render: t => t || "---"
    },
    {
        title: '设置时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '操作账号',
        dataIndex: 'userName',
        key: 'userName',
        render: t => t || "---"
    },
    {
        title: '设置原因',
        dataIndex: 'reason',
        key: 'reason',
        width: "20%",
        render: text => {
            return (
                <div>{text || "---"}</div>
            )
        }
    },
    {
        title: "操作",
        key: "opt"
    }
]

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
            currentItem: false
        }
        this.queryApi = 'faultRecord/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <a onClick={() => this.setState({ currentItem: record })}>详情</a>
        </div>
    )

    renderDetail = (columns) => {
        const { currentItem } = this.state
        const NodeItems = []
        columns.map((RItem, RIndex) => {
            if (RItem.key !== "opt" && RItem.key !== "barCode") {
                NodeItems.push(
                    <Col>
                        <Row>
                            <Col span={6} style={styles.detailTitle}>{RItem.title}:</Col>
                            <Col span={18}
                                 style={styles.detailContent}>{
                                RItem.key === "type" ?
                                    getfaultRecordType(currentItem[RItem.key]) :
                                    RItem.key === "ctime" ?
                                        currentItem[RItem.key] ? moment(currentItem[RItem.key]).format("YYYY-MM-DD HH:mm:ss") : "---"
                                        : currentItem[RItem.key] || "---"
                            }</Col>
                        </Row>
                    </Col>
                )
            }
        })
        NodeItems.push(
            <Col>
                <Row>
                    <Col span={6} style={styles.detailTitle}>电池条码:</Col>
                    <Col span={18} style={styles.detailContent}>
                        <Row>
                            {this.renderDetailSnoList()}
                        </Row>
                    </Col>
                </Row>
            </Col>
        )
        return NodeItems
    }

    renderDetailSnoList = () => {
        const { currentItem } = this.state
        const { beforeOperationRecordLog, afterOperationRecordLog } = currentItem
        const snoList = []
        beforeOperationRecordLog.map(RItem => {
            const obj = { serial: RItem.serial, beforeSno: RItem.sn }
            if (afterOperationRecordLog instanceof Array && afterOperationRecordLog.length) {
                afterOperationRecordLog.map(LItem => {
                    if (RItem.serial === LItem.serial) {
                        obj.afterSno = LItem.sn
                    }
                })
            } else {
                obj.afterSn = null
            }
            snoList.push(obj)
        })
        const snoColumns = [
            {
                title: '舱门',
                dataIndex: 'serial',
                key: 'serial',
                render: t => t || "---"
            },
            {
                title: '操作前',
                dataIndex: 'beforeSno',
                key: 'beforeSno',
                render: t => t || "---"
            },
            {
                title: '操作后',
                dataIndex: 'afterSno',
                key: 'afterSno',
                render: t => t || "---"
            }
        ]
        return (
            <Table
                dataSource={snoList}
                columns={snoColumns}
                rowKey={snoColumns[0].key}
            />
        )
    }

    render() {
        const { select, selectedRowKeys, faultRecord: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current, currentItem } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={list}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="ctime"
                />
                {
                    currentItem ?
                        <Modal
                            title="详情"
                            visible={currentItem}
                            width={"60%"}
                            onCancel={() => {
                                this.setState({ currentItem: false })
                            }}
                            footer={false}
                        >
                            <Row>
                                {
                                    this.renderDetail(newColumns)
                                }
                            </Row>
                        </Modal>
                        : null
                }
            </div>
        )
    }
}

export default IndexTable

