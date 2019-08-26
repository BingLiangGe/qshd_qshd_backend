/**
 * Created by C:\Users\admin on 2019/02/13.
 */

import React, { Component } from 'react';
import { columns } from './table';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '用户ID', value: 'userId' },
    { name: '月卡单号', value: 'orderNo' },
];

let workStatus = [
    { name: '活动地区', value: '' },
    { name: '全地区', value: '全地区' },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, monthlyCardRefundRecord: { tableDisplay }, monthlyFreezing: { cityMsg } } = this.props;
        if (cityMsg && cityMsg.length) {
            workStatus = [...workStatus, ...cityMsg];
        }
        return (
            <div className="filterPageMain">
                {
                    cityMsg && (cityMsg.length > 1) ?
                        <FillterComponent
                            searchInput={{
                                options,
                                key,
                                onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                            }}
                            searchDateRange={{}}
                            searchButtons={{
                                searchCallBack: this.props.query,
                                beginParamName: "startTime",
                            }}
                            exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                            workStatusList={[
                                {
                                    key: "city",
                                    options: workStatus,
                                    initKey: "",
                                },
                            ]}
                        />
                        : null
                }
            </div>
        );
    }
}

export default IndexFilter;
