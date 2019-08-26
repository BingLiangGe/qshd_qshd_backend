/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '操作时间',
        dataIndex: 'ctime',
        render: text => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : '---',
        key: 'ctime'
    },
    {
        title: 'mac',
        dataIndex: 'cabinetMac',
        key: 'cabinetMac'
    },
    {
        title: '内容',
        dataIndex: 'returnCabinetPassword',
        key: 'returnCabinetPassword'
    },
    {
        title: '日志类型',
        dataIndex: 'type',
        key: 'type',
        render: text => text === 1 ? "下发数据" : text === 2 ? "上报数据" : text === 3 ? "重启上报" : "---"
    },
    // {
    //   title: '操作',
    //   key: 'opt',
    // },
];

@tableDecorator
class DevicePasswordRecording extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData },
            current: 1,
            size: 20,
        };
        this.queryApi = 'batteryStation/devicePassworldNotes';
    }

    render() {
        const { batteryStation: { devicePassworList, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const newColumns = columns
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={devicePassworList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        );
    }
}

DevicePasswordRecording.propTypes = {

};

export default DevicePasswordRecording;

