/**
 * 角色表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import moment from 'moment';
import getPagination from '../../components/pagination';
import { getItem, onSetItemDecorator } from '../../components/export';
import { tableScrollWidth } from "@/configs/config"

const styles = {
    icon: {
        fontSize: '16px',
        marginRight: '1em'
    }
};

export const columns = [
    {
        title: '投放点名称',
        dataIndex: 'name',
        key: 'name',
        prefix: 'deviceLaunchArea'
    },
    {
        title: '地址',
        dataIndex: 'region',
        key: 'region'
    },
    {
        title: '设备数',
        dataIndex: 'deviceCount',
        key: 'deviceCount'
    },
    {
        title: '当前归属',
        dataIndex: 'currentOwner',
        key: 'currentOwner'
    }
];

@onSetItemDecorator
class MyTable extends Component {
    constructor(props, context) {
        super(props, context);

        this.columns = columns.concat({
            title: '操作',
            key: 'opt',
            render: this.renderOpt
        });
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => {
        return <a onClick={() => this.props.edit(record)}>详情</a>;
    }

    render() {
        const { list, edit, selectKeys, total, page, onPageChange, onShowSizeChange, ...props } = this.props;
        const rowSelection = edit ? {
            onChange: this.onChange,
            selectedRowKeys: selectKeys
        } : null;
        const newColumns = this.getColumns(this.columns)
        return (
            <Table
                scroll={tableScrollWidth(newColumns.length)}
                dataSource={list}
                columns={newColumns}
                pagination={getPagination({
                    current: page,
                    onChange: onPageChange,
                    onShowSizeChange,
                    total
                })}
                rowSelection={rowSelection}
                {...props}
                rowKey="id"
            />
        );
    }
}

MyTable.propTypes = {

};

export default MyTable;
