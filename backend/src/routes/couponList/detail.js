/**
 * 优惠券详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api, defaultData } from '../../services/couponList';
import FinancialRecords from './financialRecords';
import DetailTable from './detailTable';
import DetailFilter from './detailFilter';

const TabPane = Tabs.TabPane;


class Detail extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            queryData: {},
        }
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    componentDidMount() {
        const { dispatch } = this.props
        dispatch({
            type: 'couponList/detail',
            payload: this.props.params.id
        });
    }

    render() {
        const { queryData } = this.state;
        const { couponList, loading, dispatch, params: { id } } = this.props
        const { detailData } = couponList
        return (
            <div className="content-inner">
                <FinancialRecords detailData={detailData} loading={loading} dispatch={dispatch} />
                <div>
                    <DetailFilter
                        couponList={couponList}
                        query={this.queryChange}
                        dispatch={dispatch}
                    />
                    <DetailTable
                        couponList={couponList}
                        queryData={queryData}
                        loading={loading}
                        dispatch={dispatch}
                    />
                </div>
            </div>
        );
    }
}

Detail.propTypes = {

};

export default connect(
    ({ couponList, loading }) => ({ couponList, loading })
)(Detail);
