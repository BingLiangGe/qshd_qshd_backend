/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react';
import { Table, Modal, Form } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/firmwareUpdate';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";
import PermissionControl from '../../components/permissionControl';
import { tableScrollWidth } from "@/configs/config"


export const columns = [
    {
        title: '固件ID',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---"
    },
    {
        title: '版本名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '版本号',
        key: 'version',
        dataIndex: 'version',
        render: t => t || "---"
    },
    {
        title: '固件类型',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 0 ? "柜子apk" : t === 1 ? "单元仓固件" : t === 2 ? "消防固件" : t === 3 ? "系统固件" : t === 4 ? "水泵固件"
            : t === 5 ? "二代电池2G模块"
                : t === 6 ? "二代电池BMS"
                    : "---"
    },
    {
        title: '备注',
        key: 'content',
        dataIndex: 'content',
        width: "8%",
        render: t => t || "---"
    },
    {
        title: '路径',
        key: 'path',
        dataIndex: 'path',
        width: "13%",
        render: t => t || "---"
    },
    {
        title: '下载地址',
        key: 'downLoadUrl',
        dataIndex: 'downLoadUrl',
        width: "13%",
        render: t => t || "---"
    },
    {
        title: '是否验证',
        key: 'status',
        dataIndex: 'status',
        render: t => t === 0 ? "否" : t === 1 ? "是" : "---"
    },
    // {
    // 	title: '是否删除',
    // 	key: 'isDeleted',
    // 	dataIndex: 'isDeleted',
    // 	render: t => t === 0 ? "否" : t === 1 ? "是" : "---"
    // },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '校验码',
        key: 'checkSum',
        dataIndex: 'checkSum',
        render: t => t || "---"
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
        };
        this.queryApi = 'firmwareUpdate/query';
        let newColumns = []
        columns.forEach(item => {
            if (item.key !== 'path' && item.key !== 'downLoadUrl') {
                newColumns.push(item)
            }
        })
        this.columns = newColumns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    showVerificationModal = (id) => {
        const { dispatch } = this.props
        dispatch({
            type: "firmwareUpdate/set",
            payload: {
                verificationVisible: {
                    id
                }
            }
        })
    }

    renderOpt = (text, record) => (
        <div>
            <PermissionControl url="/device/cabinet/ota/package/verify">
                <a onClick={ () => this.showVerificationModal(record.id) } style={ { marginRight: "10px" } }>验证</a>
            </PermissionControl>
            <Link to={ `/firmwareUpdate/${ record.id }` }>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, firmwareUpdate: { list, pagination }, notShow = [], loading, dispatch, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={ tableScrollWidth(newColumns.length) }
                    dataSource={ list }
                    columns={ newColumns }
                    pagination={ getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    }) }
                    rowSelection={ rowSelection }
                    loading={ loading.effects[this.queryApi] }
                    { ...props }
                    rowKey="id"
                />
            </div>
        );
    }
}

export default IndexTable;

