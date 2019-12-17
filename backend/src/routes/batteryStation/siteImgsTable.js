/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react'
import { Table, Popconfirm, message } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/batteryStation'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import moment from "moment"
import Pc from "../../components/permissionControl"
import { tableScrollWidth } from "@/configs/config"
import ViewImages from "../../components/ViewImages"
import { api } from "../../services/couponList"
import PopconfirmCustom from "@/components/PopconfirmCustom"


const styles = {
    marginL10: {
        marginLeft: "1em",
        display: "inline-block"
    }
}

const columns = [
    {
        title: '序号',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---"
    },
    {
        title: '图片名称',
        width: "30%",
        key: 'imgName',
        dataIndex: 'imgName',
        render: t => t || "---"
    },
    {
        title: '说明',
        width: "40%",
        key: 'describe',
        dataIndex: 'describe',
        render: t => t || "---"
    },
    {
        title: '操作',
        key: 'opt'
    }
]

@tableDecorator
@onSetItemDecorator
class SiteImgsTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'batteryStation/siteImgsList'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <ViewImages style={{ display: "inline-block" }} btnName="预览" imgMsg={record.url} btnTitle="查看照片"/>

            <Pc url={api.addAndEditSiteImgs}>
                <a style={styles.marginL10} onClick={() => this.props.showModal(record)}>编辑</a>
            </Pc>

            <Pc url={api.deleteSiteImgs}>
                <div style={styles.marginL10}>
                    <PopconfirmCustom
                        title={`确定要删除图片: ${record.imgName} ?`}
                        content={
                            record.url && <div>
                                <img src={record.url} style={{
                                    marginTop: "30px",
                                    maxWidth: "100%",
                                    maxHeight: "200px",
                                    boxSizing: "border-box"
                                }}/>
                            </div>
                        }
                        onPopOk={() =>
                            new Promise((resolve, reject) => {
                                this.props.dispatch({
                                    type: "batteryStation/deleteSiteImgs",
                                    payload: {
                                        id: record.id
                                    },
                                    resolve
                                })
                            }).then(res => {
                                if (res) {
                                    message.success(`删除成功`)
                                    this.props.queryChange({ random: Math.random() })
                                } else {
                                    message.error(`删除失败`)
                                }
                            })

                        }
                    >
                        <a>删除</a>
                    </PopconfirmCustom>
                </div>
            </Pc>
        </div>
    )

    fieldQuery = (val) => {
        if (!val || !val.field || !val.order) return
        const { queryChange } = this.props
        if (val)
            queryChange({
                orderByF: val.field === "intervalLengthStr" ? "interval_length" : val.field,
                isAsc: val.order === "descend" ? 0 : 1,
                random: Math.random()
            })
    }

    render() {
        const { select, selectedRowKeys, batteryStation: { siteImgsList, paginationSiteImgsList }, notShow = [], loading, ...props } = this.props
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
                    dataSource={siteImgsList}
                    columns={newColumns}
                    onChange={(pagination, filters, sorter) => {
                        this.fieldQuery(sorter)
                    }}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: paginationSiteImgsList.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        )
    }
}

export default SiteImgsTable

