/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '站长姓名', value: 'name' },
];

export const workStatus = [
    { name: '审核状态', value: '' },
    { name: '待审核', value: 0 },
    { name: '已通过', value: 1 },
    { name: '已拒绝', value: 2 },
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
        const { keys, exportTitle, stationMasterApply: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query, beginParamName: "begin" }}
                    workStatusList={[
                        {
                            key: "status",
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
