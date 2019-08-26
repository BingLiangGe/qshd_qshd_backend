/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


const options = [
    { name: '充值单号', value: 'chargeNo' },
    { name: '用户昵称', value: 'nickName' },
    { name: '用户ID', value: 'userId' }
];

const defaultState = {
    key: 'chargeNo',
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = { ...defaultState };
    }

    render() {
        const { key, dateRange } = this.state;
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
                        beginParamName: "begin",
                        endParamName: "end"
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                    }}
                />
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
