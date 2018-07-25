/**
 * 押金列表
 */
import React, { Component } from 'react';
import DepositList from './depositList';
import { connect } from 'dva';

class Deposit extends Component {

    componentWillUnmount() {
        const { dispatch } = this.props;
        dispatch({
            type: 'deposit/reset'
        });
    }

    render() {
        return (
            <div className="content-inner">
                    <h2>押金列表</h2>
                    <DepositList exportTitle="depositListExport" />
            </div>
        );
    }
}

export default connect(
    ({ deposit }) => ({ deposit })
)(Deposit);
