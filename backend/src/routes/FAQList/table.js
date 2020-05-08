/**
 * Created by C:\Users\admin on 2020/05/08.
 */

import React, { Component } from 'react'
import { Col, Row, Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/FAQList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import { api } from "../../services/FAQList"
import AddModal from "./addModal"
import Pc from "../../components/permissionControl"
import PopconfirmCustom from "@/components/PopconfirmCustom"

export const typeList = [
    { name: "请选择分类", value: "" },
    { name: "常见问题", value: 1 },
    { name: "新手指引", value: 2 },
    { name: "骑手交规", value: 3 },
    { name: "锂电知识", value: 4 }
]

export const columns = [
    {
        title: "编号",
        key: "id",
        dataIndex: "id",
        render: t => t !== null ? t : "---"
    },
    {
        title: "标题",
        key: "title",
        dataIndex: "title",
        render: t => t !== null ? t : "---"
    },
    {
        title: "分类",
        key: "type",
        dataIndex: "type",
        render: t => typeList.filter(_ => _.value === +t)[0].name
    },
    {
        title: "浏览量",
        key: "count",
        dataIndex: "count",
        render: t => t !== null ? t : "---"
    },
    {
        title: "已解决",
        key: "settled",
        dataIndex: "settled",
        render: t => t !== null ? t : "---"
    },
    {
        title: "未解决",
        key: "unsettled",
        dataIndex: "unsettled",
        render: t => t !== null ? t : "---"
    },
    {
        title: "操作",
        key: 'opt'
    }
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
        this.queryApi = 'FAQList/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    remove = record => {
        const { dispatch, reloadList } = this.props
        const { queryData } = this.state
        const { id } = record
        new Promise((resolve, reject) => {
            dispatch({ type: 'FAQList/remove', payload: { id }, resolve })
        }).then(res => {
            reloadList()
        })
    }

    updateIsTop = record => {
        const { dispatch, reloadList } = this.props
        const { queryData } = this.state
        const { id } = record
        new Promise((resolve, reject) => {
            dispatch({ type: 'FAQList/updateIsTop', payload: { id, isTop: +!record.isTop }, resolve })
        }).then(res => {
            reloadList()
        })
    }

    renderOpt = (text, record) => {
        const { loading, dispatch, reloadList } = this.props
        const topStr = !record.isTop ? "置顶" : "撤顶"
        const titleStr = record.title
        return (
            <Row type="flex" justify="center">
                <Col>
                    <Pc url={api.updateFAQ}>
                        <AddModal dispatch={dispatch} ctrlType={2} record={record} loading={loading}
                                  reloadList={reloadList}
                        />
                    </Pc>
                </Col>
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
                <Col offset={1}>
                    <Pc url={api.remove}>
                        <PopconfirmCustom
                            title={`确定要删除?`}
                            content={titleStr}
                            onPopOk={() => this.remove(record)}
                        >
                            <a>删除</a>
                        </PopconfirmCustom>
                    </Pc>
                </Col>
            </Row>
        )
    }

    render() {
        const { select, selectedRowKeys, FAQList: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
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

