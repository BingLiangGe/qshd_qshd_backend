import React, { Component } from 'react';
import { dayToMoment } from "../../components/dateRange";
import { connect } from 'dva';
import FillterComponent from "@/components/pages/FillterComponent"


const options = [
    { name: '用户呢称', value: 'nickName' },
    { name: '内容', value: 'content' }
];

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'nickName',
            dateRange: dayToMoment(0),
        };
    }

    render() {
        const { key, dateRange } = this.state;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{
                        dateRange,
                        defaultRange: [7, 30, 0],
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "begin",
                        endParamName: "end"
                    }}
                />
                <h3>反馈列表</h3>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
