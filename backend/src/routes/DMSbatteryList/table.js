/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/DMSbatteryList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { getDeviceStatus } from '../../utils/util';
import moment from "moment";
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    // {
    // 	title: 'MAC',
    // 	dataIndex: 'mac',
    // 	key: 'mac',
    // },
    {
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode',
        render: text => text || "---",
    },
    {
        title: 'mac',
        dataIndex: 'mac',
        key: 'mac',
        render: text => text || "---",
    },
    {
        title: '最新信息时间',
        dataIndex: 'utime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---",
        key: 'utime'
    },
    {
        title: '入库时间',
        dataIndex: 'ctime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---",
        key: 'ctime'
    },
    {
        title: '当前状态',
        dataIndex: 'status',
        key: "status",
        render: v => {
            let statusName = ""
            switch (v) {
                case 0:
                    statusName = "入库"
                    break;
                case 1:
                    statusName = "出库"
                    break;
                case 2:
                    statusName = "服务中-换电柜中"
                    break;
                case 3:
                    statusName = "服务中-订单中"
                    break;
                case 4:
                    statusName = "服务中-订单中-运营结束"
                    break;
                case 5:
                    statusName = "报修"
                    break;
                case 6:
                    statusName = "运营人手中"
                    break;
                case 7:
                    statusName = "已返厂"
                    break;
                case 8:
                    statusName = "丢失"
                    break;
                case 9:
                    statusName = "未知"
                    break;
                case 10:
                    statusName = "可疑"
                    break;
                default:
                    statusName = "---"
                    break;
            }
            return statusName
        }
    },
    {
        title: '备注',
        dataIndex: 'remarkInfo',
        key: 'remarkInfo',
        render: text => text || "---",
    },
    {
        title: '负责人',
        dataIndex: 'userName',
        key: 'userName',
        render: text => text || "---",
    },
    // {
    // 	title: '操作',
    // 	key: 'opt',
    // }
];

const cancellationTimeRender = {
    title: '注销时间',
    dataIndex: 'cancellationTime',
    render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---",
    key: 'cancellationTime'
}

@tableDecorator
@onSetItemDecorator
class DeviceTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,

        };
        this.queryApi = 'DMSbatteryList/query';
    }

    columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            {/* <Link to={`/DMSbatteryList/${record.sno}`}>详情</Link> */}
            <Link to={`/DMSbatteryList/${record.barCode}`}>详情</Link>
        </div>
    )

    componentWillUpdate(nextProps, nextState) {
        const { queryData } = nextProps
        columns.forEach((item, index) => {
            if (item.key === "cancellationTime" && !queryData.showcancelTime) {
                columns.splice(index, 1)
                return
            }
        })
        if (!columns.find(_=>_.key === "cancellationTime") && queryData.showcancelTime) {
            columns.push(cancellationTimeRender)
        }
    }

    render() {
        const { select, selectedRowKeys, queryData, DMSbatteryList: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;

        const showColumns = columns.map(
            c => c.key === 'opt' ?
                { ...c, render: (text, record) => this.renderOpt(text, record) }
                : c
        );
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
                    rowKey="sno"
                />
            </div>
        );
    }
}

DeviceTable.propTypes = {

};

export default DeviceTable;

