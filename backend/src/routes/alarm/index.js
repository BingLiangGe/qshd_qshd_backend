/**
 * 警报列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Select, Row, Col } from 'antd';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import DigitalBoard from '../../components/digitalBoard';
import boardTypes from '../../components/digitalBoard/types';
import Table, { columns } from './table';
import Filter from './filter';
import { defaultData } from '../../services/alarm';
import FaultTypeBarChart from './faultTypeBarChart';
import Export from '../../components/export';
import showInHeader from '../../components/decorator/showInHeader';

const Option = Select.Option;

const styles = {
	select: {
		width: '200px',
		marginBottom: '15px'
	},
	bar: {
		border: '1px solid #ccc',
		borderRadius: '4px'
	},
	right: {
		textAlign: 'right'
	}
};

const types = boardTypes.filter(d => d.type === 'alarm');

const exportTitle = 'deviceAlarmExport';

@showInHeader(['productSelect'])
@shouldComponentUpdate
class Alarm extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query }
		};
	}

	componentWillMount() {
		// 请求数据
		this.props.dispatch({
			type: 'alarm/queryName',
			payload: this.props.productId
		});
		this.query();
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData || prevProps.productId !== this.props.productId) {
			this.query();
		}
	}

	query() {
		this.props.dispatch({
			type: 'alarm/query',
			payload: {
				productId: this.props.productId,
				...this.state.queryData,
				type: 2,
			}
		});
	}

	queryChange = data => {
		const { queryData } = this.state;
		const params = { ...queryData, ...data };
		Object.keys(params).map(p => {
			if (params[p] === null) {
				delete params[p];
			}
		});
		this.setState({ queryData: params });
	}

	pageChange = currentPage => {
		const { queryData } = this.state;
		this.setState({
			queryData: {
				...queryData,
				currentPage
			}
		});
	}

	pagesizgeChange = (current, pageSize) => {
		const { queryData } = this.state;
		this.setState({
			queryData: {
				...queryData,
				currentPage: 1,
				pageSize
			}
		});
	}

	render() {
		const { productId } = this.props;
		const { queryData } = this.state;
		return (
			<div className="content-inner">
				{/* <div>
					<Row gutter={16}>
						{
							types.map(t => (
								<Col className="gutter-row" xs={24} sm={12} md={12} lg={6}>
									<DigitalBoard {...t} queryData={{ productId }} />
								</Col>
							))
						}
					</Row>
				</div>
				<div style={styles.bar}>
					<FaultTypeBarChart queryData={{ productId }} />
				</div> */}
				<Filter
					query={this.queryChange}
				/>
				{/* <div style={styles.right}>
					<Export
						columns={columns}
						title={exportTitle}
						queryData={queryData}
					/>
				</div> */}
				<Table
					query={this.queryChange}
					exportTitle={exportTitle}
					pageChange={this.pageChange}
					pagesizgeChange={this.pagesizgeChange}
				/>
			</div>
		);
	}
}

export default connect(
	({ alarm, app }) => ({ alarm, productId: app.productId })
)(Alarm);
