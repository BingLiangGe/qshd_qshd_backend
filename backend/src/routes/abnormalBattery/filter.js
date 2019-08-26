/**
 * Created by C:\Users\admin on 2019/01/25.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '电池条码', value: 'orderBaSn' },
    { name: '站点名称', value: 'deviceSnoName' },
    // { name: '负责人', value: 'username' },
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
            key: 'orderBaSn',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, abnormalBattery: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "startTime",
                    }}
                />
            </div>
        );
    }
}

export default IndexFilter;
