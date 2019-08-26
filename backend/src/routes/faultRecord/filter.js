/**
 * Created by C:\Users\CH_Wang on 2018/11/19.
 */

import React, { Component } from 'react';
import { columns } from './table';
import FillterComponent from "@/components/pages/FillterComponent"

export const options = [
    { name: '站点名称', value: 'name' },
    { name: '操作名称', value: 'userName' },
    // { name: '当前位置', value: 'location' },
];

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '已启用', value: 0 },
    { name: '已禁用', value: 1 },
    { name: '开空仓', value: 4 },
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
        const { keys, exportTitle, faultRecord: { tableDisplay } } = this.props;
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
                    workStatusList={[
                        {
                            key: "type",
                            options: workStatus,
                            initKey: "",
                        },
                    ]}
                />
            </div>
        );
    }
}

export default IndexFilter;
