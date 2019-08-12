/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import DetailTable from './detailTable';
import DetailFilter from './detailFilter';
import DetailModal from '@/components/detailModal'

@shouldComponentUpdate
class Detail extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                str: this.props.params.id, // 活动ID
            },
        };
    }

    componentWillMount() {
        const { params: { id } } = this.props
        const { queryData } = this.state
        this.setState({
            queryData: { ...queryData, activityId: id }
        })
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeysDetail => {
        this.props.dispatch({
            type: 'monthlyAccount/set',
            payload: {
                selectedRowKeysDetail
            }
        });
    }

    toggleDetailModal = record => {
        const { dispatch } = this.props
        dispatch({
            type: "monthlyAccount/edit",
            payload: record
        })
    }

    renderItem = () => {
        const { monthlyAccount: { currentItem } } = this.props
        console.log(currentItem);
        if (currentItem) {
            return {
                "ID": currentItem["id"],
                "创建时间": currentItem["ctimeDesc"],
                "用户ID": currentItem["userId"],
                "用户名称": currentItem["name"],
                "企业id": currentItem["enterpriseId"],
                "站长id": currentItem["stationUserId"],
                "操作类型": currentItem["typeDesc"],
                "现金金额": currentItem["currentAmount"],
                "优惠券金额": currentItem["mobilePeferences"],
                "现金余额": currentItem["accountBalance"],
                "优惠券余额": currentItem["preferentialBalance"],
                "是否老用户": currentItem["oldUsers"],
                "交易状态": currentItem["statusDesc"],
            }
        } else {
            return false;
        }
    }

    render() {
        const { queryData } = this.state;
        const { monthlyAccount, loading, dispatch } = this.props;
        const { selectedRowKeysDetail, detailMsg, currentItem } = monthlyAccount;

        return (
            <div className="content-inner">
                <DetailFilter
                    keys={selectedRowKeysDetail}
                    monthlyAccount={monthlyAccount}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'monthlyAccountDetailExport'}
                />
                <DetailTable
                    toggleDetailModal={this.toggleDetailModal}
                    select={this.select}
                    monthlyAccount={monthlyAccount}
                    selectedRowKeys={selectedRowKeysDetail}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'monthlyAccountDetailExport'}
                />
                {
                    currentItem && this.renderItem() ?
                        <DetailModal
                            content={currentItem}
                            renderItem={this.renderItem()}
                            onCancelCallBack={() => this.toggleDetailModal(false)}
                        />
                        : null
                }
            </div >
        );
    }
}

export default connect(
    ({ monthlyAccount, app, loading }) => ({ monthlyAccount, productId: app.productId, loading })
)(Detail);
