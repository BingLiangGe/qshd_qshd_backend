/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '用户ID', value: 'userId' },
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
        const { keys, exportTitle, stationMasterList: { tableDisplayDetail } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                />
            </div>
        );
    }
}

export default IndexFilter;
