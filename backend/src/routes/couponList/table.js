/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React, { Component } from 'react'
import { Table, Popconfirm, message, Modal, Button, Input, notification, Radio, Icon } from 'antd'
import { Link } from 'dva/router'
import { api, defaultData } from '../../services/couponList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import Pc, { isReleaseVersion } from '@/components/permissionControl'
import "./index.less"
import InputEnterTags from "../../components/InputEnterTags"
import feedback from '../../models/feedback'
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

export const styles = {
    divTitle: {
        fontWeight: "bold",
        marginBottom: "10px"
    },
    colorRed: {
        color: "red",
        marginRight: "2px"
    },
    iconColor: {
        color: "#03A7F0"
    }
}

export const columns = [
    {
        title: '红包活动ID',
        key: 'couponId',
        dataIndex: 'couponId',
        render: t => t || "---"
    },
    {
        title: '红包名称',
        key: 'name',
        dataIndex: 'name',
        render: (t, r) => t ?
            (
                r.giveType === 0 ?
                    <div><Icon type="share-alt" style={styles.iconColor} title="可转赠"/>&nbsp;{t}</div>
                    : t
            )
            : "---"
    },
    {
        title: '面额',
        key: 'denomination',
        dataIndex: 'denomination',
        render: t => t || "---"
    },
    {
        title: '类型',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 1 ? "天数卷" : t === 2 ? "现金券" : t === 3 ? "用户领取" : "---"
    },
    {
        title: '已发/剩余/总量',
        key: 'grantNumber',
        dataIndex: 'grantNumber',
        render: (t, record) => {
            let str = null
            if (record.grantCondition === 3) {
                str = (t || 0) + "/无限/无限"
            } else {
                str = (t || 0) + "/" + (record.surplusMumber || 0) + "/" + (record.couponNumber || 0)
            }
            return <Link to={`/couponList/${record.couponId}`} title="点击查看详情" style={{ margin: "0 10px" }}>{str}</Link>
        }
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '开始时间',
        key: 'startTime',
        dataIndex: 'startTime',
        render: t => t || "---"
    },
    {
        title: '结束时间',
        key: 'endTime',
        dataIndex: 'endTime',
        render: t => t || "---"
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        render: t => t === 0 ? "发布中" : t === 1 ? "待审核" : t === 2 ? "已结束" : t === 3 ? "已拒绝" : t === 4 ? "待发布" : t === 5 ? "已下架" : t === 6 ? "已取消" : "---"
    },
    {
        title: '操作',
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
            current: 1, size: 20,
            grantVisible: false,
            tagsValue: [],//发放ID List
            textAreaValue: "",//发放原因
            grantType: 0 // 发放类型
        }
        this.queryApi = 'couponList/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    grantCoupon = (couponId) => {
        const { tagsValue, textAreaValue, grantType } = this.state
        if (!tagsValue.length) {
            message.warning("请填写发放用户ID")
            return
        }
        if (!textAreaValue.length) {
            message.warning("请填写发放原因")
            return
        }
        new Promise((resolve, reject) => {
            this.props.dispatch({
                type: "couponList/grant",
                payload: {
                    couponId,
                    remarks: textAreaValue,
                    ids: tagsValue,
                    grantType
                },
                resolve
            })
        }).then(res => {
            const NodeItem =
                res ? res.split(";").map(item => {
                        return item && (
                            <div>
                                {item};
                            </div>
                        )
                    })
                    : <div>发放成功</div>
            const args = {
                message: '红包发放结果',
                description: NodeItem
            }
            notification.open(args)
            this.setState({ grantVisible: false })
        })
    }

    renderOpt = (text, record) => {
        const title = record.status === 4 ? "取消发布" : record.status === 0 ? "下架" : ""
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                {
                    record.status === 0 && record.grantCondition === 2 ?
                        <Pc url={api.grant}>
                            <a onClick={() => this.setState({ grantVisible: record.couponId })}>发放</a>
                        </Pc>
                        : null
                }
                <a style={{ margin: "0 10px" }} onClick={() => this.props.getDetail(record.couponId)}>详情</a>
                {
                    record.status === 4 || record.status === 0 ?
                        <Pc url={api.update}>
                            <PopconfirmCustom
                                title={`确定要${title}?`}
                                onPopOk={() =>
                                    new Promise((resolve, reject) => {
                                        this.props.dispatch({
                                            type: "couponList/update",
                                            payload: {
                                                couponId: record.couponId,
                                                status: record.status === 4 ? 6 : 5
                                            },
                                            resolve
                                        })
                                    }).then(res => {
                                        if (res) {
                                            message.success(`${title}成功`)
                                        } else {
                                            message.error(`${title}失败`)
                                        }
                                    })

                                }
                            >
                                <a>{title}</a>
                            </PopconfirmCustom>
                        </Pc>
                        : null
                }
            </div>
        )
    }

    textAreaChange = e => {
        let tar = e.target.value.replace(/(^\s*)|(\s*$)/g, "")
        if (tar.length > 200) {
            tar = tar.substr(0, 200)
        }
        this.setState({ textAreaValue: tar })
    }

    regNumber = val => {
        return val.replace(/[^0-9]/g, "")
    }

    grantCancel = () => {
        if (this.props.loading.effects["couponList/grant"]) {
            return
        }
        this.setState({ grantVisible: false, textAreaValue: "", tagsValue: "" })
    }

    render() {
        const { select, selectedRowKeys, couponList: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current, grantVisible, textAreaValue, grantType } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const grantLoading = loading.effects["couponList/grant"]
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
                    rowKey="couponId"
                />
                {
                    grantVisible ?
                        <Modal
                            title="发放红包"
                            maskClosable={false}
                            visible={grantVisible}
                            onOk={() => this.grantCoupon(grantVisible)}
                            onCancel={this.grantCancel}
                            footer={[
                                <Button key="back" onClick={this.grantCancel}>取消</Button>,
                                <Button key="submit" loading={grantLoading} type="primary"
                                        onClick={() => this.grantCoupon(grantVisible)}>确认发放</Button>
                            ]}
                        >
                            <div>
                                <div style={styles.divTitle}>
                                    <span style={styles.colorRed}>*</span>
                                    <span style={{ marginRight: "30px" }}>ID</span>
                                    <Radio.Group onChange={(e) => this.setState({ grantType: e.target.value })}
                                                 value={grantType}>
                                        <Radio value={0}>个人</Radio>
                                        <Radio value={1}>企业</Radio>
                                    </Radio.Group>
                                    <p style={{ color: "#BFBFBF", fontSize: "12px" }}>( * 如填写企业ID, 为企业所有用户发放红包,
                                        异常账号除外
                                        )</p>
                                </div>
                                <InputEnterTags
                                    setTagsValue={(val) => this.setState({ tagsValue: val })}
                                    regRules={this.regNumber}
                                    requestLoading={grantLoading}
                                />
                                <br/>
                                <div style={styles.divTitle}><span style={styles.colorRed}>*</span>说明</div>
                                <Input.TextArea
                                    placeholder="请填写说明"
                                    disabled={grantLoading}
                                    value={textAreaValue}
                                    autosize={true}
                                    onChange={this.textAreaChange}
                                />
                            </div>

                        </Modal>
                        : null
                }
            </div>
        )
    }
}

export default IndexTable

