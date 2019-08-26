/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React, { Component } from 'react';
import { columns } from './table';
import DateRange, { dayToMoment } from "../../components/dateRange";
import ProvinceSelect from '../../components/provinceSelect';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'userName' },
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
            key: 'userId',
            dateRange: dayToMoment(30),
        };
    }

    render() {
        const { key, dateRange } = this.state;
        const { keys, exportTitle, userIncomeDetail: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{
                        dateRange,
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "startTime"
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "provinceSelector",
                            initKey: "",
                        },
                    ]}
                />
            </div>
        );
    }
}

export default IndexFilter;
