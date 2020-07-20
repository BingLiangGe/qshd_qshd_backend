/**
 * Created by C:\Users\admin on 2020/05/08.
 */

import React, { Component } from 'react'
import { Col, Row, Table, DatePicker } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/questionType'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import { api } from "../../services/questionType"
import AddModal from "./addModal"
import Pc from "../../components/permissionControl"
import PopconfirmCustom from "@/components/PopconfirmCustom"
import classes from './index.less'

export const typeList = [
    { name: "请选择分类", value: "" },
    { name: "常见问题", value: 1 },
    { name: "新手指引", value: 2 },
    { name: "骑手交规", value: 3 },
    { name: "锂电知识", value: 4 }
]

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'questionType/query'
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    remove = record => {
        const { dispatch, reloadList } = this.props
        const { queryData } = this.state
        const { id } = record
        new Promise((resolve, reject) => {
            dispatch({ type: 'questionType/remove', payload: { id }, resolve })
        }).then(res => {
            reloadList()
        })
    }

    updateIsTop = record => {
        const { dispatch, reloadList } = this.props
        const { queryData } = this.state
        const { id } = record
        new Promise((resolve, reject) => {
            dispatch({ type: 'questionType/updateIsTop', payload: { id, isTop: +!record.isTop }, resolve })
        }).then(res => {
            reloadList()
        })
    }

    renderOpt = (text, record) => {
        const { loading, dispatch, reloadList } = this.props
        const topStr = !record.isTop ? "置顶" : "撤顶"
        const titleStr = !record.isTop ? `您将置顶所选类型"${record.typeName}"，指定后此类型将于APP类型列表中置顶显示，请确认是否要进行此操作！`
        : `您将取消置顶所选类型"${record.typeName}"，取消置顶后此类型将不再于APP类型列表中置顶显示，请确认是否要进行此操作！`
        return (
            <Row type="flex" justify="center" align="middle">
                {/* <Col>
                    <Pc url={api.update}>
                        <AddModal dispatch={dispatch} ctrlType={2} record={record} loading={loading}
                            reloadList={reloadList}
                        />
                    </Pc>
                </Col> */}
                <Col offset={1}>
                    <Pc url={api.updateIsTop}>
                        <PopconfirmCustom
                            title={`确定要${topStr}?`}
                            content={titleStr}
                            onPopOk={() => this.updateIsTop(record)}
                        >
                            <a>{topStr}</a>
                        </PopconfirmCustom>
                    </Pc>
                </Col>
                {/* <Col offset={1}>
                    <Pc url={api.remove}>
                        <PopconfirmCustom
                            title={`确定要删除?`}
                            content={titleStr}
                            onPopOk={() => this.remove(record)}
                        >
                            <a>删除</a>
                        </PopconfirmCustom>
                    </Pc>
                </Col> */}
            </Row>
        )
    }

    render() {
        const columns = [
            {
                title: "编号",
                key: "id",
                dataIndex: "id",
                render: t => t !== null ? t : "---"
            },
            {
                title: "类型名称",
                key: "typeName",
                dataIndex: "typeName",
                render: t => t !== null ? t : "---"
            },
            {
                title: "类型说明",
                key: "typeContent",
                dataIndex: "typeContent",
                render: t => t !== null ? t : "---"
            },
            {
                title: "关联文章数量",
                key: "articlesCount",
                dataIndex: "articlesCount",
                render: t => t !== null ? t : "---"
            },
            {
                title: "点击量",
                key: "count",
                dataIndex: "count",
                render: t => t !== null ? t : "---"
            },
            {
                title: '接入总时长' || <span className={classes.title_wrap}><span className={classes.title}>接入总时长</span><DatePicker.RangePicker
                className={classes.time_picker}
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD HH:mm"
                    value={this.state.timeRange}
                    // onChange={onChange}
                    // onOk={onOk}
                /></span>,
                key: "totalDuration",
                dataIndex: "totalDuration",
                render: t => t !== null ? t : "---"
            },
            {
                title: "平均接入时长",
                key: "avgDuration",
                dataIndex: "avgDuration",
                render: t => t !== null ? t : "---"
            },
            {
                title: "操作",
                key: 'opt'
            }
        ]
        const { select, selectedRowKeys, questionType: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const _columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

        const newColumns = this.getColumns(_columns.filter(c => !notShow.includes(c.key)))
        return (
            <div style={{marginTop: 20}}>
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
                    // rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable

