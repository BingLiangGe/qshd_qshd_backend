/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table, Modal, message } from 'antd';
import { Link } from 'dva/router';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { getOnlineStatus } from '../../utils/util';
import services, { defaultData } from '../../services/batteryStation';
import { isSuccess } from '../../configs/error';
import { tableScrollWidth } from "@/configs/config"

const { confirm } = Modal;

export const columns = [
    {
        title: '站点名称',
        dataIndex: 'name',
        key: 'name',
        render: t => t !== null ? t : "---"
    },
    {
        title: '所属行政区',
        dataIndex: 'region',
        key: 'region',
        render: t => t !== null ? t : "---"
    },
    {
        title: '通讯模组MAC',
        dataIndex: 'mac',
        key: 'mac',
        render: t => t !== null ? t : "---"
    },
    {
        title: '版本号',
        dataIndex: 'version',
        key: 'version',
        width: 150,
        render: t => t !== null ? t : "---"
    },
    {
        title: '柜子版本',
        dataIndex: 'oneOrTwoCabinet',
        key: 'oneOrTwoCabinet',
        render: t => t !== null ? t : "---"
    },
    {
        title: '柜门',
        dataIndex: 'doors',
        key: 'doors',
        render: t => t !== null ? t : "---"
    },
    {
        title: '当前电池',
        dataIndex: 'batterys',
        key: 'batterys',
        render: t => t !== null ? t : "---"
    },
    {
        title: '电量阈值',
        dataIndex: 'borrowBarValue',
        key: 'borrowBarValue',
        render: t => t !== null ? t : "---"
    },
    {
        title: '备注',
        dataIndex: 'remarks',
        key: 'remarks',
        render: t => t !== null ? t : "---"
    },
    /*  {
        title: '电费结算日',
        dataIndex: 'settlementDay',
        key: 'settlementDay'
      },
      {
        title:'本月度数',
        dataIndex:'sumDayuse',
        key:'sumDayuse'
      },*/
    {
        title: '可借电池',
        dataIndex: 'borrowAvail',
        key: 'borrowAvail',
        render: t => t !== null ? t : "---"
    },
    {
        title: '可还电池',
        dataIndex: 'repayAvail',
        key: 'repayAvail',
        render: t => t !== null ? t : "---"
    },
    {
        title: '电表(kWh)',
        dataIndex: 'energy',
        key: 'energy',
        render: t => t !== null ? t : "---"
    },
    {
        title: '绑定用户',
        dataIndex: 'validUserCount',
        key: 'validUserCount',
        render: t => t !== null ? t : "---"
    },
    {
        title: '在线状态',
        dataIndex: 'onlineStatus',
        render: getOnlineStatus,
        key: 'onlineStatus'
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
        this.queryApi = 'batteryStation/query';
    }

    columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    unLock = (record) => {
        confirm({
            title: '解除锁定',
            content: '确定要解除锁定吗?',
            onOk: () => this.confirmUnlock(record),
        });
    }

    confirmUnlock = async (record) => {
        const res = await services.unLockDevice(record.sno);
        if (isSuccess(res)) {
            message.success('解除锁定成功');
        } else message.error(res.message);
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/batteryStation/${record.sno}?version=${record.hwVer}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, batteryStation: { list, pagination }, notShow = ["remarks"], loading, ...props } = this.props;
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

