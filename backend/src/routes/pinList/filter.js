import React, { Component } from 'react';
import { connect } from 'dva';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


const options = [
    { name: '用户id', value: 'userId' },
    { name: '用户呢称', value: 'userNickName' },
    { name: '站点', value: 'cabinetName' },
    { name: '电柜mac', value: 'cabinetMac' }
];

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
        };
    }

    render() {
        const { key } = this.state;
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
                />
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
