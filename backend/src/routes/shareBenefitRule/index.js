import React, { Component } from 'react';
import Filter from './filter';
import Table from './table';
import { dayToMoment } from '../../components/dateRange';

class ShareBenefitPage extends Component {
	state = {
		selectKeys: [],
		queryData: {
			begin: dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss'),
			end: dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss')
		}
	}

	render() {
		const { selectKeys, queryData } = this.state;
		return (
			<div className="content-inner">
				<Filter
					selectKeys={selectKeys}
					clean={selectKeys => this.setState({ selectKeys })}
					onChange={data => this.setState({ queryData: data })}
					exportTitle="shareBenefitRuleExport"
				/>
				<Table
					rowSelection={{
						onChange: keys => this.setState({ selectKeys: keys }),
						selectedRowKeys: selectKeys
					}}
					queryData={queryData}
					rowKey="id"
					exportTitle="shareBenefitRuleExport"
				/>
			</div>
		);
	}
}

export default ShareBenefitPage;
