/**
 * Created by C:\Users\admin on 2019/03/27.
 */

import React, { Component } from 'react';
import { Table, Button, Modal } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/protocol';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";
import RichText from "../../components/richText";
import classess from "./index.less"
import { tableScrollWidth } from "@/configs/config"

const styles = {
    marginR: {
        marginRight: "10px",
    }
}

export const columns = [
    {
        title: '协议ID',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---"
    },
    {
        title: '协议名称',
        width: "30%",
        key: 'protocolName',
        dataIndex: 'protocolName',
        render: t => t || "---"
    },
    {
        title: '协议编号',
        width: "20%",
        key: 'protocolNumber',
        dataIndex: 'protocolNumber',
        render: t => t || "---"
    },
    {
        title: '协议类型',
        key: 'protocolType',
        dataIndex: 'protocolType',
        render: t => t || "---"
    },
    // {
    //     title: '协议内容',
    //     width: "40%",
    //     key: 'protocolInfo',
    //     dataIndex: 'protocolInfo',
    // },
    {
        title: '更新时间',
        key: 'utime',
        dataIndex: 'utime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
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
            showInfoDetail: false,
            protocolInfo: null,
        };
        this.queryApi = 'protocol/query';
        this.columns = columns.map(c => {
            return c.key === 'opt' ? { ...c, render: this.renderOpt } : c.key === 'protocolInfo' ? { ...c, render: this.renderInfo } : c
        });
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderInfo = (t, record) => {
        return t ? <div
            className={classess.renderItemHover}
            title="点击查看/滚动查看"
            dangerouslySetInnerHTML={{ __html: t }}
            style={{ maxHeight: "100px", overflowY: "auto" }}
            onClick={() => { this.showInfoModal(t) }}
        /> : "---"
    }

    renderOpt = (text, record) => (
        <div>
            <a onClick={() => { this.showInfoModal(record.protocolInfo) }} style={styles.marginR}>预览</a>
            <a onClick={e => this.props.edit(record)}>编辑</a>
        </div>
    )

    showInfoModal = (protocolInfo) => {
        this.setState({ protocolInfo, showInfoDetail: true })
    }

    render() {
        const { select, selectedRowKeys, protocol: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current, showInfoDetail, protocolInfo } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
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
                    rowKey="id"
                />
                {
                    showInfoDetail ?
                        <Modal
                            title={'查看协议'}
                            visible={showInfoDetail}
                            maskClosable={false}
                            width="80%"
                            style={{ top: "10%", height: "80%" }}
                            bodyStyle={{ height: "100%" }}
                            onCancel={() => this.setState({ showInfoDetail: false, protocolInfo: null })}
                            footer={[
                                <Button key="back" onClick={() => this.setState({ showInfoDetail: false, protocolInfo: null })}>取消</Button>,
                            ]}
                        >
                            <RichText protocolInfo={protocolInfo} />
                        </Modal>
                        : null
                }
            </div>
        );
    }
}

export default IndexTable;

