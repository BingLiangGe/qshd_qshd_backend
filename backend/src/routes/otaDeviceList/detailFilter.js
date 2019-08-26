/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import React, { Component } from 'react';
import DateRange, { dayToMoment } from '../../components/dateRange';
import FillterComponent from "@/components/pages/FillterComponent"


// export const options = [
// 	{ name: '设备MAC', value: 'mac' },
// 	{ name: '设备ID', value: 'aaaa' },
// ];

export const workStatus = [
    { name: '类型', value: "" },
    { name: '心跳', value: 0 },
    { name: '订单', value: 1 },
    { name: '离线', value: 2 },
    { name: '在线', value: 3 },
    { name: '其它', value: 4 },
    { name: '异常', value: 5 },
];

export const workStatusFrom = [
    { name: '来自哪里', value: "" },
    { name: '柜子', value: 0 },
    { name: '服务器', value: 1 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'mac',
            dateRange: dayToMoment(1),
        };
    }

    render() {
        const { key, dateRange } = this.state;
        const { keys, exportTitle, otaDeviceList: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    // searchInput={{
                    //     options,
                    //     key,
                    // }}
                    searchDateRange={{ dateRange }}
                    searchButtons={{ searchCallBack: this.props.query }}
                    workStatusList={[
                        {
                            key: "log_type",
                            options: workStatus,
                            initKey: "",
                        },
                        {
                            key: "log_from",
                            options: workStatusFrom,
                            initKey: "",
                        },
                    ]}
                />
            </div>
        );
    }
}

export default IndexFilter;
