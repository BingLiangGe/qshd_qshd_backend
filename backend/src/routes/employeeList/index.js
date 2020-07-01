/**
 * 消息列表
 */
import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import { defaultData } from '../../services/employeeList'
import { detail } from '../../services/accountDetails';
import { message } from 'antd'

@shouldComponentUpdate
class EmployeeList extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            companyInfo: {},
            queryData: {
                status: ''
            }
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query()
        }
    }
    async componentDidMount() {
        const res = await detail();
        if (res.code === '200') {
            this.setState({companyInfo: res.data})
        } else {
            message.error(res.message)
        }
    }
    query() {
        // 请求数据
        const { dispatch } = this.props
        const { queryData } = this.state
        let data = {}
        data = { ...defaultData.query }
        data.query = queryData
        dispatch({
            type: 'employeeList/query',
            payload: data
        })
    }

    queryChange = queryData => {
        this.setState({
            queryData
        })
    }
    select = keys => {
        this.setState({
            keys
        })
    }
    delete = keys => {
        const { dispatch } = this.props
        dispatch({
            type: 'employeeList/moveIn',
            payload: {
                userIds: keys
            }
        })
    }

    deleteRows = () => {
        this.setState({
            keys: []
        })
        this.child.deleteRows()
    }
    onRef = (ref) => {
        this.child = ref
    }

    render() {
        let queryData = this.state.queryData
        const { employeeList, loading } = this.props
        let tableDisplay = []
        if (this.props.employeeList) {
            if (this.props.employeeList.tableDisplay) {
                tableDisplay = this.props.employeeList.tableDisplay
            }
        }
        if (this.props.companyId) {
            queryData.companyId = parseInt(this.props.companyId)
        }
        return (
            <div className="content-inner">
                <Filter
                    deleteRows={this.deleteRows}
                    query={this.queryChange}
                    keys={this.state.keys}
                    delete={this.delete}
                    exportTitle="userExport"
                    tableDisplay={tableDisplay}
                    showDelayDeposit={this.state.companyInfo && this.state.companyInfo.delayDeposit === 1}
                    delayCycle={this.state.companyInfo ? this.state.companyInfo.delayCycle : ''}
                />
                <Table
                    queryChange={this.queryChange}
                    onRef={this.onRef}
                    select={this.select}
                    query={queryData}
                    loading={loading}
                    exportTitle="userExport"
                />
            </div>
        )
    }
}

export default connect(
    ({ employeeList, loading }) => ({ employeeList, loading })
)(EmployeeList)
