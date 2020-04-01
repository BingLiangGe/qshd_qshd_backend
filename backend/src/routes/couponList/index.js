/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import Modal from './modal'

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {}
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'couponList/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    getDetail = (id) => {
        console.log(id)
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "couponList/getDetail",
                payload: id,
                resolve
            })
        }).then(res => {
            this.add(res)
        })
    }

    add = (item) => {
        const { dispatch } = this.props
        dispatch({
            type: "couponList/edit",
            payload: {
                id: item || null
            }
        })
    }

    edit = t => {
        if (t && !t.id) return
        const { dispatch } = this.props
        dispatch({
            type: 'couponList/edit',
            payload: t
        })
    }

    handleOk = ({ t, c }) => {
        // 保存更改
        const { dispatch } = this.props
        const action = {
            type: 'couponList/add',
            payload: {
                msg: t,
                callBack: c
            }
        }
        dispatch(action)
    }

    render() {
        const { queryData } = this.state
        const { couponList, loading, dispatch } = this.props
        const { selectedRowKeys, currentItem } = couponList

        return (
            <div className="content-inner">
                <Filter
                    add={this.add}
                    keys={selectedRowKeys}
                    couponList={couponList}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'couponListExport'}
                />
                <Table
                    getDetail={this.getDetail}
                    select={this.select}
                    couponList={couponList}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'couponListExport'}
                />
                {
                    currentItem && (
                        <Modal
                            loading={loading}
                            couponList={couponList}
                            data={currentItem}
                            onOk={this.handleOk}
                            handleCancel={() => this.edit(null)}
                            dispatch={dispatch}
                        />
                    )
                }
            </div>
        )
    }
}

export default connect(
    ({ couponList, app, loading }) => ({ couponList, productId: app.productId, loading })
)(Index)
