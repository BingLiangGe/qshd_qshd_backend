/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '设备MAC', value: 'mac' },
    { name: '站点名称', value: 'name' },
];

export const workStatus = [
    { name: '在线情况', value: '' },
    { name: '在线', value: 1 },
    { name: '离线', value: 2 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'mac',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, otaDeviceList: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    workStatusList={[
                        {
                            key: "onlineStatus",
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
