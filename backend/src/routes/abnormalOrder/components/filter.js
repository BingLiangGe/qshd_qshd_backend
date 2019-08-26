import React, { Component } from 'react';
import { Select, Button, Input } from 'antd';
import { connect } from 'dva';
import { columns } from "./table"
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


const Option = Select.Option;
const flagOptions = [
    { name: '订单号', value: 'orderNo' },
    { name: '用户ID', value: 'userId' }
];

@connect(({ abnormalOrder }) => ({ abnormalOrder }))
export default class Filter extends Component {

    state = {
        key: 'orderNo',
    }

    render() {
        const { key } = this.state;
        const { abnormalOrder: { selectedRowKeys }, exportTitle } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options: flagOptions,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: (data) => {
                            const { dispatch } = this.props
                            dispatch({
                                type: 'abnormalOrder/queryList',
                                payload: data
                            });
                        }
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay: [], ids: selectedRowKeys }}
                    otherParams={{ status: -2 }}
                />
            </div>
        );
    }
}

