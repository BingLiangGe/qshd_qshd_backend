import React, { Component } from 'react'
import { Card } from "antd"
import PropTypes from 'prop-types'
import HistoryUpgradeLogsTable from "./historyUpgradeLogsTable"


const styles = {
    tabs: {
        padding: '0 17px',
        marginTop: '20px'
    },
};

class HistoryUpgradeLogs extends Component {
    constructor(props) {
        super(props)
        this.state = {
            detailData: {},
            queryData: {},
        }
    }

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } });
        } else {
            this.setState({ queryData: newQueryData });
        }
    }

    render() {
        const { dispatch, loading, batteryStation } = this.props
        const { queryData } = this.state;

        return (
            <div style={styles.tabs}>
                {/* <BatteryDetailFilter
                            loading={loading}
                            batteryStation={batteryStation}
                            query={this.queryChange}
                            dispatch={dispatch}
                            exportTitle={'historyUpgradeLogsExport'}
                        /> */}
                <HistoryUpgradeLogsTable
                    batteryStation={batteryStation}
                    queryData={queryData}
                    loading={loading}
                    queryChange={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'historyUpgradeLogsExport'}
                />
            </div>
        )
    }
}

HistoryUpgradeLogs.propTypes = {

}

export default HistoryUpgradeLogs