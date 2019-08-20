/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from "./modal";
import VerificationModal from "./verificationModal"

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

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'firmwareUpdate/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    edit = t => {
        const { loading } = this.props
        if (t && !t.id) return;
        if (!t && loading.effects["firmwareUpdate/create"]) return;
        const { dispatch, history } = this.props;
        dispatch({
            type: 'firmwareUpdate/edit',
            payload: t
        });
        if (t) history.push(`/firmwareUpdate/${t.id}`);
    }

    add = () => {
        // 新增一个OTA
        const { dispatch } = this.props;
        dispatch({
            type: 'firmwareUpdate/edit',
            payload: {
                id: null,
                name: ''
            }
        });
    }

    handleOk = t => {
        // 保存更改
        const { dispatch } = this.props;
        const action = {
            type: 'firmwareUpdate/create',
            payload: t
        };
        if (t.id) {
            action.type = 'firmwareUpdate/update';
        }
        dispatch(action);
    }

    render() {
        const { queryData } = this.state;
        const { firmwareUpdate, loading, dispatch } = this.props;
        const { selectedRowKeys, list, currentItem, verificationVisible } = firmwareUpdate;

        return (
            <div className="content-inner">
                <Filter
                    loading={loading}
                    new={this.add}
                    keys={selectedRowKeys}
                    select={this.select}
                    firmwareUpdate={firmwareUpdate}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'firmwareUpdateExport'}
                />
                <Table
                    select={this.select}
                    firmwareUpdate={firmwareUpdate}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'firmwareUpdateExport'}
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
                {
                    verificationVisible ? <VerificationModal loading={loading} dispatch={dispatch} verificationVisible={verificationVisible} /> : null
                }
            </div>
        );
    }
}

export default connect(
    ({ firmwareUpdate, app, loading }) => ({ firmwareUpdate, productId: app.productId, loading })
)(Index);
