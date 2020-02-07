/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"
import { columns } from "./table"
import { keyInputChange } from "@/utils/util"


export const options = [
    { name: '站长姓名', value: 'name' },
    { name: '站长ID', value: 'stationId' },
    { name: '手机号码', value: 'mobile' },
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
        const { keys, exportTitle, stationMasterList: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "stationId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                />
            </div>
        );
    }
}

export default IndexFilter;
