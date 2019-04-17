/**
 * Created by C:\Users\admin on 2019/04/17.
 */

import React, { Component } from 'react';
import { Table, Popconfirm, message, Modal, Button, Input } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/approvalList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { styles } from "../couponList/table"

export const columns = [
    {
        title: '优惠券ID',
        key: 'couponId',
        dataIndex: 'couponId',
        render: t => t || "---"
    },
    {
        title: '优惠券名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '券种类',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 0 ? "返点优惠券" : t === 1 ? "天数卷" : t === 2 ? "满减券" : "---"
    },
    {
        title: '面额',
        key: 'denomination',
        dataIndex: 'denomination',
        render: t => t || "---"
    },
    {
        title: '折算单价',
        key: 'unitPrice',
        dataIndex: 'unitPrice',
        render: t => t || "---"
    },
    {
        title: '活动时间',
        key: 'grantStartTime',
        dataIndex: 'grantStartTime',
        render: (t, record) => (record.grantStartTime || "---") + " - " + (record.grantEndTime || "---")
    },
    {
        title: '活动天数',
        key: 'activityDays',
        dataIndex: 'activityDays',
        render: t => t || "---"
    },
    {
        title: '发放数量',
        key: 'grantNumber',
        dataIndex: 'grantNumber',
        render: t => t || "---"
    },
    {
        title: '总成本',
        key: 'totalCost',
        dataIndex: 'totalCost',
        render: t => t || "---"
    },
    {
        title: '状态',//0, 进行中/正常 1, 待审核 2, 已结束 3, 已拒绝 4,待发布 5，已下架
        key: 'status',
        dataIndex: 'status',
        render: t => t === 0 ? "进行中" : t === 1 ? "待审核" : t === 2 ? "已结束" : t === 3 ? "已拒绝" : t === 4 ? "待发布" : t === 5 ? "已下架" : "---"
    },
    {
        title: '操作',
        key: 'opt',
    }
];

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
            textAreaValue: "",
            approvalVisible: false,
        };
        this.queryApi = 'approvalList/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    update = (couponId, titleStatus) => {
        const { textAreaValue } = this.state
        if (titleStatus === 2 && !textAreaValue.length) {
            message.warning("请填写拒绝原因-_-")
            return
        }
        new Promise((resolve, reject) => {
            this.props.dispatch({
                type: "approvalList/update",
                payload: {
                    couponId: couponId,
                    action: titleStatus,
                    remarks: textAreaValue || ""
                },
                resolve,
            })
        }).then(res => {
            if (res) {
                if(titleStatus === 2) {
                    this.approvalCancel()
                }
                message.success(`${titleStatus === 1 ? "操作审批(同意)" : "操作审批(拒绝)"}成功`)
            } else {
                message.error(`${titleStatus === 1 ? "操作审批(同意)" : "操作审批(拒绝)"}失败`)
            }
        })
    }

    renderOpt = (text, record) => (
        <div>
            {
                record.status === 1 ?
                    <Pc url={api.update}>
                        <Popconfirm title={`确定要同意?`}
                            onConfirm={() => this.update(record.couponId, 1)} okText="确定" cancelText="取消">
                            <a>同意</a>
                        </Popconfirm>
                    </Pc>
                    : null
            }
            {
                record.status === 1 ?
                    <Pc url={api.update}>
                        <a style={{ margin: "0 10px" }} onClick={() => this.setState({ approvalVisible: record.couponId })}>拒绝</a>
                    </Pc>
                    : null
            }
            <Pc url={api.detail}>
                <Link to={`/approvalList/${record.couponId}`}>查看</Link>
            </Pc>

        </div>
    )

    textAreaChange = e => {
        let tar = e.target.value.replace(/(^\s*)|(\s*$)/g, "")
        if (tar.length > 200) {
            tar = tar.substr(0, 200)
        }
        this.setState({ textAreaValue: tar })
    }

    approvalCancel = () => {
        if (this.props.loading.effects["approvalList/update"]) {
            return
        }
        this.setState({ approvalVisible: false, textAreaValue: "" })
    }

    render() {
        const { select, selectedRowKeys, approvalList: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current, textAreaValue, approvalVisible } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        const approvalLoading = loading.effects["approvalList/update"]
        return (
            <div>
                <Table
                    dataSource={list}
                    columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
                {
                    approvalVisible ?
                        <Modal
                            maskClosable={false}
                            title="拒绝发放"
                            visible={approvalVisible}
                            onOk={() => this.update(approvalVisible, 2)}
                            onCancel={this.approvalCancel}
                            footer={[
                                <Button key="back" onClick={this.approvalCancel}>取消</Button>,
                                <Button key="submit" type="primary" loading={approvalLoading} onClick={() => this.update(approvalVisible, 2)}>拒绝</Button>,
                            ]}
                        >
                            <div>
                                <div style={styles.divTitle}><span style={styles.colorRed}>*</span>请填写拒绝原因</div>
                                <Input.TextArea
                                    placeholder="请填写拒绝原因"
                                    disabled={approvalLoading}
                                    value={textAreaValue}
                                    autosize={{ minRows: 4, maxRows: 6 }}
                                    onChange={this.textAreaChange}
                                />
                            </div>

                        </Modal>
                        : null
                }
            </div>
        );
    }
}

export default IndexTable;

