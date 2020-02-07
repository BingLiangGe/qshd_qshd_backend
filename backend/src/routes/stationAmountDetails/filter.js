/**
 * Created by C:\Users\Peng on 2020/02/07.
 */

import React, { Component } from 'react';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '骑手ID', value: 'inviteeId' },
    { name: '手机号码', value: 'mobile' },
    { name: '骑手名称', value: 'name' },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'inviteeId',
        };
    }

    render() {
        const { key } = this.state;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={ {
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "inviteeId" }) })
                        }
                    } }
                    searchDateRange={ {} }
                    searchButtons={ {
                        searchCallBack: this.props.query
                    } }
                />
            </div>
        );
    }
}

export default IndexFilter;
