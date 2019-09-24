/**
 * 消息列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/wxList';
import axios from 'axios'
import { config } from '../../configs';
const { appKey } = config;
import { getVersion } from '../../utils/request';
let APIV1 = '';
if (process.env.NODE_ENV !== 'production') {
    APIV1 = '/api/v1';
}

@shouldComponentUpdate
class WxList extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: { status: 1 },
            agentFlag: false
        };
    }

    componentDidMount() {
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query();
        }
    }

    query() {
        // 请求数据
        const { dispatch } = this.props;
        const { queryData } = this.state;
        let data = {};
        data = { ...defaultData.query };
        data.query = queryData;
        // if (this.props.app.agentFlag != 10) {
        //     if (this.props.app.agentFlag) {
        //         dispatch({
        //             type: 'wxList/queryAgent',
        //             payload: data
        //         });
        //     } else {
        //         dispatch({
        //             type: 'wxList/query',
        //             payload: data
        //         });
        //     }
        // }
        dispatch({
            type: 'wxList/query',
            payload: data
        });
    }

    queryChange = queryData => {
        this.setState({
            queryData
        });
    }
    select = keys => {
        this.setState({
            keys
        });
    }
    delete = val => {
        const { dispatch } = this.props;
        dispatch({
            type: 'wxList/moveIn',
            payload: val
        });
        this.select([])
    }

    render() {
        const { queryData } = this.state;
        const { wxList: { tableDisplay }, loading } = this.props;
        return (
            <div className="content-inner">
                <Filter
                    agentFlag={this.props.app.agentFlag}
                    query={this.queryChange}
                    keys={this.state.keys}
                    delete={this.delete}
                    loading={loading}
                    exportTitle="userExport"
                    tableDisplay={tableDisplay}
                />
                <Table
                    agentFlag={this.props.app.agentFlag}
                    select={this.select}
                    query={queryData}
                    loading={loading}
                    exportTitle="userExport"
                />
            </div>
        );
    }
}

export default connect(
    ({ wxList, loading, app }) => ({ wxList, loading, app })
)(WxList);
