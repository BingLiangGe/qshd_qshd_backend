/**
 * 微信用户详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/approvalList';


class Detail extends React.Component {

    componentDidMount() {
        const { dispatch } = this.props;
        const { id } = this.props.params;
        dispatch({
            type: 'approvalList/detail',
            payload: id
        });
    }

    render() {
        const { params: { id }, loading, approvalList: { detailData } } = this.props;
        return (
            <div className="content-inner">
                11111111
			</div>
        );
    }
}

Detail.propTypes = {

};

export default connect(
    ({ approvalList, loading }) => ({ approvalList, loading })
)(Detail);
