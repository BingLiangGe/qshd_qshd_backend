/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table, Button, Popconfirm } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';
import Pc from '@/components/permissionControl';
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '月份',
        dataIndex: 'section',
        // render: (text) => (moment(text).format('YYYY-MM-DD')),
        key: 'section'
    },
    {
        title: '电表度数',
        dataIndex: 'electricity',
        render: (text) => text + "Kw·h",
        key: 'electricity'
    },
    {
        title: '用电量',
        dataIndex: 'useElectricity',
        render: (text) => text + "Kw·h",
        key: 'useElectricity'
    },
    {
        title: '操作',
        key: 'opt',
    },
];

@tableDecorator
class RecordTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData },
        };
        this.queryApi = 'batteryStation/monthList';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    /*  onChanges = (sno) => {
        const {dispatch} = this.props;
        alert(sno);
        console.log(sno);
    
        dispatch({
          type: '',
          payload: {
            sno: sno
          }
        });
      }*/

    settlement = (record) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'batteryStation/settlement',
            payload: {
                sno: record.sno,
                mac: record.mac,
                section: record.section,
                electricity: record.electricity,
                useElectricity: record.useElectricity,
            }
        });
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/recordDay/day/${record.id}/${record.mac}`}>日记录</Link>
            &nbsp;&nbsp;&nbsp;
        {(record.newest) && (
                <Pc url={api.settlement}>
                    <PopconfirmCustom
                        title="确定要结算?"
                        onPopOk={() => this.settlement(record)}
                    >
                        <a style={{ marginRight: '10px' }}>结算</a>
                    </PopconfirmCustom>
                </Pc>
            )}
        </div>
    )

    render() {
        const { batteryStation: { monthList, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const showColumns = columns.map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);
        const newColumns = this.columns
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={monthList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="ctime"
                />
            </div>
        );
    }
}

RecordTable.propTypes = {

};

export default RecordTable;

