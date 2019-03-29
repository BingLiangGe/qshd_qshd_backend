/**
 * Created by C:\Users\admin on 2019/03/27.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from "./modal";

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {},
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    add = () => {
        // 新增一个OTA
        const { dispatch } = this.props;
        dispatch({
            type: 'protocol/edit',
            payload: {
                id: null,
                name: ''
            }
        });
    }

    edit = t => {
        const { loading } = this.props
        if (t && !t.id) return;
        if (!t && loading.effects["protocol/create"]) return;
        const { dispatch, history } = this.props;
        dispatch({
            type: 'protocol/edit',
            payload: t
        });
        // if (t) history.push(`/protocol/${t.id}`);
    }

    componentWillUnmount = () => {
        this.edit(null)
    }
    

    render() {
        const { queryData } = this.state;
        const { protocol, loading, dispatch } = this.props;
        const { selectedRowKeys, list, currentItem, pagination } = protocol;

        return (
            <div className="content-inner">
                <Filter
                    add={this.add}
                />
                <Table
                    edit={this.edit}
                    select={this.select}
                    protocol={protocol}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'protocolExport'}
                />
                {
                    currentItem ?
                        <Modal
                            dispatch={dispatch}
                            loading={loading}
                            data={currentItem}
                            list={list}
                            onOk={this.handleOk}
                            handleCancel={() => this.edit(null)}
                        />
                        : null
                }
            </div>
        );
    }
}

export default connect(
    ({ protocol, app, loading }) => ({ protocol, productId: app.productId, loading })
)(Index);
