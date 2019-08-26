/**
 * Created by C:\Users\admin on 2019/01/14.
 */

import React, { Component } from 'react';
import DateRange, { dayToMoment } from '../../components/dateRange';
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '企业名称', value: 'username' },
    { name: '订单号', value: 'chargeOrderNo' },
];

export const workStatus = [
    { name: '订单类型', value: '' },
    { name: '保证金充值', value: 9 },
    { name: '余额充值', value: 8 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'username',
            dateRange: dayToMoment(1)
        };
    }

    render() {
        const { key, dateRange } = this.state;
        const { keys, exportTitle, financialRecords: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                    }}
                    searchDateRange={{
                        dateRange,
                    }}
                    workStatusList={[
                        {
                            key: "payType",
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
