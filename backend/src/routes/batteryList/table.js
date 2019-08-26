/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/batteryList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { getDeviceStatus } from '../../utils/util';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: 'MAC',
        dataIndex: 'mac',
        key: 'mac',
    },
    {
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode'
    },
    {
        title: '电池剩余容量',
        dataIndex: 'power',
        render: t => t || '---',
        key: 'power'
    },
    {
        title: '在线状态',
        dataIndex: 'onlineStatus',
        render: v => v === 1 ? '在线' : '离线'
    },
    {
        title: '激活状态',
        dataIndex: 'activateStatusDesc',
        key: 'activateStatusDesc'
    },
    {
        title: '操作',
        key: 'opt',
    }
];

@tableDecorator
@onSetItemDecorator
class DeviceTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,

        };
        this.queryApi = 'batteryList/query';
    }

    columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/batteryList/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, batteryList: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        const showColumns = columns.map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);
        const newColumns = this.getColumns(showColumns.filter(c => !notShow.includes(c.key)))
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
                    rowKey="sno"
                />
            </div>
        );
    }
}

DeviceTable.propTypes = {

};

export default DeviceTable;

