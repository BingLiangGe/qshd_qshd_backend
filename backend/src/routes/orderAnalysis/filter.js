/**
 * 订单分析的过滤
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Input, Button } from 'antd';
import moment from 'moment';
import _ from 'lodash';
import DateRange, { dayToMoment } from '../../components/dateRange';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc'
    },
    in: {
        display: 'inline-block',
        width: '10em',
        marginRight: '1em'
    },
    but: {
        float: 'right',
        marginLeft: '1em'
    }
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);

        this.state = {
            dateRange: [],
            sno: _.get(props, 'defaultData.sno', '')
        };

        const fromDate = _.get(props, 'defaultData.fromDate');
        const toDate = _.get(props, 'defaultData.toDate');
        if (fromDate && toDate) {
            this.state.dateRange[0] = moment(fromDate);
            this.state.dateRange[1] = moment(toDate);
        }
    }

    onButtonClick = (reload) => {
        const { dateRange, sno } = this.state;
        const { onChange } = this.props;
        const queryData = {};
        if (dateRange && dateRange.length) {
            queryData.fromDate = dateRange[0].format('YYYY-MM-DD HH:mm:ss');
            queryData.toDate = dateRange[1].format('YYYY-MM-DD HH:mm:ss');
        }
        if (sno) {
            queryData.sno = sno;
        }
        queryData.random = reload === 1 ? Math.random() : undefined,
            onChange(queryData);
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    reset = () => {
        this.setState({
            dateRange: dayToMoment(7),
            sno: ''
        }, this.onButtonClick);
    }

    render() {
        const { dateRange, sno } = this.state;
        return (
            <div>
                <Input onPressEnter={this.onButtonClick} style={styles.in} placeholder="设备序列号" value={sno} onChange={e => this.setState({ sno: e.target.value })} />
                <DateRange
                    defaultRange={[7, 30, 0]}
                    value={dateRange}
                    style={styles.dr}
                    onChange={this.dateChange}
                />
                <FilterBottons search={this.onButtonClick} reset={this.reset} />
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
