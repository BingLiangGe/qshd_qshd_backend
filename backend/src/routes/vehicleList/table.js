/**
 * 车辆表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/vehicleList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import { tableScrollWidth } from "@/configs/config"

export const columnsCar = [
    {
        title: '用户ID',
        dataIndex: 'userId',
        key: 'userId',
        render: t => t || '---',
    },
    {
        title: '车架号',
        dataIndex: 'frameNumber',
        key: 'frameNumber',
        render: t => t || '---',
    },
    {
        title: '车牌号',
        dataIndex: 'licensePlateNumber',
        key: 'licensePlateNumber',
        render: t => t || '---',
    },
    {
        title: '所属商',
        dataIndex: 'affiliatedEnterprises',
        key: 'affiliatedEnterprises',
        render: t => t || '---',
    },
    {
        title: '当前绑定用户手机',
        dataIndex: 'mobile',
        key: 'mobile',
        render: t => t || '---',
    },
    {
        title: '更新时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: (text) => {
            return text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---";
        },
    },
    {
        title: '操作',
        key: 'opt',
    }
];
export const columnsDetail = [
    {
        title: '车牌号',
        dataIndex: 'licensePlateNumber',
        key: 'licensePlateNumber',
        render: t => t || '---',
    },
    {
        title: '用户电话',
        dataIndex: 'mobile',
        key: 'mobile',
        render: t => t || '---',
    },
    {
        title: '用户昵称',
        dataIndex: 'username',
        key: 'username',
        render: t => t || '---',
    },
    {
        title: '绑定时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: (text) => {
            return moment(text).format('YYYY-MM-DD HH:mm:ss');
        },
    },
    {
        title: '更新时间',
        dataIndex: 'utime',
        key: 'utime',
        render: (text) => {
            return moment(text).format('YYYY-MM-DD HH:mm:ss');
        },
    }
];

@tableDecorator
@onSetItemDecorator
class DeviceTable extends Component {
    constructor(props, context) {
        super(props, context);
        const { status } = this.props
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = status ? 'vehicleList/detail' : 'vehicleList/query';
    }

    columns = (status ? columnsDetail : columnsCar).map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/vehicleList/${record.frameNumber}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, vehicleList: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        const showColumns = (this.props.status ? columnsDetail : columnsCar).map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);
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
                    rowKey="licensePlateNumber"
                />
            </div>
        );
    }
}

DeviceTable.propTypes = {

};

export default DeviceTable;

