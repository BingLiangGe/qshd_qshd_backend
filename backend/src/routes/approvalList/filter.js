/**
 * Created by C:\Users\admin on 2019/04/17.
 */

import React, { Component } from 'react';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '优惠券ID', value: 'couponId' },
    { name: '优惠券名称', value: 'name' },
];

export const workStatus = [
    { name: '状态', value: '' },
    { name: '进行中', value: 0 },
    { name: '待审核', value: 1 },
    { name: '已结束', value: 2 },
    { name: '已拒绝', value: 3 },
    { name: '待发布', value: 4 },
    { name: '已下架', value: 5 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'couponId',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, approvalList: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "couponId" }) }) }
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
                />
            </div>
        );
    }
}

export default IndexFilter;
