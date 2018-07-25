import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button } from 'antd';
import DateRange from '../../../components/dateRange';

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '6px'
    },
    select: {
        width: '10em'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    },
    head: {
        display: 'inline-block',
        fontSize: '2em',
        paddingLeft: '15px',
        marginRight: '70px'
    },
    tab: {
        display: 'inline-block'
    }
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            dateRange: []
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    search = () => {
        const { query } = this.props;
        const { dateRange } = { ...this.state };
        query({
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined
        });
    }

    reset = () => {
        this.setState({
            dateRange: ['', '']
        });
        const { query } = this.props;
        query();
    }

    render() {
        const { dateRange } = this.state;
        return (
            <div style={styles.main}>
                <DateRange
                    defaultRange={[1, 7, 30, 0]}
                    defaultValue={dateRange}
                    style={styles.dr}
                    onChange={this.dateChange}
                />
                <div style={styles.s}>
                    <Button
                        type="primary"
                        style={styles.but}

                        onClick={this.search}
                     icon="search" className="search"
                    >搜索</Button>
                    <Button onClick={this.reset} icon="sync">重置</Button>
                </div>
            </div>
        );
    }
}

Filter.propTypes = {
    query: PropTypes.func.isRequired // 搜索点击事件
};

export default Filter;
