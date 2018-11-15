/**
 * Created by C:\Users\CH_Wang on 2018/11/13.
 */

import React, { Component } from 'react';
import { Button } from 'antd';
import DateRange, {dayToMoment} from "../../components/dateRange";
import Export from '../../components/export';
import { columns } from './table';

const styles = {
	main: {
		margin: '1em 0',
		marginBottom: '3.7em'
	},
	select: {
		width: '10em'
	},
	input: {
		width: '16em',
		margin: '0 1em'
	},
	dr: {
		display: 'inline-block',
		paddingLeft: '1em',
		paddingRight: '1em',
	},
	but: {
		marginRight: '1em'
	},
	s: {
		float: 'right'
	},
	rd: {
		float: 'right',
		paddingTop: '10px',
		paddingRight: '1em'
	},
	searchBox: {
		padding: '10px',
		borderRadius: '6px'
	}
};

class IndexFilter extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
      dateRange: dayToMoment(1),
		};
	}

	getQueryData(reload) {
    const { key, keyWord, workStatusKey,dateRange } = this.state;
    return {
      [key]: keyWord,
      status: workStatusKey,
      random: reload === 1 ? Math.random() : undefined,
      startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD') : '',
      endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD') : '',
      mac:this.props.recordDay.mac,
      isSearch:1,
    };
  }


	search = (reload) => {
		// 收集参数，调用上层
		const data = this.getQueryData(reload);
		this.props.query(data);
	}

  dateChange = dateRange => {
    this.setState({ dateRange });
  }

	reset = () => {
		// 清理参数，调用上层
		this.setState({

		}, this.search);
	}

	render() {
		const { dateRange} = this.state;
		const { keys, exportTitle, recordDay: { tableDisplay } } = this.props;
		return (
			<div style={styles.main}>
				<div style={styles.searchBox}>
          <DateRange
            defaultRange={[1, 7, 30, 0]}
            value={dateRange}
            style={styles.dr}
            onChange={this.dateChange}
          />
					<div style={styles.s}>
						<Button
							type="primary"
							style={styles.but}
							onClick={this.search}
							icon="search"
							className="search"
						>搜索</Button>
						<Button onClick={this.reset} icon="sync">重置</Button>
					</div>
				</div>
				<div style={styles.rd}>
					<Export
						columns={columns}
						title={exportTitle}
						queryData={this.getQueryData()}
						tableDisplay={tableDisplay}
						ids={keys}
					/>
				</div>
			</div>
		);
	}
}

export default IndexFilter;
