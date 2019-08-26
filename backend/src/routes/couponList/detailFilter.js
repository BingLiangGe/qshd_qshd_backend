/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"
import { keyInputChange } from "@/utils/util"

export const options = [
    { name: '用户昵称', value: 'nickname' },
    { name: '用户ID', value: 'userId' },
    { name: '城市', value: 'city' },
];

export const workStatus = [//1：已领取  2:已使用 7 失效
    { name: '使用状态', value: '' },
    { name: '已领取', value: 1 },
    { name: '已使用', value: 2 },
    { name: '失效', value: 7 },
];

class DetailFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'nickname',
        };
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible, dateRange } = this.state;
        const { couponList } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    workStatusList={[
                        {
                            key: "used",
                            options: workStatus,
                            initKey: "",
                        },
                    ]}
                />
            </div>
        );
    }
}

export default DetailFilter;
