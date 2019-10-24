/**
 * Created by C:\Users\admin on 2019/06/10.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"
import { columns } from "./table"


export const options = [
    { name: '姓名', value: 'name' },
];

export const workStatus = [
    { name: '状态', value: '' },
    { name: '待处理', value: 1 },
    { name: '已处理', value: 2 },
    { name: '已拒绝', value: 3 },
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
        const { keys, exportTitle, stationCashOut: { tableDisplay } } = this.props;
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
                    }}
                    workStatusList={[
                        {
                            key: "status",
                            options: workStatus,
                            initKey: "",
                        },
                    ]}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                />
            </div>
        );
    }
}

export default IndexFilter;
