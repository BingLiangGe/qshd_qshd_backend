/**
 * 公告详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api, defaultData } from '../../services/miniAppAannouncement';
import BaseForm from './baseForm';

const TabPane = Tabs.TabPane;


@connect(({ app }) => ({ user: app.user }))
class Detail extends React.Component {
	componentDidMount() {
		const { dispatch } = this.props
		dispatch({
			type: 'miniAppAannouncement/detail',
			payload: { ...defaultData, query: { id: this.props.params.id } }
		});
	}

	render() {
		const { miniAppAannouncement: { detailData }, loading } = this.props
		return (
			<div className="content-inner">
				<BaseForm detailData={detailData} loading={loading} />
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(
	({ miniAppAannouncement, loading }) => ({ miniAppAannouncement, loading })
)(Detail);
