/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { columns } from './detailTable';
import FillterComponent from "@/components/pages/FillterComponent"
import { keyInputChange } from "@/utils/util"


export const options = [
    { name: '用户名称', value: 'name' },
    { name: '用户ID', value: 'userId' },
];

export const typeOptions = [
    { name: "操作类型", value: "" },
    { name: "老用户余额统计", value: 0 },
    { name: "企业保证金统计", value: 1 },
    { name: "站长用户统计", value: 2 },
    { name: "自费月租", value: 3 },
    { name: "企业代缴月租", value: 4 },
    { name: "企业余额统计", value: 5 },
    { name: "保证金充值", value: 6 },
    { name: "站长拉新返利", value: 7 },
    { name: "企业押金扣除", value: 8 },
    { name: "用户押金扣除", value: 9 },
    { name: "用户月租扣除", value: 10 },
    { name: "月租退款", value: 11 },
    { name: "押金退款", value: 12 },
    { name: "站长提现", value: 13 },
    { name: "客服方法红包", value: 14 },
    { name: "美团返惠抵扣", value: 15 },
    { name: "老带新红包", value: 16 },
    { name: "逾期每日押金扣除", value: 17 },
    { name: "找回扣除月卡撤销", value: 18 },
    { name: "找回逾期扣款", value: 19 },
    { name: "开城活动", value: 23 },
]

export const feeTypeOptions = [
    { name: "资金类型", value: "" },
    { name: "现金", value: 0 },
    { name: "红包", value: 1 },
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, monthlyAccount: { tableDisplayDetail } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query,
                    }}
                    exportObj={{ columns, exportTitle, ids: keys }}
                    workStatusList={[
                        {
                            key: "feeType",
                            options: feeTypeOptions,
                            initKey: "",
                        },
                        {
                            key: "type",
                            options: typeOptions,
                            initKey: "",
                        },
                    ]}
                />
            </div>
        );
    }
}

export default IndexFilter;
