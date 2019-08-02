/**
 * Created by C:\Users\admin on 2019/08/02.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import DateRange, { dayToMoment } from "../../components/dateRange";
import PageModal from "../order/modal";

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                beginTime: dayToMoment(1)[0] ? dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss') : '',
                endTime: dayToMoment(1)[1] ? dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss') : '',
            },
        };
    }

    // componentWillMount() {
    //     this.setState({
    //         queryData: {
    //             ...this.state.queryData,
    //             beginTime: dayToMoment(1)[0] ? dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss') : '',
    //             endTime: dayToMoment(1)[1] ? dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss') : '',
    //         }
    //     })
    // }


    queryChange = queryData => {
        this.setState({
            queryData
        });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'unitCabinOrderLog/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    detailToggle = async orderNo => {
        const { dispatch } = this.props
        if (!orderNo) {
            dispatch({
                type: "unitCabinOrderLog/edit",
                payload: orderNo
            })
            return;
        }
        dispatch({
            type: "unitCabinOrderLog/detail",
            payload: orderNo
        })
    };

    render() {
        const { queryData } = this.state;
        const { unitCabinOrderLog, loading, dispatch } = this.props;
        const { selectedRowKeys, currentItem } = unitCabinOrderLog;
        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    unitCabinOrderLog={unitCabinOrderLog}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'unitCabinOrderLogExport'}
                />
                <Table
                    detailToggle={this.detailToggle}
                    select={this.select}
                    unitCabinOrderLog={unitCabinOrderLog}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'unitCabinOrderLogExport'}
                />
                {
                    currentItem ?
                        <PageModal
                            isShowModal={currentItem ? true : false}
                            data={currentItem}
                            // permissions={permissions}
                            handleCancel={() => this.detailToggle(null)}
                        />
                        : null
                }
            </div>
        );
    }
}

export default connect(
    ({ unitCabinOrderLog, app, loading }) => ({ unitCabinOrderLog, productId: app.productId, loading })
)(Index);
