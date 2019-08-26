/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
 */

import React, { Component } from 'react';
import { columns } from './table';
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '站点名称', value: 'name' },
    // { name: '电池Mac', value: 'mac' },
    // { name: '当前位置', value: 'location' },
];

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '正常', value: 8 },
    { name: '故障', value: 6 },
    { name: '告警', value: 9 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, cabinetDoorFaultList: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                />
            </div>
        );
    }
}

export default IndexFilter;
