import React from 'react';
import AreaSelect from '../../components/areaSelect';
import DateRange, { dayToMoment } from '../../components/dateRange';


const styles = {
	dr: {
		display: 'inline-block',
	},
}


class exportItem extends React.Component {

	constructor(props) {
		super(props)
		this.state = {
			dateRange: dayToMoment(1),
		}
	}

	dateChange = dateRange => {
		this.setState({ dateRange });
	}

	render() {
		const { dateRange } = this.state
		return (
			<div>
				<div style={{ margin: "10px 0" }}>
					<DateRange
						defaultRange={[1, 7, 30, 0]}
						value={dateRange}
						style={styles.dr}
						onChange={dateRange => { this.props.getTime(dateRange); this.dateChange(dateRange) }}
					/>
				</div>
				<AreaSelect
					style={{ marginBottom: "10px" }}
					onChange={d => this.props.getCity(d)}
					placeholder="请选择所属行政区"
				/>
			</div>
		)
	}
}

export default exportItem;